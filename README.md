# 向野 XIANGYE · v4 交互网页

基于 Figma 画板 https://www.figma.com/design/jkPYd3Cq2EcSRH2cYBSSWP?node-id=52-4271 和原有 HTML 内容。

直接打开 index.html，或运行 python3 build.py 后托管 dist 目录。所有图片、遮罩与动效脚本均使用本地文件。

- 首页使用 Figma 导出的清晰原图与独立柔焦双镜遮罩。按最终确认采用悬停自动放大、移开恢复；左右按钮切换风景。双镜开口保持正圆，画面裁切在首屏黑色容器中，中文说明位于照片左下角、英文标题居中。
- 原有路线筛选、线路档案、离线示意图、冥想体验、App 展示、FAQ 和咨询演示继续保留；移动端布局做了适配。
- 系统设置减少动态效果时关闭镜头推进，。
- GSAP 前景 scale 2 / z 350，背景 scale 1.1，中心原点、power1.inOut。按后续确认，镜头进度由悬停播放与移开倒放控制，不再绑定 scrub；取消滚动固定和占位，下一屏自然紧接首屏。触屏用“进入风景”按钮切换。图片与字体加载、窗口变化后重新计算。
- 路线数据、摄影说明与咨询演示沿用原稿，未接入真实预订后端。

动效参考：
https://codepen.io/GreenSock/pen/YzbPYMx
https://tympanus.net/Tutorials/LoopScrolling/
https://tympanus.net/codrops/2023/01/11/getting-creative-with-infinite-loop-scrolling/
