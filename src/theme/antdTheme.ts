import { theme as antdTheme, type ThemeConfig } from 'antd';

export type ThemeMode = 'light' | 'dark';
export type DensityMode = 'default' | 'compact';

/**
 * 严格遵循 https://ant.design/design.md (Ant Design v6) 视觉语言规范：
 * - Primary Seed: #1677FF (Hover #4096FF, Active #0958D9)
 * - Functional Seeds: Success #52C41A, Warning #FAAD14, Error #FF4D4F, Info #1677FF
 * - Typography: 14px base, 仅使用 400 (Regular) 与 600 (fontWeightStrong) 两级字重
 * - Grid & Radius: 4px 间距网格，6px 控件圆角 / 8px 容器圆角 / 4px 标签圆角
 * - Three-Layer Surface: #F5F5F5 layout -> #FFFFFF container -> elevated shadow
 */
export function buildAntdTheme(mode: ThemeMode, density: DensityMode): ThemeConfig {
  const algorithms = [mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm];
  if (density === 'compact') {
    algorithms.push(antdTheme.compactAlgorithm);
  }

  return {
    algorithm: algorithms,
    cssVar: { key: 'zijing-antd' },
    token: {
      colorPrimary: '#1677FF',
      colorSuccess: '#52C41A',
      colorWarning: '#FAAD14',
      colorError: '#FF4D4F',
      colorInfo: '#1677FF',
      borderRadius: 6,
      borderRadiusLG: 8,
      borderRadiusSM: 4,
      fontSize: 14,
      fontWeightStrong: 600,
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif",
      fontFamilyCode:
        "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace",
      motionDurationFast: '0.1s',
      motionDurationMid: '0.2s',
      motionDurationSlow: '0.3s'
    },
    components: {
      Layout: {
        headerBg: mode === 'dark' ? '#141414' : '#FFFFFF',
        siderBg: mode === 'dark' ? '#141414' : '#FFFFFF',
        bodyBg: mode === 'dark' ? '#000000' : '#F5F5F5'
      },
      Card: {
        borderRadiusLG: 8,
        paddingLG: 24
      },
      Button: {
        controlHeight: 32,
        borderRadius: 6
      },
      Tag: {
        borderRadiusSM: 4
      }
    }
  };
}
