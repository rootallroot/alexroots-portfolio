# Portfolio — Information Architecture (Re 定稿方向, 2026-12-26)

## 01. Player Profile
个人介绍、教育背景、工作经历、技能、奖项、CV 和联系方式。视觉上以个人足球球员卡作为核心。

## 02. Projects（9）
Filters: All / Game / Product / Physical Computing / Creative Coding / Visual Design

| ID | Project | 简介 | Tags |
|---|---|---|---|
| P01 | SKIPPIN' | 结合打水漂、冥想与生成式视觉艺术的沉浸式实体交互体验，探索情绪释放与自我疗愈 | Physical Computing · Creative Coding · Game |
| P02 | Offside Dream | AI 驱动的女子足球叙事游戏，玩家的决策影响队友关系、比赛表现与剧情走向 | Game |
| P03 | Answer Campus | 基于心理学理论的校园叙事游戏，通过对话选择与人物关系探索社交压力及应对策略 | Game |
| P04 | Anytime Anywhere — The Clock | 通过旋转实体时钟穿梭于四座城市，将观众的身影融入异地场景，探索国际学生的思乡情绪 | Physical Computing · Creative Coding |
| P05 | Digital Ukulele | 基于 Arduino 与 p5.js 制作的电子尤克里里，通过实体按钮与滑动装置控制演奏 | Physical Computing · Creative Coding |
| P06 | 2026 ITP Winter Show Official Poster | 为 NYU ITP Winter Show 设计的官方海报 | Visual Design |
| P07 | WarmStone | 通过参与式设计与个性化陶瓷产品，探索材质、触觉与情绪调节之间的关系 | Product |
| P08 | MindJourney | 结合照片、文字与多模态大语言模型的 AI 日记产品，帮助年轻人进行个性化自我反思 | Product |
| P09 | Waste !t | NYU UXC Designathon 团队交互网站原型，获得唯一的 Best Use of BASE44 Award | Product |

独立 Creative Coding 小作品后续加入 Projects，共用 Creative Coding 标签，暂不计入 9 个主要项目。

## 03. Research（6）
Filters: All / HCI / Gaming / Psychology / Marketing

| ID | Project | 简介 | Tags |
|---|---|---|---|
| R01 | AI NPC+ Gaming | 研究 AI 驱动的 NPC 如何通过社会临场感影响玩家的沉浸感、参与度与自主感 | HCI · Gaming |
| R02 | Anger Control & Gaming | 探索游戏难度、游戏体验与玩家愤怒情绪调节之间的关系 | Gaming · Psychology |
| R03 | Game User Research | 围绕玩家行为、用户需求与游戏体验开展的用户研究 | HCI · Gaming |
| R04 | Gender & Sports Marketing | 探索体育营销中的性别呈现、女性运动与受众态度之间的关系 | Marketing · Psychology |
| R05 | Narrative Perspective & Empathy | 研究不同叙事视角如何影响受众的共情能力、情感投入与亲社会行为 | Psychology |
| R06 | INTERSPORT Global Marketing | 全球体育品牌营销实践，涉及数字内容制作、社交媒体运营与受众洞察 | Marketing |

## 结构
HOME — Interactive Card Drawing
- 01 Player Profile: About Me / Experience & Education
- 02 Projects: filters → Individual Project Page
- 03 Research: filters → Individual Research Page

## 划分依据
按主要交付成果划分。WarmStone / MindJourney 有论文但具备产品原型，归 Projects；AI NPC+ Gaming 主要展示实验设计、数据分析与研究发现，归 Research。

## 设计概念（2026-12-26，视觉暂定待精修）
以足球球员收藏卡和抽卡游戏为灵感，把作品集浏览做成游戏化探索：
- 首页：鼠标控制一只手绘的手，从洗好的卡牌中抽取个人球员卡（DRAW CARD）
- 球员卡：国籍 CN / 学校 NYU / 年龄 24 / 个人照片；能力值区域改为导航菜单（01 About / 02 Projects / 03 Research / 04 Contact）
- 点击菜单后球员卡缩小移至左侧，右侧展开纸质档案（文件夹标签页 Profile/Projects/Research/Contact），项目以卡片网格展示，可切换 Cards/List，分页浏览
- 视觉：黑白复古摄影、手绘线条、印章字体、真实纸张纹理、实体卡牌交互动效
- 参考图：Re 提供的两张概念图（首页抽卡 + Projects 档案页）
