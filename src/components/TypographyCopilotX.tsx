import React, { useState } from 'react';
import { Button, Card, Space, Tag, Typography, theme } from 'antd';
import { BulbOutlined, CodeOutlined, RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { Bubble, Prompts, Sender, Welcome } from '@ant-design/x';
import type { FontItem } from '../data/fonts';

const { Text } = Typography;

interface TypographyCopilotXProps {
  fonts: FontItem[];
  onSelectFont: (font: FontItem) => void;
  onAddCompare: (font: FontItem) => void;
}

interface ChatItem {
  key: string;
  role: 'user' | 'ai';
  content: string;
  recommendedIds?: string[];
}

export const TypographyCopilotX: React.FC<TypographyCopilotXProps> = ({
  fonts,
  onSelectFont,
  onAddCompare
}) => {
  const { token } = theme.useToken();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatItem[]>([]);

  const handleAsk = (question: string) => {
    const q = question.trim();
    if (!q) return;
    const userMsg: ChatItem = { key: `u-${Date.now()}`, role: 'user', content: q };

    let reply = '';
    let recIds: string[] = [];

    if (/代码|编程|终端|ide|mono/i.test(q)) {
      recIds = ['jetbrains-mono', 'cascadiacode', 'fira-code'];
      reply =
        '针对编程与技术文档场景，推荐使用高 x-height 且内置连字的等宽字体：**JetBrains Mono**（138+ 连字，阅读最舒适）搭配 **HarmonyOS Sans** 作为中文注释字体，在 Ant Design v6 `fontFamilyCode` 中表现极佳。';
    } else if (/海报|标题|国风|展板|营销/i.test(q)) {
      recIds = ['smileySans', 'zcool-xiaowei', 'mashan-zheng'];
      reply =
        '创意标题与营销海报建议采用视觉张力更强的展示字体：**得意黑 (Smiley Sans)** 适合科技/潮流主标题，**站酷小薇** 适合轻奢品牌标语，正文统一回落到 **阿里巴巴普惠体 3.0** 保证可读性。';
    } else if (/书籍|论文|学术|长文|阅读|衬线/i.test(q)) {
      recIds = ['sourcehanserifs', 'lxgwwenkais', 'zhuque-fangsong'];
      reply =
        '学术报告与长文阅读推荐衬线体系：**思源宋体** 具备完整 65,535 字符集与 6 级字重；若追求温润的笔记阅读体验，**霞鹜文楷** 与 **朱雀仿宋** 是极佳的开源免费商用选择。';
    } else {
      recIds = ['harmony-sans', 'inter-ui', 'misans'];
      reply =
        '遵循 Ant Design v6 14px 基准字号与 400/600 双字重原则，企业级中后台推荐使用 **Inter**（西文/数字 tabular-nums）+ **HarmonyOS Sans** 或 **MiSans**（中文），兼顾信息密度与清晰度。';
    }

    const aiMsg: ChatItem = {
      key: `a-${Date.now() + 1}`,
      role: 'ai',
      content: reply,
      recommendedIds: recIds
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <Card
      title={
        <Space>
          <RobotOutlined style={{ color: token.colorPrimary }} />
          <span>Ant Design X · 字境 AI 排版顾问</span>
          <Tag color="geekblue">@ant-design/x</Tag>
        </Space>
      }
    >
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        {messages.length === 0 && (
          <>
            <Welcome
              variant="borderless"
              icon={<RobotOutlined style={{ fontSize: 32, color: token.colorPrimary }} />}
              title="你好，我是字境 AI 排版顾问"
              description="告诉我你的应用场景（如企业后台、学术论文、编程文档、品牌海报），我将结合 Ant Design v6 规范推荐最佳免费商用字体组合。"
            />
            <Prompts
              title="快速探索排版方案："
              items={[
                {
                  key: '1',
                  icon: <ThunderboltOutlined style={{ color: token.colorPrimary }} />,
                  label: 'Ant Design 企业中后台推荐什么中英文字体搭配？'
                },
                {
                  key: '2',
                  icon: <CodeOutlined style={{ color: '#13C2C2' }} />,
                  label: '适合技术博客和 IDE 的等宽编程字体有哪些？'
                },
                {
                  key: '3',
                  icon: <BulbOutlined style={{ color: '#FA8C16' }} />,
                  label: '设计国风海报和营销大标题推荐哪几款字体？'
                }
              ]}
              onItemClick={(info) => handleAsk(String(info.data.label))}
            />
          </>
        )}

        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          {messages.map((m) => (
            <div key={m.key}>
              <Bubble
                placement={m.role === 'user' ? 'end' : 'start'}
                content={m.content}
                avatar={{
                  icon: m.role === 'user' ? undefined : <RobotOutlined />,
                  style: { background: m.role === 'user' ? '#595959' : token.colorPrimary }
                }}
              />
              {m.recommendedIds && m.recommendedIds.length > 0 && (
                <Space wrap style={{ marginTop: 8, marginLeft: 44 }}>
                  {m.recommendedIds
                    .map((id) => fonts.find((f) => f.id === id))
                    .filter((f): f is FontItem => Boolean(f))
                    .map((font) => (
                      <Card key={font.id} size="small" style={{ width: 220 }}>
                        <Text strong>{font.name}</Text>
                        <div style={{ fontSize: 12, color: token.colorTextSecondary, margin: '4px 0 8px' }}>
                          {font.designer} · {font.license}
                        </div>
                        <Space size="small">
                          <Button size="small" type="primary" onClick={() => onSelectFont(font)}>
                            详情预览
                          </Button>
                          <Button size="small" onClick={() => onAddCompare(font)}>
                            加入对比
                          </Button>
                        </Space>
                      </Card>
                    ))}
                </Space>
              )}
            </div>
          ))}
        </Space>

        <Sender
          value={input}
          onChange={setInput}
          onSubmit={handleAsk}
          placeholder="输入场景需求，例如：为数据大屏推荐数字清晰的字体..."
        />
      </Space>
    </Card>
  );
};
