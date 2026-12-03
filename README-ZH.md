<h1 align="center">Apple，重新构建。</h1>

<p align="center">
  <strong>每一页。每一次滚动。每一个像素。</strong><br>
  用 React 从零打造，忠实还原 apple.com。
</p>

<p align="center">
  <a href="#亮点">亮点</a> ·
  <a href="#页面一览">页面一览</a> ·
  <a href="#技术规格">技术规格</a> ·
  <a href="#开始使用">开始使用</a>
</p>

<p align="center">
  <sub><a href="README.md">English</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">Français</a> · 中文</sub>
</p>

<p align="center">
  <img src="./assets/preview-home.png" alt="Apple，重新构建。首页预览" width="900">
</p>

---

## 亮点

### 一眼就熟悉。
主视觉、产品网格、章节导航与轮播，依照真实网站逐个版块重建。同样的节奏，同样的克制。

### 动效，随你而动。
画面在进入屏幕时徐徐呈现，数字自动跳动，固定版块随滚动进度变化。想要更少动效？它会自动停下。

### 十五个页面。一套系统。
所有页面共用同一套组件。Mac 页面的主视觉，与 iPhone 页面的表现完全一致。

### App Store，也在这里。
App Store 网页版的静态副本位于 `/app-store/`，可从 Entertainment 页面和页脚进入。

---

## 页面一览

| 页面 | 路由 |
| :-- | :-- |
| 首页 | `/` |
| Store | `/store` |
| Mac | `/mac` |
| 购买 MacBook Neo | `/mac/buy-macbook-neo` |
| iPad | `/ipad` |
| iPhone | `/iphone` |
| iPhone 17 Pro | `/iphone/iphone-17` |
| Watch | `/watch` |
| Vision | `/vision` |
| AirPods | `/airpods` |
| 电视与家居 | `/tv-home` |
| 娱乐 | `/entertainment` |
| 配件 | `/accessories` |
| 技术支持 | `/support` |
| App Store | `/app-store/` |

---

## 技术规格

| | |
| :-- | :-- |
| **框架** | React 19 |
| **语言** | TypeScript 5.9 |
| **构建** | Vite 7 |
| **路由** | React Router 7 |
| **样式** | 手写 CSS：Grid、Flexbox、CSS 变量。 |
| **动效** | `IntersectionObserver` 与滚动进度，不依赖任何动画库。 |
| **辅助功能** | 遵循 `prefers-reduced-motion`。 |
| **依赖** | 运行时仅三个。仅此而已。 |

---

## 开始使用

```sh
git clone https://github.com/eyversgo/apple-rebuilt.git
cd apple-rebuilt
npm install
npm run dev
```

在 Windows 上，只需双击 **`start.bat`**。它会自动安装所需内容，并在 `http://127.0.0.1:5211/` 打开网站。

| 命令 | 作用 |
| :-- | :-- |
| `npm run dev` | 启动开发服务器。 |
| `npm run build` | 类型检查并构建生产版本。 |
| `npm run preview` | 预览生产版本。 |
| `npm run lint` | 使用 ESLint 检查代码。 |

---

<sub>
本项目为独立的学习项目，与 Apple Inc. 无任何关联，亦未获其认可或赞助。Apple、Apple 标志、Mac、MacBook、iPad、iPhone、Apple Watch、Apple Vision Pro、AirPods、Apple TV 和 App Store 是 Apple Inc. 在美国及其他国家和地区注册的商标。所有产品图片、视频与文案均归其各自所有者所有。
<br><br>
Copyright © 2026 eyversgo。代码以 <a href="LICENSE">MIT 许可证</a> 发布。
</sub>
