# alexroots.com 改版说明（给 ChatGPT / Cursor / Muse 都能用）

把整个文件夹（或 zip）和这份说明一起发给 AI，一次只提一个需求，改完解压双击 index.html 检查图片和链接。

## 站点现状
- 纯静态 HTML/CSS，零构建：index.html（首页+9 个项目卡片）、about.html、contact.html、projects/（9 个项目页）、style.css、images/（压缩图）
- 最新作品 SKIPPIN'（NYU ITP Winter Show 2026，与 Amanda Wang）已加为首页第一张卡片，详情页 projects/skippin.html
- 部署目标：Cloudflare Pages 免费托管 + alexroots.com 域名（DNS 在 Squarespace Domains 改指向）

## 硬约束（改版时不要破坏）
1. 保持所有现有文字内容、图片路径、项目页链接不变，只改排版/样式/结构时先说明改了哪些文件
2. 不要引入需要构建的框架；保持纯静态、双击 index.html 能打开
3. 移动端不能崩：卡片网格、导航、标题字号都要自适应
4. 图片继续用 images/ 里的压缩版，不要把原图塞进仓库；视频用 Vimeo/YouTube 嵌入

## 作者定位（设计气质参考）
Alex Zhou，NYU ITP 在读，方向是游戏 + 身体化/无形交互（embodied / intangible interaction），做过石子控制器、陶瓷触觉物、AI NPC 等。作品集要同时说服：游戏/创意科技实习招聘方、ITP 圈内人。

## 三个可选设计方向（选一个再让 AI 动手）
A. **实验艺术极简**：大留白、衬线标题、黑白+一个强调色，项目图大面积铺开，像画廊
B. **游戏开发者**：暗色底、等宽字体点缀、卡片带 hover 动效和标签筛选（Game / Research / Physical Computing）
C. **自然疗愈**：呼应 SKIPPIN' 和 Warm Stone，米白+苔绿/石色、圆角、柔和阴影，排版像一本安静的作品册

## 可直接复制的开场 prompt
> 这是我的作品集网站（纯静态 HTML/CSS，结构见 REDESIGN-BRIEF.md）。请先读懂结构，然后按方向 [A/B/C] 重新设计 UI/UX：保持所有现有内容、图片路径和链接不变，只改排版和样式。改完把完整文件打包成 zip 给我，并列出改了哪些文件、为什么。

## 加新作品的 prompt
> 按 projects/skippin.html 的格式新增一个项目页：标题 [ ]，一句话介绍 [ ]，详情 [ ]，图片我附上了（放进 images/ 并压缩到长边 1600px 以内）。同时在 index.html 的项目网格里加一张卡片，位置在 [最前/最后]，标签用 [ ]。其他页面不要动。
