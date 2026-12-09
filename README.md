# 粒子圣诞树

**🎄 在线直接打开：[点击体验 3D 粒子圣诞树（紫星主题）](https://bunachidangfan.github.io/particle-christmas-tree/?style=purple)** · [霓虹主题](https://bunachidangfan.github.io/particle-christmas-tree/?style=cyber) · [彩灯主题](https://bunachidangfan.github.io/particle-christmas-tree/?style=classic)

> 如需在本地离线预览，可下载仓库后运行 [打开圣诞树.py](打开圣诞树.py)（Windows 已关联 Python 3 时可直接双击，或在项目根目录运行 `python 打开圣诞树.py`）。

基于 **Three.js + Vite** 构建的北极极夜 3D 交互粒子圣诞树，支持 **62 秒贺卡剧情模式** 与 **自由赏树模式** 一键切换：
1. **北极极夜天幕层**：纯 GLSL 深邃墨蓝黑极夜夜空 + 微弱深空银河 + 3 层丝滑舞动的经典极夜极光（翡翠绿 → 冰青 → 上缘淡紫）+ 锐利寒星、十字星芒亮星与高空 3D 拖尾流星。
2. **远景大烟花层**：在圣诞树左右两侧高空对称盛放的 5 花型多色丝状大礼花，支持按屏幕宽高比自动适配（竖屏手机不跑出画面），暂停时平滑淡出。
3. **深黑镜面夜地层**：宽柔过渡的深邃黑曜石镜面地面，清晰映出树身粒子、螺旋光轨倒影与微弱极光暗波纹。
4. **圣诞树主体与全套 3D 挂件层**：立体五角水晶领航星以缓动曲线盘旋点亮 6.2 圈极细螺旋光轨、22,000 颗银白冰晶粒子树冠，树身挂满合批优化的红白拐杖糖、金色双铃铛+蝴蝶结、立体六角冰晶雪花、彩球、迷你礼盒、52 颗暖金灯珠与树底 14 个环绕 3D 礼盒堆。
5. **树底文字层**：树底正前上方清晰无遮挡的衬线体 `Merry Christmas` 渐显文字。
6. **前景飘雪层**：满屏三层景深纯白飘雪与树身飘洒星尘（双时钟分离：暂停时剧情动画平滑静止，雪花与极夜星空继续轻盈流动）。

## 观看与交互

- **视角操控**：单指或鼠标拖动环视，双指或滚轮缩放，双击平滑复位。
- **点击互动**：任意位置轻点可触发对应方向的丝状烟花并抛出自转回弹的 3D 圣诞礼盒。
- **3D 拍立得相册**：支持点击挂饰相框拉近特写，以及在面板中导入本地照片替换挂饰画面。
- **灯光与音画**：点击「灯光」可切换紫星（`purple`）、彩灯（`classic`）、霓虹（`cyber`）三套主题，调节飘雪、辉光、画质与音频律动（内置节拍 / 麦克风 / 本地音乐）。
- **快捷按键**：桌面端支持空格键播放/暂停、左右方向键每次跳转 2 秒。
- **URL 参数**：支持 `?style=purple&bloom=0.8&audio=off`（`style` 可选 `purple` / `classic` / `cyber`）。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| `web/index.html`、`web/src/` | 最新版 Three.js 粒子圣诞树源码（场景模块位于 `web/src/scene/`，时间轴/配置/音频核心位于 `web/src/core/`） |
| `web/assets/` | 拍立得插画与标题原始素材 |
| `web/scripts/postbuild.mjs` | 构建后处理脚本（复制素材、生成 `_headers` 与 `netlify.toml`） |
| `preview/手机网页版/` | Vite 构建生成的纯静态发布目录，可直接部署至 Netlify 或静态托管 |
| `preview/film.test.cjs` | 时间轴、播放控制、视角阻尼与画质守卫单元测试 |
| `vite.config.mjs`、`package.json` | Vite 打包配置与 npm 脚本 |
| `netlify.toml` | Netlify 发布目录与安全响应头配置 |
| `打开圣诞树.py` | 一键启动本地 HTTP 预览服务 |

## 开发、构建与测试

需安装 Node.js 22+（推荐 24）：

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 运行核心逻辑单元测试
npm test

# 构建纯静态产物到 preview/手机网页版/
npm run build
```

> Windows PowerShell 若限制执行 `npm.ps1`，请改用 `npm.cmd run build` / `npm.cmd test`。

本地预览纯静态产物：

```bash
python -m http.server 8786 --bind 127.0.0.1 --directory "preview/手机网页版"
```

浏览器访问 `http://127.0.0.1:8786/?style=purple` 即可体验。
