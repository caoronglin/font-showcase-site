import React, { useMemo } from 'react';
import { Card, Col, Row, Statistic, Table, Tag, theme } from 'antd';
import { Column, Pie, Radar } from '@ant-design/charts';
import type { FontItem } from '../data/fonts';

interface FontAnalyticsDashboardProps {
  fonts: FontItem[];
}

export const FontAnalyticsDashboard: React.FC<FontAnalyticsDashboardProps> = ({ fonts }) => {
  const { token } = theme.useToken();

  const categoryData = useMemo(() => {
    const map: Record<string, number> = { sans: 0, serif: 0, mono: 0, display: 0 };
    fonts.forEach((f) => {
      map[f.category] = (map[f.category] || 0) + 1;
    });
    return [
      { type: '无衬线 (Sans)', value: map.sans },
      { type: '衬线体 (Serif)', value: map.serif },
      { type: '等宽编程 (Mono)', value: map.mono },
      { type: '创意展示 (Display)', value: map.display }
    ];
  }, [fonts]);

  const sizeCompareData = useMemo(
    () =>
      fonts.slice(0, 8).flatMap((f) => {
        const woff2 = f.downloads.find((d) => d.format === 'woff2')?.sizeMB ?? 0;
        const ttf = f.downloads.find((d) => d.format === 'ttf')?.sizeMB ?? 0;
        return [
          { font: f.name, format: 'WOFF2 (MB)', size: woff2 },
          { font: f.name, format: 'TTF (MB)', size: ttf }
        ];
      }),
    [fonts]
  );

  const radarData = useMemo(() => {
    return fonts.slice(0, 4).flatMap((f) => [
      { font: f.name, metric: '字重丰富度', score: Math.min(100, f.weights.length * 11) },
      { font: f.name, metric: '字符集规模', score: Math.min(100, Math.round((f.glyphCount / 65535) * 100)) },
      { font: f.name, metric: 'OpenType 特性', score: Math.min(100, f.openTypeFeatures.length * 16) },
      { font: f.name, metric: '压缩轻量化', score: Math.max(20, Math.round(100 - (f.downloads[0]?.sizeMB || 2) * 15)) }
    ]);
  }, [fonts]);

  const avgCompression = useMemo(() => {
    const ratios = fonts
      .map((f) => {
        const w = f.downloads.find((d) => d.format === 'woff2')?.sizeMB;
        const t = f.downloads.find((d) => d.format === 'ttf')?.sizeMB;
        return w && t ? ((t - w) / t) * 100 : null;
      })
      .filter((v): v is number => v !== null);
    return ratios.length ? (ratios.reduce((a, b) => a + b, 0) / ratios.length).toFixed(1) : '0';
  }, [fonts]);

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic title="收录字体总数" value={fonts.length} suffix="款" valueStyle={{ color: token.colorPrimary }} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="支持可变字体 (Variable)"
            value={fonts.filter((f) => f.variableFont).length}
            suffix="款"
            valueStyle={{ color: token.colorSuccess }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic title="WOFF2 平均体积压缩率" value={avgCompression} suffix="%" />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic title="免费商用合规率" value={100} suffix="%" valueStyle={{ color: token.colorSuccess }} />
        </Card>
      </Col>

      <Col xs={24} lg={14}>
        <Card title="WOFF2 与 TTF 文件体积对比 (Ant Design Charts · Column)">
          <Column
            data={sizeCompareData}
            xField="font"
            yField="size"
            colorField="format"
            group
            height={280}
            scale={{ color: { range: ['#1677FF', '#13C2C2'] } }}
          />
        </Card>
      </Col>

      <Col xs={24} lg={10}>
        <Card title="字体分类占比 (AntV G2 · Donut)">
          <Pie
            data={categoryData}
            angleField="value"
            colorField="type"
            innerRadius={0.62}
            height={280}
            scale={{ color: { range: ['#1677FF', '#722ED1', '#13C2C2', '#FA8C16'] } }}
          />
        </Card>
      </Col>

      <Col xs={24} lg={10}>
        <Card title="核心字体四维能力雷达图">
          <Radar data={radarData} xField="metric" yField="score" colorField="font" height={280} />
        </Card>
      </Col>

      <Col xs={24} lg={14}>
        <Card title="字体技术规格总览表">
          <Table
            rowKey="id"
            size="small"
            pagination={{ pageSize: 5 }}
            dataSource={fonts}
            columns={[
              { title: '字体名称', dataIndex: 'name', key: 'name' },
              {
                title: '分类',
                dataIndex: 'category',
                key: 'category',
                render: (c: string) => <Tag color="blue">{c.toUpperCase()}</Tag>
              },
              {
                title: '字重数',
                dataIndex: 'weights',
                key: 'weights',
                render: (w: number[]) => `${w.length} 级`
              },
              {
                title: '字符规模',
                dataIndex: 'glyphCount',
                key: 'glyphCount',
                render: (n: number) => n.toLocaleString()
              },
              {
                title: '授权协议',
                dataIndex: 'license',
                key: 'license',
                render: (l: string) => <Tag color="green">{l}</Tag>
              }
            ]}
          />
        </Card>
      </Col>
    </Row>
  );
};
