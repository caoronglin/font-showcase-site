import React, { useMemo, useState } from 'react';
import {
  App as AntdApp,
  Badge,
  Button,
  Card,
  Col,
  ConfigProvider,
  Drawer,
  Empty,
  Input,
  Layout,
  Menu,
  Row,
  Segmented,
  Slider,
  Space,
  Switch,
  Tabs,
  Tag,
  Typography,
  message
} from 'antd';
import {
  AppstoreOutlined,
  BarChartOutlined,
  CompassOutlined,
  CopyOutlined,
  DownloadOutlined,
  HeartFilled,
  HeartOutlined,
  MoonOutlined,
  PrinterOutlined,
  RobotOutlined,
  SearchOutlined,
  SunOutlined,
  SwapOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import TweenOne from 'rc-tween-one';
import { buildAntdTheme, type DensityMode, type ThemeMode } from './theme/antdTheme';
import { categories, fonts, type FontItem } from './data/fonts';
import { GalaceanGlyphStage } from './components/GalaceanGlyphStage';
import { FontAnalyticsDashboard } from './components/FontAnalyticsDashboard';
import { TypographyCopilotX } from './components/TypographyCopilotX';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [density, setDensity] = useState<DensityMode>('default');
  const [activeNav, setActiveNav] = useState('catalog');
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [previewText, setPreviewText] = useState('字境 v2.0 · Ant Design 视觉语言');
  const [fontSize, setFontSize] = useState(32);
  const [fontWeight, setFontWeight] = useState(400);
  const [favorites, setFavorites] = useState<string[]>(['harmony-sans', 'jetbrains-mono']);
  const [compareIds, setCompareIds] = useState<string[]>(['harmony-sans', 'misans']);
  const [selectedFont, setSelectedFont] = useState<FontItem>(fonts[0]);
  const [detailOpen, setDetailOpen] = useState(false);

  const filteredFonts = useMemo(() => {
    return fonts.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (!search.trim()) return true;
      const kw = search.toLowerCase();
      return (
        f.name.toLowerCase().includes(kw) ||
        f.nameEn.toLowerCase().includes(kw) ||
        f.designer.toLowerCase().includes(kw) ||
        f.tags.some((t) => t.toLowerCase().includes(kw))
      );
    });
  }, [category, search]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (font: FontItem) => {
    setCompareIds((prev) => {
      if (prev.includes(font.id)) return prev.filter((x) => x !== font.id);
      if (prev.length >= 4) {
        message.warning('最多同时对比 4 款字体');
        return prev;
      }
      return [...prev, font.id];
    });
  };

  const copyCss = async (text: string) => {
    await navigator.clipboard.writeText(text);
    message.success('CSS 代码已复制到剪贴板');
  };

  const themeConfig = useMemo(() => buildAntdTheme(themeMode, density), [themeMode, density]);

  return (
    <ConfigProvider theme={themeConfig}>
      <AntdApp>
        <Layout style={{ minHeight: '100vh' }}>
          <Header
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingInline: 24,
              borderBottom: '1px solid rgba(0,0,0,0.06)'
            }}
          >
            <Space size="middle">
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  background: '#1677FF',
                  color: '#FFFFFF',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 600
                }}
              >
                字
              </div>
              <Title level={5} style={{ margin: 0 }}>
                字境 v2.0
              </Title>
              <Tag color="blue">Ant Design v6</Tag>
            </Space>

            <Menu
              mode="horizontal"
              selectedKeys={[activeNav]}
              onClick={(e) => setActiveNav(e.key)}
              style={{ flex: 1, justifyContent: 'center', borderBottom: 'none' }}
              items={[
                { key: 'catalog', icon: <AppstoreOutlined />, label: '字体库与实时预览' },
                { key: 'stage3d', icon: <CompassOutlined />, label: '3D 字形舞台' },
                { key: 'compare', icon: <SwapOutlined />, label: `多字体对比 (${compareIds.length})` },
                { key: 'analytics', icon: <BarChartOutlined />, label: 'AntV 数据洞察' },
                { key: 'copilot', icon: <RobotOutlined />, label: 'AI 排版助手' }
              ]}
            />

            <Space>
              <Segmented
                size="small"
                value={density}
                onChange={(v) => setDensity(v as DensityMode)}
                options={[
                  { label: '默认', value: 'default' },
                  { label: '紧凑', value: 'compact' }
                ]}
              />
              <Switch
                checked={themeMode === 'dark'}
                onChange={(checked) => setThemeMode(checked ? 'dark' : 'light')}
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
              />
              <Button icon={<PrinterOutlined />} type="primary" onClick={() => window.print()}>
                导出 PDF 样本
              </Button>
            </Space>
          </Header>

          <Content style={{ padding: 24, maxWidth: 1440, width: '100%', margin: '0 auto' }}>
            {activeNav === 'catalog' && (
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <Card>
                  <Row gutter={[16, 16]} align="middle">
                    <Col xs={24} md={8}>
                      <Input
                        prefix={<SearchOutlined />}
                        placeholder="搜索字体名称、厂商或风格标签..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        allowClear
                      />
                    </Col>
                    <Col xs={24} md={8}>
                      <Input
                        placeholder="输入实时预览文字..."
                        value={previewText}
                        onChange={(e) => setPreviewText(e.target.value)}
                      />
                    </Col>
                    <Col xs={24} md={8}>
                      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                        <Text type="secondary">字号 {fontSize}px</Text>
                        <Slider min={16} max={72} value={fontSize} onChange={setFontSize} style={{ width: 120 }} />
                        <Button
                          icon={<ThunderboltOutlined />}
                          onClick={() => {
                            const picked = fonts[Math.floor(Math.random() * fonts.length)];
                            setSelectedFont(picked);
                            setDetailOpen(true);
                          }}
                        >
                          随机推荐
                        </Button>
                      </Space>
                    </Col>
                  </Row>
                  <div style={{ marginTop: 16 }}>
                    <Segmented
                      value={category}
                      onChange={(v) => setCategory(String(v))}
                      options={categories.map((c) => ({ label: c.name, value: c.id }))}
                    />
                  </div>
                </Card>

                {filteredFonts.length === 0 ? (
                  <Card>
                    <Empty description="未找到匹配的字体" />
                  </Card>
                ) : (
                  <Row gutter={[16, 16]}>
                    {filteredFonts.map((font, idx) => (
                      <Col xs={24} md={12} xl={8} key={font.id}>
                        <TweenOne
                          animation={{ opacity: 1, y: 0, duration: 220, delay: Math.min(idx * 30, 240) }}
                          style={{ opacity: 0, transform: 'translateY(8px)' }}
                        >
                          <Card
                            hoverable
                            title={
                              <Space>
                                <span>{font.name}</span>
                                <Tag color="blue">{font.category.toUpperCase()}</Tag>
                                {font.variableFont && <Tag color="purple">Variable</Tag>}
                              </Space>
                            }
                            extra={
                              <Space size="small">
                                <Button
                                  size="small"
                                  type="text"
                                  icon={
                                    favorites.includes(font.id) ? (
                                      <HeartFilled style={{ color: '#FF4D4F' }} />
                                    ) : (
                                      <HeartOutlined />
                                    )
                                  }
                                  onClick={() => toggleFavorite(font.id)}
                                />
                                <Button
                                  size="small"
                                  type={compareIds.includes(font.id) ? 'primary' : 'default'}
                                  onClick={() => toggleCompare(font)}
                                >
                                  对比
                                </Button>
                              </Space>
                            }
                            actions={[
                              <Button
                                key="copy"
                                type="link"
                                icon={<CopyOutlined />}
                                onClick={() => copyCss(font.cssCode)}
                              >
                                复制 CSS
                              </Button>,
                              <Button
                                key="detail"
                                type="link"
                                onClick={() => {
                                  setSelectedFont(font);
                                  setDetailOpen(true);
                                }}
                              >
                                详情与试打
                              </Button>
                            ]}
                          >
                            <div
                              style={{
                                minHeight: 84,
                                fontFamily: font.cssFamily,
                                fontSize,
                                fontWeight,
                                lineHeight: 1.35,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                marginBottom: 12
                              }}
                            >
                              {previewText || font.previewText}
                            </div>
                            <Paragraph type="secondary" ellipsis={{ rows: 2 }} style={{ marginBottom: 12 }}>
                              {font.description}
                            </Paragraph>
                            <Space wrap size={[4, 4]}>
                              <Tag color="green">{font.license}</Tag>
                              <Tag>{font.designer}</Tag>
                              <Tag>{font.weights.length} 级字重</Tag>
                            </Space>
                          </Card>
                        </TweenOne>
                      </Col>
                    ))}
                  </Row>
                )}
              </Space>
            )}

            {activeNav === 'stage3d' && <GalaceanGlyphStage font={selectedFont} previewText={previewText} />}

            {activeNav === 'compare' && (
              <Card
                title={`多字体实时对比 (${compareIds.length}/4)`}
                extra={
                  <Space>
                    <Text type="secondary">字重</Text>
                    <Segmented
                      size="small"
                      value={fontWeight}
                      onChange={(v) => setFontWeight(Number(v))}
                      options={[300, 400, 500, 600, 700]}
                    />
                  </Space>
                }
              >
                <Row gutter={[16, 16]}>
                  {compareIds
                    .map((id) => fonts.find((f) => f.id === id))
                    .filter((f): f is FontItem => Boolean(f))
                    .map((font) => (
                      <Col xs={24} md={12} key={font.id}>
                        <Card size="small" title={font.name} extra={<Tag color="green">{font.license}</Tag>}>
                          <div style={{ fontFamily: font.cssFamily, fontSize, fontWeight, marginBottom: 12 }}>
                            {previewText}
                          </div>
                          <Text type="secondary">
                            字符规模: {font.glyphCount.toLocaleString()} · OpenType: {font.openTypeFeatures.join(', ')}
                          </Text>
                        </Card>
                      </Col>
                    ))}
                </Row>
              </Card>
            )}

            {activeNav === 'analytics' && <FontAnalyticsDashboard fonts={fonts} />}

            {activeNav === 'copilot' && (
              <TypographyCopilotX
                fonts={fonts}
                onSelectFont={(font) => {
                  setSelectedFont(font);
                  setDetailOpen(true);
                }}
                onAddCompare={toggleCompare}
              />
            )}
          </Content>

          <Footer style={{ textAlign: 'center' }}>
            字境 v2.0 · 基于 Ant Design v6 · Ant Design X · Ant Design Charts · Galacean Engine · Ant Motion 构建
          </Footer>

          <Drawer
            title={`${selectedFont.name} (${selectedFont.nameEn})`}
            open={detailOpen}
            onClose={() => setDetailOpen(false)}
            width={560}
          >
            <Tabs
              items={[
                {
                  key: 'specimen',
                  label: '字重与样本',
                  children: (
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <Paragraph>{selectedFont.description}</Paragraph>
                      {selectedFont.weights.map((w) => (
                        <Card key={w} size="small">
                          <Badge color="#1677FF" text={`Weight ${w}`} />
                          <div style={{ fontFamily: selectedFont.cssFamily, fontWeight: w, fontSize: 24, marginTop: 8 }}>
                            {selectedFont.sampleText}
                          </div>
                        </Card>
                      ))}
                    </Space>
                  )
                },
                {
                  key: 'code',
                  label: 'CSS & AntD Token',
                  children: (
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <Card size="small" title="CSS 引入代码">
                        <pre style={{ margin: 0, overflowX: 'auto' }}>{selectedFont.cssCode}</pre>
                      </Card>
                      <Card size="small" title="Ant Design v6 ConfigProvider Token">
                        <pre style={{ margin: 0, overflowX: 'auto' }}>
{`<ConfigProvider
  theme={{
    token: {
      fontFamily: ${JSON.stringify(selectedFont.cssFamily)}
    }
  }}
/>`}
                        </pre>
                      </Card>
                      <Space wrap>
                        {selectedFont.downloads.map((d) => (
                          <Button key={d.format} icon={<DownloadOutlined />} href={d.url} target="_blank">
                            下载 {d.format.toUpperCase()} ({d.size})
                          </Button>
                        ))}
                      </Space>
                    </Space>
                  )
                }
              ]}
            />
          </Drawer>
        </Layout>
      </AntdApp>
    </ConfigProvider>
  );
}
