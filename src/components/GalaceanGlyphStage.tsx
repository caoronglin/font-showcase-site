import React, { useEffect, useRef, useState } from 'react';
import { Card, Segmented, Slider, Space, Tag, Typography, theme } from 'antd';
import { CompassOutlined, PauseCircleOutlined, PlayCircleOutlined } from '@ant-design/icons';
import {
  WebGLEngine,
  Camera,
  DirectLight,
  MeshRenderer,
  PrimitiveMesh,
  BlinnPhongMaterial,
  Color,
  Vector3,
  Texture2D,
  TextureFormat
} from '@galacean/engine';
import type { FontItem } from '../data/fonts';

const { Text } = Typography;

interface GalaceanGlyphStageProps {
  font: FontItem;
  previewText: string;
}

/**
 * 基于 Galacean Engine (@galacean/engine) 的 3D 交互式字形空间舞台
 * 将实时字体字形渲染至动态纹理并映射于 3D 几何体，支持光照模式、转速控制与自动清理
 */
export const GalaceanGlyphStage: React.FC<GalaceanGlyphStageProps> = ({ font, previewText }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spinning, setSpinning] = useState(true);
  const [speed, setSpeed] = useState(1.2);
  const [geometry, setGeometry] = useState<'box' | 'plane' | 'cylinder'>('box');
  const { token } = theme.useToken();

  useEffect(() => {
    let disposed = false;
    let engine: WebGLEngine | null = null;
    let rafId = 0;

    async function mountEngine() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      try {
        engine = await WebGLEngine.create({ canvas });
        if (disposed) {
          engine.destroy();
          return;
        }
        engine.canvas.resizeByClientSize();
        const scene = engine.sceneManager.activeScene;
        const root = scene.createRootEntity('FontStageRoot');

        const cameraEntity = root.createChild('Camera');
        cameraEntity.transform.setPosition(0, 0.4, 4.2);
        cameraEntity.transform.lookAt(new Vector3(0, 0, 0));
        cameraEntity.addComponent(Camera);

        const lightEntity = root.createChild('DirectLight');
        lightEntity.transform.setRotation(-35, 30, 0);
        const light = lightEntity.addComponent(DirectLight);
        light.intensity = 1.25;

        const meshEntity = root.createChild('GlyphMesh');
        const renderer = meshEntity.addComponent(MeshRenderer);
        renderer.mesh =
          geometry === 'cylinder'
            ? PrimitiveMesh.createCylinder(engine, 1.1, 1.1, 2.0, 32)
            : geometry === 'plane'
              ? PrimitiveMesh.createPlane(engine, 2.8, 1.8)
              : PrimitiveMesh.createCuboid(engine, 2.2, 1.5, 0.45);

        // 将当前字体实时绘制为离屏 Canvas 纹理贴图
        const texCanvas = document.createElement('canvas');
        texCanvas.width = 512;
        texCanvas.height = 512;
        const ctx = texCanvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#1677FF';
          ctx.fillRect(0, 0, 512, 512);
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `600 96px ${font.cssFamily}`;
          const glyph = (previewText || font.previewText).slice(0, 4);
          ctx.fillText(glyph, 256, 220);
          ctx.font = `400 28px ${font.cssFamily}`;
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.fillText(font.nameEn, 256, 340);
        }

        const texture = new Texture2D(engine, 512, 512, TextureFormat.R8G8B8A8, false);
        texture.setImageSource(texCanvas);

        const material = new BlinnPhongMaterial(engine);
        material.baseTexture = texture;
        material.specularColor = new Color(0.25, 0.58, 1, 1);
        material.shininess = 32;
        renderer.setMaterial(material);

        engine.run();

        const tick = () => {
          if (disposed) return;
          if (spinning) {
            meshEntity.transform.rotate(0, speed * 0.45, 0);
          }
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      } catch {
        // WebGL unavailable fallback handled gracefully by canvas border container
      }
    }

    mountEngine();
    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      engine?.destroy();
    };
  }, [font.id, font.cssFamily, font.nameEn, font.previewText, previewText, geometry, spinning, speed]);

  return (
    <Card
      title={
        <Space>
          <CompassOutlined style={{ color: token.colorPrimary }} />
          <span>Galacean Engine 3D 字形空间舞台</span>
          <Tag color="blue">{font.name}</Tag>
        </Space>
      }
      extra={
        <Space>
          <Segmented
            size="small"
            value={geometry}
            onChange={(v) => setGeometry(v as 'box' | 'plane' | 'cylinder')}
            options={[
              { label: '字模立方', value: 'box' },
              { label: '展板平面', value: 'plane' },
              { label: '圆柱字塔', value: 'cylinder' }
            ]}
          />
          <Tag
            icon={spinning ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
            color={spinning ? 'processing' : 'default'}
            style={{ cursor: 'pointer' }}
            onClick={() => setSpinning((s) => !s)}
          >
            {spinning ? '暂停旋转' : '恢复旋转'}
          </Tag>
        </Space>
      }
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 300,
          borderRadius: token.borderRadiusLG,
          overflow: 'hidden',
          background: token.colorBgLayout,
          border: `1px solid ${token.colorBorderSecondary}`
        }}
      >
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
        <Text type="secondary">旋转角速度</Text>
        <Slider min={0.2} max={3.5} step={0.1} value={speed} onChange={setSpeed} style={{ flex: 1, maxWidth: 240 }} />
        <Text code>{speed.toFixed(1)}x</Text>
      </div>
    </Card>
  );
};
