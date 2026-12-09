export type FontCategory = 'code' | 'mono' | 'serif' | 'sans' | 'display';

export interface FontItem {
  id: string;
  name: string;
  nameZh: string;
  category: FontCategory;
  tags: string[];
  foundry: string;
  year: number;
  description: string;
  specimen: string;
  sampleText: string;
  weights: number[];
  glyphCount: number;
  license: string;
  variable: boolean;
  woff2SizeKb: number;
  ttfSizeKb: number;
  cssFamily: string;
  openType: string[];
}

export const FONTS: FontItem[] = [
  {
    "id": "jetbrains-mono",
    "name": "JetBrains Mono",
    "nameZh": "JetBrains Mono",
    "category": "code",
    "tags": [
      "代码",
      "编程连字",
      "IDE 首选"
    ],
    "foundry": "JetBrains",
    "year": 2020,
    "description": "专为开发者设计的编程字体，提高小写字母高度以降低编码疲劳，内置 138+ 编程连字。",
    "specimen": "const fn = (x) => x !== 0;",
    "sampleText": "const render = (g) => g !== \"\" ? `<= ${g} =>` : null;",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "glyphCount": 1850,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 92,
    "ttfSizeKb": 266,
    "cssFamily": "'JetBrains Mono', 'SFMono-Regular', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "ss01"
    ]
  },
  {
    "id": "fira-code",
    "name": "Fira Code",
    "nameZh": "Fira Code",
    "category": "code",
    "tags": [
      "代码",
      "连字先驱",
      "开源"
    ],
    "foundry": "Nikita Prokopov",
    "year": 2015,
    "description": "编程连字风潮的开创者，将多字符运算符渲染为直观的单逻辑符号，显著提升代码扫描速度。",
    "specimen": "a >= b && c !== d -> ok",
    "sampleText": "const out = data |> filter(x => x >= 0);",
    "weights": [
      300,
      400,
      500,
      600,
      700
    ],
    "glyphCount": 1710,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 102,
    "ttfSizeKb": 297,
    "cssFamily": "'Fira Code', 'JetBrains Mono', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "cv01"
    ]
  },
  {
    "id": "cascadiacode",
    "name": "Cascadia Code",
    "nameZh": "Cascadia Code",
    "category": "code",
    "tags": [
      "代码",
      "终端",
      "微软开源"
    ],
    "foundry": "Microsoft",
    "year": 2019,
    "description": "微软为 Windows Terminal 开发的编程字体，支持编程连字与 Powerline 符号，兼具现代感与亲和力。",
    "specimen": "async () => await fetch()",
    "sampleText": "function hello() { console.log(\"Hello !== ===\"); }",
    "weights": [
      200,
      300,
      400,
      600,
      700
    ],
    "glyphCount": 1620,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 143,
    "ttfSizeKb": 389,
    "cssFamily": "'Fira Code', 'JetBrains Mono', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "ss02"
    ]
  },
  {
    "id": "maple-mono",
    "name": "Maple Mono",
    "nameZh": "Maple Mono",
    "category": "code",
    "tags": [
      "代码",
      "圆角连字",
      "中英 2:1"
    ],
    "foundry": "subframe7536",
    "year": 2024,
    "description": "高人气开源圆角编程字体，中英文严格 2:1 等宽对齐，内置丰富连字、手写斜体与 Nerd-Font 图标。",
    "specimen": "fn main() -> Result<(), Err>",
    "sampleText": "const align = (zh: '中文', en: 'ABCD') => zh.length * 2 === en.length;",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "glyphCount": 2480,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 133,
    "ttfSizeKb": 369,
    "cssFamily": "'JetBrains Mono', 'Fira Code', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "cv01",
      "ss01"
    ]
  },
  {
    "id": "monaspace-neon",
    "name": "Monaspace Neon",
    "nameZh": "Monaspace Neon",
    "category": "code",
    "tags": [
      "代码",
      "GitHub 出品",
      "纹理修复"
    ],
    "foundry": "GitHub Next",
    "year": 2023,
    "description": "GitHub 打造的下一代超级代码字体家族，首创 Texture Healing 纹理平衡技术，支持 3 轴可变与编程连字。",
    "specimen": "type Node<T> = { next?: T };",
    "sampleText": "const heal = (code: string) => code.replace(/!==/g, '≠');",
    "weights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "glyphCount": 1980,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 164,
    "ttfSizeKb": 430,
    "cssFamily": "'JetBrains Mono', 'IBM Plex Mono', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "ss01",
      "ss02"
    ]
  },
  {
    "id": "victor-mono",
    "name": "Victor Mono",
    "nameZh": "Victor Mono",
    "category": "code",
    "tags": [
      "代码",
      "手写斜体",
      "窄体优雅"
    ],
    "foundry": "Rune B",
    "year": 2019,
    "description": "以飘逸连笔手写斜体著称的开源编程字体，代码逻辑清晰锐利、注释斜体极具个性，内置完整编程连字。",
    "specimen": "// elegant italic comments",
    "sampleText": "const dream = (x) => x >= 0 ? 'Victor Mono' : null;",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700
    ],
    "glyphCount": 1420,
    "license": "MIT",
    "variable": true,
    "woff2SizeKb": 82,
    "ttfSizeKb": 246,
    "cssFamily": "'Victor Mono', 'Fira Code', monospace",
    "openType": [
      "liga",
      "calt",
      "zero"
    ]
  },
  {
    "id": "iosevka",
    "name": "Iosevka",
    "nameZh": "Iosevka",
    "category": "code",
    "tags": [
      "代码",
      "超窄省屏",
      "高度定制"
    ],
    "foundry": "Belleve Invis",
    "year": 2015,
    "description": "专为窄屏分栏与代码 Diff 设计的超瘦长开源编程字体，支持数十种风格变体与自定义编译构建。",
    "specimen": "git diff --stat HEAD~1..HEAD",
    "sampleText": "impl<T: Display> Show for Vec<T> { fn show(&self) {} }",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 3200,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 195,
    "ttfSizeKb": 522,
    "cssFamily": "'Inconsolata', 'JetBrains Mono', monospace",
    "openType": [
      "liga",
      "calt",
      "zero",
      "cv01"
    ]
  },
  {
    "id": "hack-font",
    "name": "Hack",
    "nameZh": "Hack",
    "category": "code",
    "tags": [
      "代码",
      "小字锐利",
      "终端经典"
    ],
    "foundry": "Source Foundry",
    "year": 2015,
    "description": "基于 Bitstream Vera 与 DejaVu 演进的经典源码字体，在低分屏与 11-12px 小字号下依然锐利扎实。",
    "specimen": "sudo systemctl status nginx",
    "sampleText": "for i in range(0, 1024): buf[i] ^= 0xFF",
    "weights": [
      400,
      700
    ],
    "glyphCount": 1573,
    "license": "MIT",
    "variable": false,
    "woff2SizeKb": 82,
    "ttfSizeKb": 236,
    "cssFamily": "'Source Code Pro', 'Roboto Mono', monospace",
    "openType": [
      "zero",
      "tnum"
    ]
  },
  {
    "id": "intel-one-mono",
    "name": "Intel One Mono",
    "nameZh": "Intel One Mono",
    "category": "code",
    "tags": [
      "代码",
      "无障碍易读",
      "Intel 开源"
    ],
    "foundry": "Intel / Frere-Jones",
    "year": 2023,
    "description": "英特尔携手低视力开发者共同打磨的开源代码字体，标点与易混字符辨识度极高，大幅降低长时间编码眼疲劳。",
    "specimen": "0O1lI | {} [] () => !=",
    "sampleText": "pub fn verify(token: &str) -> bool { !token.is_empty() }",
    "weights": [
      300,
      400,
      500,
      700
    ],
    "glyphCount": 1480,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 92,
    "ttfSizeKb": 256,
    "cssFamily": "'IBM Plex Mono', 'JetBrains Mono', monospace",
    "openType": [
      "liga",
      "calt",
      "ss01"
    ]
  },
  {
    "id": "commit-mono",
    "name": "Commit Mono",
    "nameZh": "Commit Mono",
    "category": "code",
    "tags": [
      "代码",
      "智能字距",
      "中性克制"
    ],
    "foundry": "Eigils",
    "year": 2023,
    "description": "以中性克制与 Smart Kerning 智能字距平衡见长的开源编程字体，消除传统等宽字体的机械僵硬感。",
    "specimen": "commit -m \"feat: smart kern\"",
    "sampleText": "const score = metrics.reduce((a, b) => a + b, 0) / n;",
    "weights": [
      400,
      700
    ],
    "glyphCount": 1350,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 82,
    "ttfSizeKb": 225,
    "cssFamily": "'JetBrains Mono', 'Source Code Pro', monospace",
    "openType": [
      "liga",
      "calt",
      "zero"
    ]
  },
  {
    "id": "sarasa-gothic",
    "name": "Sarasa Mono SC",
    "nameZh": "更纱黑体",
    "category": "mono",
    "tags": [
      "等宽",
      "CJK 2:1",
      "终端神器"
    ],
    "foundry": "Belleve Invis",
    "year": 2023,
    "description": "融合 Iosevka 西文与思源黑体中文的开源等宽字体，彻底解决终端与 Markdown 表格中英文混排错位。",
    "specimen": "printf(\"中英等宽对齐 2:1\\n\");",
    "sampleText": "/* 更纱黑体：终端与表格中英文严格 2:1 对齐 */",
    "weights": [
      300,
      400,
      600,
      700
    ],
    "glyphCount": 65535,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 4915,
    "ttfSizeKb": 8397,
    "cssFamily": "'Source Code Pro', 'Noto Sans SC', monospace",
    "openType": [
      "liga",
      "calt",
      "zero"
    ]
  },
  {
    "id": "lxgw-wenkai-mono",
    "name": "LXGW WenKai Mono",
    "nameZh": "霞鹜文楷等宽",
    "category": "mono",
    "tags": [
      "等宽",
      "中文楷书",
      "笔记终端"
    ],
    "foundry": "LXGW 落霞孤鹜",
    "year": 2022,
    "description": "霞鹜文楷的等宽版本，兼具楷书温润书写感与严格的西文半宽对齐，极适合 Obsidian 笔记与中文终端。",
    "specimen": "霞鹜文楷等宽 · 0123456789",
    "sampleText": "落霞与孤鹜齐飞 | 2026-12-05 | 100.00%",
    "weights": [
      300,
      400,
      700
    ],
    "glyphCount": 38200,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 3789,
    "ttfSizeKb": 6144,
    "cssFamily": "'LXGW WenKai Mono TC', 'Source Code Pro', monospace",
    "openType": [
      "kern",
      "zero"
    ]
  },
  {
    "id": "ibm-plex-mono",
    "name": "IBM Plex Mono",
    "nameZh": "IBM Plex Mono",
    "category": "mono",
    "tags": [
      "等宽",
      "工程文档",
      "清晰斜体"
    ],
    "foundry": "IBM / Bold Monday",
    "year": 2018,
    "description": "IBM Plex 家族等宽成员，字符区分度极高（0/O、1/l/I 一目了然），极适合技术规格书与金融数据表格。",
    "specimen": "SELECT * FROM metrics;",
    "sampleText": "2026-Q4  |  USD 1,284.50  |  +14.8%",
    "weights": [
      300,
      400,
      500,
      600,
      700
    ],
    "glyphCount": 1540,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 82,
    "ttfSizeKb": 225,
    "cssFamily": "'IBM Plex Mono', monospace",
    "openType": [
      "kern",
      "zero",
      "tnum"
    ]
  },
  {
    "id": "source-code-pro",
    "name": "Source Code Pro",
    "nameZh": "Source Code Pro",
    "category": "mono",
    "tags": [
      "等宽",
      "Adobe 开源",
      "经典稳重"
    ],
    "foundry": "Adobe / Paul D. Hunt",
    "year": 2012,
    "description": "Adobe 打造的开源等宽经典之作，字形稳重耐看、各字重字符宽度完全一致，广泛用于技术文档与终端。",
    "specimen": "export default function App()",
    "sampleText": "0123456789  ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "weights": [
      200,
      300,
      400,
      500,
      600,
      700,
      900
    ],
    "glyphCount": 1680,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 92,
    "ttfSizeKb": 276,
    "cssFamily": "'Source Code Pro', monospace",
    "openType": [
      "zero",
      "tnum",
      "ss01"
    ]
  },
  {
    "id": "roboto-mono",
    "name": "Roboto Mono",
    "nameZh": "Roboto Mono",
    "category": "mono",
    "tags": [
      "等宽",
      "Google 开源",
      "数据表格"
    ],
    "foundry": "Christian Robertson",
    "year": 2015,
    "description": "Google Material Design 体系等宽成员，结构清爽现代，在仪表盘 KPI、日志流与数据表格中表现极佳。",
    "specimen": "LAT 34.0522  LON -118.2437",
    "sampleText": "HTTP/2 200 OK · 14.2ms · 42.8 KB",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700
    ],
    "glyphCount": 1240,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 72,
    "ttfSizeKb": 215,
    "cssFamily": "'Roboto Mono', monospace",
    "openType": [
      "zero",
      "tnum"
    ]
  },
  {
    "id": "space-mono",
    "name": "Space Mono",
    "nameZh": "Space Mono",
    "category": "mono",
    "tags": [
      "等宽",
      "复古科技",
      "展示排版"
    ],
    "foundry": "Colophon Foundry",
    "year": 2016,
    "description": "融合 1960 年代科幻几何美学的开源等宽字体，兼具编辑设计辨识度与复古未来感，适合科技官网数字标牌。",
    "specimen": "APOLLO // ORBIT 1969-2026",
    "sampleText": "SPACE MONO · GEOMETRIC FIXED-WIDTH SPECIMEN",
    "weights": [
      400,
      700
    ],
    "glyphCount": 860,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 61,
    "ttfSizeKb": 184,
    "cssFamily": "'Space Mono', monospace",
    "openType": [
      "tnum"
    ]
  },
  {
    "id": "inconsolata",
    "name": "Inconsolata",
    "nameZh": "Inconsolata",
    "category": "mono",
    "tags": [
      "等宽",
      "人文清秀",
      "高分屏"
    ],
    "foundry": "Raph Levien",
    "year": 2006,
    "description": "受 Consolas 启发的人文主义开源等宽字体，支持字重与字宽双轴可变，在技术博客与印刷代码清单中备受欢迎。",
    "specimen": "Inconsolata · Humanist Mono",
    "sampleText": "The quick brown fox jumps over 0123456789.",
    "weights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 1180,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 72,
    "ttfSizeKb": 205,
    "cssFamily": "'Inconsolata', monospace",
    "openType": [
      "zero",
      "tnum"
    ]
  },
  {
    "id": "ubuntu-mono",
    "name": "Ubuntu Mono",
    "nameZh": "Ubuntu Mono",
    "category": "mono",
    "tags": [
      "等宽",
      "Linux 经典",
      "紧凑清晰"
    ],
    "foundry": "Dalton Maag",
    "year": 2011,
    "description": "Ubuntu 系统官方等宽字体，圆润的弧线转角配合紧凑字宽，在命令行终端与长日志查看时极具亲和力。",
    "specimen": "ubuntu@cloud:~$ ls -lh /var",
    "sampleText": "Ubuntu Font License · Free for Commercial Use",
    "weights": [
      400,
      700
    ],
    "glyphCount": 1310,
    "license": "Ubuntu License",
    "variable": false,
    "woff2SizeKb": 72,
    "ttfSizeKb": 195,
    "cssFamily": "'Ubuntu Mono', monospace",
    "openType": [
      "tnum"
    ]
  },
  {
    "id": "sourcehanserifs",
    "name": "Source Han Serif",
    "nameZh": "思源宋体",
    "category": "serif",
    "tags": [
      "衬线",
      "出版印刷",
      "学术标杆"
    ],
    "foundry": "Adobe & Google",
    "year": 2017,
    "description": "思源黑体的衬线伴侣，横细竖粗、典雅端庄，适用于长文阅读、学术论文与高端品牌叙事。",
    "specimen": "思源宋体 · 典雅排印风骨",
    "sampleText": "思源宋体是思源黑体的衬线伴侣，适合正式排版与书籍装帧。",
    "weights": [
      200,
      300,
      400,
      500,
      700,
      900
    ],
    "glyphCount": 65535,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 4608,
    "ttfSizeKb": 7373,
    "cssFamily": "'Noto Serif SC', Georgia, serif",
    "openType": [
      "kern",
      "liga",
      "palt",
      "vpal"
    ]
  },
  {
    "id": "lxgwwenkais",
    "name": "LXGW WenKai",
    "nameZh": "霞鹜文楷",
    "category": "serif",
    "tags": [
      "楷体",
      "手写人文",
      "电子书阅读"
    ],
    "foundry": "LXGW 落霞孤鹜",
    "year": 2021,
    "description": "基于 Klee One 衍生的开源中文字体，融合仿宋与楷书笔意，温润克制，极适合电子书与知识库阅读。",
    "specimen": "落霞与孤鹜齐飞，秋水共长天一色",
    "sampleText": "落霞与孤鹜齐飞，秋水共长天一色。",
    "weights": [
      300,
      400,
      700
    ],
    "glyphCount": 38200,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 3891,
    "ttfSizeKb": 6246,
    "cssFamily": "'LXGW WenKai TC', 'STKaiti', 'KaiTi', serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "zhuque-fangsong",
    "name": "Zhuque Fangsong",
    "nameZh": "朱雀仿宋",
    "category": "serif",
    "tags": [
      "仿宋",
      "古籍美学",
      "开源"
    ],
    "foundry": "TrionesType",
    "year": 2024,
    "description": "当代开源仿宋体，兼顾民国活字风骨与现代屏幕渲染清晰度，适合文学排版与品牌印记。",
    "specimen": "疏影横斜水清浅，暗香浮动月黄昏",
    "sampleText": "疏影横斜水清浅，暗香浮动月黄昏。",
    "weights": [
      400
    ],
    "glyphCount": 22400,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 2970,
    "ttfSizeKb": 5222,
    "cssFamily": "'Noto Serif SC', 'STFangsong', 'FangSong', serif",
    "openType": [
      "kern",
      "liga",
      "vert"
    ]
  },
  {
    "id": "chill-duanheisong",
    "name": "Chill DuanHeiSong",
    "nameZh": "寒蝉端黑宋",
    "category": "serif",
    "tags": [
      "宋体",
      "硬朗雅致",
      "开源"
    ],
    "foundry": "Warren2060",
    "year": 2023,
    "description": "融合黑体骨架与宋体衬线装饰的开源中文字体，笔画硬朗雅致，兼具屏显清晰度与古典书卷气。",
    "specimen": "寒蝉端黑宋 · 端庄硬朗",
    "sampleText": "融合黑体清晰结构与宋体装饰衬线，适合文化专题与现代出版。",
    "weights": [
      400,
      700
    ],
    "glyphCount": 14800,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 2662,
    "ttfSizeKb": 4813,
    "cssFamily": "'Noto Serif SC', Georgia, serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "huiwen-mincho",
    "name": "Huiwen Mincho",
    "nameZh": "汇文明朝体",
    "category": "serif",
    "tags": [
      "明朝体",
      "复古铅印",
      "文创"
    ],
    "foundry": "天珩字库",
    "year": 2022,
    "description": "复刻上世纪铅字印刷风韵的开源复古明朝体，自带微洇墨感与书香气质，极适合文艺书籍封面与文创包装。",
    "specimen": "汇文明朝 · 民国铅印书香",
    "sampleText": "复刻传统铅字活版印刷质感，于一撇一捺间流露复古人文温度。",
    "weights": [
      400
    ],
    "glyphCount": 19600,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 3174,
    "ttfSizeKb": 5530,
    "cssFamily": "'Noto Serif SC', 'Songti SC', serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "alimama-dongfang",
    "name": "Alimama DongFangDaKai",
    "nameZh": "阿里妈妈东方大楷",
    "category": "serif",
    "tags": [
      "楷书",
      "颜体风骨",
      "免费商用"
    ],
    "foundry": "阿里妈妈·智造字",
    "year": 2023,
    "description": "基于颜真卿《多宝塔碑》算法生成并结合人工精修的免费商用大楷字库，还原藏锋护尾与浑厚圆融的书法韵味。",
    "specimen": "东方大楷 · 颜体丰腴浑厚",
    "sampleText": "落笔转笔藏锋护尾，共收录 7,043 个字符，尽显传统楷书气度。",
    "weights": [
      400
    ],
    "glyphCount": 7043,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 2867,
    "ttfSizeKb": 5325,
    "cssFamily": "'LXGW WenKai TC', 'Noto Serif SC', serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "jiangxi-zhuokai",
    "name": "Jiangxi ZhuoKai",
    "nameZh": "江西拙楷",
    "category": "serif",
    "tags": [
      "手写楷体",
      "国风人文",
      "免费商用"
    ],
    "foundry": "黄煜臣",
    "year": 2020,
    "description": "独立设计师历时半年创作的手写楷体，保留自然书写斑驳肌理与朴拙气质，极适合国风文创与人文专题。",
    "specimen": "江西拙楷 · 朴拙自然手写意",
    "sampleText": "物华天宝，人杰地灵。笔触带有温润自然的手写肌理与东方人文气息。",
    "weights": [
      400
    ],
    "glyphCount": 6763,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 2355,
    "ttfSizeKb": 4506,
    "cssFamily": "'LXGW WenKai TC', 'ZCOOL XiaoWei', serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "playfair-display",
    "name": "Playfair Display",
    "nameZh": "Playfair Display",
    "category": "serif",
    "tags": [
      "衬线",
      "杂志封面",
      "高对比"
    ],
    "foundry": "Claus Eggers Sørensen",
    "year": 2011,
    "description": "受 18 世纪欧洲过渡期铅字启发的开源高对比度衬线体，笔划粗细对比鲜明，是高端编辑排版与时尚标题首选。",
    "specimen": "Playfair Display · Editorial",
    "sampleText": "High-contrast transitional serif inspired by the European Enlightenment era.",
    "weights": [
      400,
      500,
      600,
      700,
      800
    ],
    "glyphCount": 1320,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 92,
    "ttfSizeKb": 256,
    "cssFamily": "'Playfair Display', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga",
      "onum"
    ]
  },
  {
    "id": "merriweather",
    "name": "Merriweather",
    "nameZh": "Merriweather",
    "category": "serif",
    "tags": [
      "衬线",
      "屏显正文",
      "高 x-height"
    ],
    "foundry": "Sorkin Type",
    "year": 2010,
    "description": "专为屏幕长文阅读打造的开源西文衬线体，x 高度大、字怀开阔且衬线扎实，在新闻媒体与博客正文中表现优异。",
    "specimen": "Merriweather · Screen Reading",
    "sampleText": "Designed to be pleasant to read on screens at both small and large sizes.",
    "weights": [
      300,
      400,
      700,
      900
    ],
    "glyphCount": 1150,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 82,
    "ttfSizeKb": 225,
    "cssFamily": "'Merriweather', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "lora-serif",
    "name": "Lora",
    "nameZh": "Lora",
    "category": "serif",
    "tags": [
      "衬线",
      "当代优雅",
      "可变字体"
    ],
    "foundry": "Cyreal",
    "year": 2011,
    "description": "带有书法笔触弧线的当代开源衬线字体，平衡了艺术优雅与正文可读性，是故事叙述与品牌官网的热门选择。",
    "specimen": "Lora · Contemporary Elegance",
    "sampleText": "A well-balanced contemporary serif with roots in calligraphy.",
    "weights": [
      400,
      500,
      600,
      700
    ],
    "glyphCount": 1280,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 82,
    "ttfSizeKb": 236,
    "cssFamily": "'Lora', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "crimson-pro",
    "name": "Crimson Pro",
    "nameZh": "Crimson Pro",
    "category": "serif",
    "tags": [
      "衬线",
      "学术书籍",
      "老式数字"
    ],
    "foundry": "Jacques Le Bailly",
    "year": 2019,
    "description": "面向学术出版与经典图书排版优化的开源古罗马体衬线家族，支持全字重可变与旧式数字，优雅且极度耐读。",
    "specimen": "Crimson Pro · Academic Press",
    "sampleText": "Crafted for book production, academic papers, and long-form essays.",
    "weights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 1390,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 92,
    "ttfSizeKb": 266,
    "cssFamily": "'Crimson Pro', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga",
      "onum"
    ]
  },
  {
    "id": "libre-baskerville",
    "name": "Libre Baskerville",
    "nameZh": "Libre Baskerville",
    "category": "serif",
    "tags": [
      "衬线",
      "经典英伦",
      "网页正文"
    ],
    "foundry": "Impallari Type",
    "year": 2012,
    "description": "针对网页正文像素渲染深度优化的开源 Baskerville 衬线体，字怀略宽、对比柔和，兼具权威感与古典韵味。",
    "specimen": "Libre Baskerville · Classic",
    "sampleText": "Optimized for web body text with wider counters and refined contrast.",
    "weights": [
      400,
      700
    ],
    "glyphCount": 940,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 72,
    "ttfSizeKb": 195,
    "cssFamily": "'Libre Baskerville', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "harmony-sans",
    "name": "HarmonyOS Sans",
    "nameZh": "HarmonyOS Sans",
    "category": "sans",
    "tags": [
      "无衬线",
      "现代",
      "多端一致"
    ],
    "foundry": "华为",
    "year": 2021,
    "description": "华为鸿蒙系统官方字体，专为数字多端界面优化，笔画简洁均衡，具备出色的屏幕可读性。",
    "specimen": "HarmonyOS 鸿蒙智联 · 万物互联",
    "sampleText": "鸿蒙初辟，天地始开。万物互联，智慧生活。",
    "weights": [
      100,
      300,
      400,
      500,
      700,
      900
    ],
    "glyphCount": 65535,
    "license": "免费商用",
    "variable": true,
    "woff2SizeKb": 2458,
    "ttfSizeKb": 4198,
    "cssFamily": "'Noto Sans SC', 'Inter', -apple-system, sans-serif",
    "openType": [
      "kern",
      "liga",
      "calt",
      "mark"
    ]
  },
  {
    "id": "misans",
    "name": "MiSans",
    "nameZh": "MiSans",
    "category": "sans",
    "tags": [
      "无衬线",
      "全字重",
      "OpenType"
    ],
    "foundry": "小米",
    "year": 2021,
    "description": "小米系统全字重无衬线字体，提供 10 级字重与丰富 OpenType 特性，平直有力、清晰锐利。",
    "specimen": "MiSans · 10 级全字重锐利呈现",
    "sampleText": "永远相信美好的事情即将发生，0123456789。",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 29093,
    "license": "免费商用",
    "variable": true,
    "woff2SizeKb": 3174,
    "ttfSizeKb": 5325,
    "cssFamily": "'Noto Sans SC', 'Inter', sans-serif",
    "openType": [
      "kern",
      "liga",
      "calt",
      "tnum",
      "zero"
    ]
  },
  {
    "id": "alibabapuhuiti",
    "name": "Alibaba PuHuiTi",
    "nameZh": "阿里巴巴普惠体 3.0",
    "category": "sans",
    "tags": [
      "无衬线",
      "商业设计",
      "企业级"
    ],
    "foundry": "阿里巴巴",
    "year": 2023,
    "description": "阿里巴巴面向全球商业生态推出的免费商用字体，3.0 版本全面升级字怀与中宫比例。",
    "specimen": "普惠设计 · 让商业更美好",
    "sampleText": "让天下没有难做的生意，设计让商业更美好。",
    "weights": [
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 54000,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 2765,
    "ttfSizeKb": 4608,
    "cssFamily": "'Noto Sans SC', 'PingFang SC', sans-serif",
    "openType": [
      "kern",
      "liga",
      "calt",
      "tnum"
    ]
  },
  {
    "id": "honor-sans-jeb",
    "name": "Honor Sans JEB",
    "nameZh": "Honor Sans JEB",
    "category": "sans",
    "tags": [
      "无衬线",
      "品牌",
      "科技人文"
    ],
    "foundry": "荣耀",
    "year": 2022,
    "description": "荣耀品牌定制无衬线字体，兼顾几何秩序与人文温度，适合品牌展示与高密度企业级界面。",
    "specimen": "HONOR 荣耀视界 · 几何秩序",
    "sampleText": "勇敢做自己，创造属于我们的荣耀时刻。",
    "weights": [
      400,
      500,
      600,
      700
    ],
    "glyphCount": 42800,
    "license": "免费商用",
    "variable": true,
    "woff2SizeKb": 2662,
    "ttfSizeKb": 4403,
    "cssFamily": "'Inter', 'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga",
      "tnum"
    ]
  },
  {
    "id": "opposans",
    "name": "OPPO Sans",
    "nameZh": "OPPO Sans",
    "category": "sans",
    "tags": [
      "无衬线",
      "现代",
      "移动端"
    ],
    "foundry": "OPPO & 汉仪",
    "year": 2019,
    "description": "OPPO 品牌定制字体，采用全新骨架与微弧切角，在移动端高分屏上兼具优雅与清晰度。",
    "specimen": "OPPO Sans · 至美科技美学",
    "sampleText": "科技以人为本，美学与功能的完美融合。",
    "weights": [
      300,
      400,
      500,
      700
    ],
    "glyphCount": 35600,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 2560,
    "ttfSizeKb": 4096,
    "cssFamily": "'Noto Sans SC', 'PingFang SC', sans-serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "sourcehansans",
    "name": "Source Han Sans",
    "nameZh": "思源黑体",
    "category": "sans",
    "tags": [
      "无衬线",
      "泛中日韩",
      "开源标杆"
    ],
    "foundry": "Adobe & Google",
    "year": 2014,
    "description": "Adobe 与 Google 联合打造的开源泛中日韩字体，字形标准严谨，覆盖超 65,535 个字符。",
    "specimen": "思源黑体 · 泛中日韩开源标杆",
    "sampleText": "思源黑体是 Adobe 与 Google 联合开发的开源泛中日韩黑体。",
    "weights": [
      200,
      300,
      400,
      500,
      700,
      900
    ],
    "glyphCount": 65535,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 4301,
    "ttfSizeKb": 6963,
    "cssFamily": "'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga",
      "calt",
      "halt"
    ]
  },
  {
    "id": "lxgw-neoxihei",
    "name": "LXGW NeoXiHei",
    "nameZh": "霞鹜新晰黑",
    "category": "sans",
    "tags": [
      "无衬线",
      "大陆规范",
      "开源"
    ],
    "foundry": "LXGW 落霞孤鹜",
    "year": 2022,
    "description": "基于 IPAex 黑体衍生并按中国大陆字形规范全面修订的开源黑体，兼具屏显利落感与温和长文可读性。",
    "specimen": "霞鹜新晰黑 · 清晰温润黑体",
    "sampleText": "在传统清晰黑体骨架基础上，系统修订为中国大陆规范字形。",
    "weights": [
      400
    ],
    "glyphCount": 31200,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 3482,
    "ttfSizeKb": 6042,
    "cssFamily": "'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "glow-sans",
    "name": "Glow Sans SC",
    "nameZh": "未来荧黑",
    "category": "sans",
    "tags": [
      "无衬线",
      "清新轻快",
      "多字宽"
    ],
    "foundry": "未来造字",
    "year": 2020,
    "description": "基于思源黑体再设计的现代开源黑体，造型简明轻快、中宫收紧，提供多档字宽与字重，极适合现代 UI。",
    "specimen": "未来荧黑 · 简明现代轻快",
    "sampleText": "多重字重与字宽体系，让界面与视觉海报兼具清爽呼吸感。",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      700,
      900
    ],
    "glyphCount": 42000,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 3072,
    "ttfSizeKb": 5222,
    "cssFamily": "'Noto Sans SC', 'Plus Jakarta Sans', sans-serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "inter-ui",
    "name": "Inter",
    "nameZh": "Inter",
    "category": "sans",
    "tags": [
      "无衬线",
      "西文 UI",
      "可变字体"
    ],
    "foundry": "Rasmus Andersson",
    "year": 2024,
    "description": "专为电脑屏幕设计的西文无衬线标杆，超高 x-height 与丰富数字特性，是 Ant Design 生态绝佳西文搭档。",
    "specimen": "Inter UI 4.0 · 0123456789",
    "sampleText": "The quick brown fox jumps over the lazy dog. 0123456789",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 2540,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 113,
    "ttfSizeKb": 328,
    "cssFamily": "'Inter', -apple-system, sans-serif",
    "openType": [
      "kern",
      "liga",
      "calt",
      "tnum",
      "cv05"
    ]
  },
  {
    "id": "ibm-plex-sans",
    "name": "IBM Plex Sans",
    "nameZh": "IBM Plex Sans",
    "category": "sans",
    "tags": [
      "无衬线",
      "企业级",
      "多语种"
    ],
    "foundry": "IBM / Mike Abbink",
    "year": 2017,
    "description": "IBM 开源企业级超级字体家族核心成员，在人文温度与工程精密感间取得极佳平衡，适合科技产品与数据看板。",
    "specimen": "IBM Plex Sans · Enterprise",
    "sampleText": "Engineered for legibility across print, web, and enterprise dashboards. 0123456789",
    "weights": [
      300,
      400,
      500,
      600,
      700
    ],
    "glyphCount": 2280,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 123,
    "ttfSizeKb": 348,
    "cssFamily": "'IBM Plex Sans', 'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga",
      "tnum",
      "zero"
    ]
  },
  {
    "id": "dm-sans",
    "name": "DM Sans",
    "nameZh": "DM Sans",
    "category": "sans",
    "tags": [
      "无衬线",
      "低对比几何",
      "品牌官网"
    ],
    "foundry": "Colophon Foundry",
    "year": 2019,
    "description": "专为小字号界面与现代数字品牌打造的低对比几何无衬线体，线条干净利落，支持 9 级可变字重。",
    "specimen": "DM Sans · Clean Geometric UI",
    "sampleText": "Low-contrast geometric sans designed for crisp modern interfaces.",
    "weights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "glyphCount": 1420,
    "license": "OFL-1.1",
    "variable": true,
    "woff2SizeKb": 82,
    "ttfSizeKb": 225,
    "cssFamily": "'DM Sans', 'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga",
      "tnum"
    ]
  },
  {
    "id": "smileySans",
    "name": "Smiley Sans",
    "nameZh": "得意黑",
    "category": "display",
    "tags": [
      "展示",
      "几何斜切",
      "标题利器"
    ],
    "foundry": "atelierAnchor",
    "year": 2022,
    "description": "在人文观感与几何特征间寻得平衡的窄体美术黑体，自带 6 度斜切动势，极适合海报与视频标题。",
    "specimen": "得意黑 · 锋芒几何斜切",
    "sampleText": "得意黑是一款具有几何特征与人文气息的展示字体。",
    "weights": [
      400
    ],
    "glyphCount": 8335,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 2150,
    "ttfSizeKb": 3584,
    "cssFamily": "'ZCOOL QingKe HuangYou', 'Noto Sans SC', sans-serif",
    "openType": [
      "liga",
      "calt",
      "dlig"
    ]
  },
  {
    "id": "dingtalk-jinbu",
    "name": "DingTalk JinBuTi",
    "nameZh": "钉钉进步体",
    "category": "display",
    "tags": [
      "展示",
      "科技活力",
      "标题正文"
    ],
    "foundry": "钉钉 & 汉仪字库",
    "year": 2022,
    "description": "钉钉与汉仪字库联合打造的永久免费商用字体，融合科技活力与自然书写美感，收录 7,526 个中英文字符。",
    "specimen": "钉钉进步体 · 科技与书写之美",
    "sampleText": "科技活力的同时兼具自然书写美感，向所有个人与组织永久免费商用。",
    "weights": [
      400
    ],
    "glyphCount": 7526,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 1434,
    "ttfSizeKb": 2662,
    "cssFamily": "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "alimama-shuhei",
    "name": "Alimama ShuHeiTi",
    "nameZh": "阿里妈妈数黑体",
    "category": "display",
    "tags": [
      "展示",
      "电商营销",
      "粗黑体"
    ],
    "foundry": "阿里妈妈·智造字",
    "year": 2022,
    "description": "阿里妈妈人机协同打造的营销粗黑体，字型饱满中正、落笔厚实简练，专为电商大促与广告主标题而生。",
    "specimen": "阿里妈妈数黑体 · 先锋厚实",
    "sampleText": "字型饱满中正，布白极具现代韵律，高效解决商业营销用字需求。",
    "weights": [
      700
    ],
    "glyphCount": 6767,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 1331,
    "ttfSizeKb": 2458,
    "cssFamily": "'Noto Sans SC', sans-serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "uisdc-title-black",
    "name": "YouSheBiaoTiHei",
    "nameZh": "优设标题黑",
    "category": "display",
    "tags": [
      "展示",
      "8° 倾斜",
      "力量感"
    ],
    "foundry": "优设 & 字由",
    "year": 2019,
    "description": "优设网与字由联合推出的免费商用标题黑体，8° 水平倾斜搭配宽扁字身与锐利尖角，极具速度感与冲击力。",
    "specimen": "优设标题黑 · 8° 速度与力量",
    "sampleText": "专为品牌广告、电商海报与产品包装标题打造的免费商用斜体黑字。",
    "weights": [
      400
    ],
    "glyphCount": 6763,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 1229,
    "ttfSizeKb": 2355,
    "cssFamily": "'ZCOOL QingKe HuangYou', sans-serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "zcool-xiaowei",
    "name": "ZCOOL XiaoWei",
    "nameZh": "站酷小薇 LOGO 体",
    "category": "display",
    "tags": [
      "展示",
      "品牌标志",
      "优雅"
    ],
    "foundry": "李大卫 / 站酷",
    "year": 2018,
    "description": "将宋体优雅折笔与无衬线现代骨架融合的创意标题字体，兼具高端感与识别度。",
    "specimen": "站酷小薇 · 东方品牌格调",
    "sampleText": "于细微处见匠心，赋予品牌标题独特东方审美张力。",
    "weights": [
      400
    ],
    "glyphCount": 9120,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 1843,
    "ttfSizeKb": 3174,
    "cssFamily": "'ZCOOL XiaoWei', 'Noto Serif SC', serif",
    "openType": [
      "kern",
      "liga"
    ]
  },
  {
    "id": "zcool-yuyang",
    "name": "ZCOOL Tsanger YuYang",
    "nameZh": "站酷仓耳渔阳体",
    "category": "display",
    "tags": [
      "展示",
      "方圆结合",
      "5 字重"
    ],
    "foundry": "仓耳字库 & 站酷",
    "year": 2020,
    "description": "融合宋黑二体结构并在转折处采用圆角处理的免费商用家族字体，方圆结合、厚重灵动，内置 5 级字重。",
    "specimen": "仓耳渔阳体 · 方圆厚重灵动",
    "sampleText": "将宋体韵味与黑体张力融为一体，5 级字重覆盖标题与副标场景。",
    "weights": [
      100,
      300,
      400,
      600,
      700
    ],
    "glyphCount": 6763,
    "license": "免费商用",
    "variable": false,
    "woff2SizeKb": 1638,
    "ttfSizeKb": 2970,
    "cssFamily": "'ZCOOL XiaoWei', 'Noto Sans SC', sans-serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "zcool-huangyou",
    "name": "ZCOOL QingKe HuangYou",
    "nameZh": "站酷庆科黄油体",
    "category": "display",
    "tags": [
      "展示",
      "圆角几何",
      "标题"
    ],
    "foundry": "郑庆科 / 站酷",
    "year": 2018,
    "description": "每个直角均以 4pt 圆角处理的几何美术字体，右下角 45° 切角抬高视觉重心，兼具现代潮酷感与亲和力。",
    "specimen": "庆科黄油体 · 4pt 圆角美学",
    "sampleText": "线条圆润有趣、重心挺拔，专为短视频封面与品牌大标题打造。",
    "weights": [
      400
    ],
    "glyphCount": 6763,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 1536,
    "ttfSizeKb": 2867,
    "cssFamily": "'ZCOOL QingKe HuangYou', sans-serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "zcool-kuaile",
    "name": "ZCOOL KuaiLe",
    "nameZh": "站酷快乐体",
    "category": "display",
    "tags": [
      "展示",
      "圆润趣味",
      "海报"
    ],
    "foundry": "站酷 / 刘兵克工作室",
    "year": 2016,
    "description": "由站酷与刘兵克工作室共同推出的免费商用创意字体，笔画圆润饱满、结构轻松活泼，非常适合休闲品牌与活动页。",
    "specimen": "站酷快乐体 · 轻松趣味创意",
    "sampleText": "字体圆润亲切充满活力，让活动海报与年轻化品牌瞬间出彩。",
    "weights": [
      400
    ],
    "glyphCount": 6763,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 1741,
    "ttfSizeKb": 3072,
    "cssFamily": "'ZCOOL KuaiLe', sans-serif",
    "openType": [
      "kern"
    ]
  },
  {
    "id": "mashan-zheng",
    "name": "Ma Shan Zheng",
    "nameZh": "马善政毛笔楷书",
    "category": "display",
    "tags": [
      "书法",
      "国风展示",
      "海报"
    ],
    "foundry": "马善政",
    "year": 2019,
    "description": "笔力遒劲、收放有度的免费商用毛笔楷书字体，适合节庆海报、文化展板与国潮视觉设计。",
    "specimen": "气韵生动 · 笔走龙蛇",
    "sampleText": "大江东去，浪淘尽，千古风流人物。",
    "weights": [
      400
    ],
    "glyphCount": 7450,
    "license": "OFL-1.1",
    "variable": false,
    "woff2SizeKb": 1638,
    "ttfSizeKb": 2970,
    "cssFamily": "'Ma Shan Zheng', 'KaiTi', cursive",
    "openType": [
      "kern"
    ]
  }
];
