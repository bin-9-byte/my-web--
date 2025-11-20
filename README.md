# Collectiv Gallery Website

一个当代艺术画廊网站，展示摄影、绘画和雕塑作品。

## 📁 项目结构

```
my web Ⅱ/
├── index.html          # 主 HTML 文件（包含所有三个页面）
├── styles.css          # CSS 设计系统和样式
├── script.js           # JavaScript 路由和交互
├── images/             # 图片资源文件夹
│   ├── hero-artwork.jpg
│   ├── photography-*.jpg
│   ├── painting-*.jpg
│   ├── sculpture-*.jpg
│   ├── portrait-*.jpg
│   └── ...
└── README.md           # 本文件
```

## 🎨 设计系统

### 颜色系统

所有颜色定义在 `styles.css` 的 `:root` 选择器中，使用 CSS 变量（Custom Properties）。

**修改颜色时，只需编辑以下部分：**

```css
/* styles.css - 第11-19行 */
:root {
  /* Color Tokens - Primary Palette */
  --color-brand-blue: #0000FF;        /* 品牌主色 */
  --color-pure-white: #FFFFFF;        /* 白色 */
  --color-pure-black: #000000;        /* 黑色 */
  --color-gray-900: #1A1A1A;          /* 深灰 */
  --color-gray-700: #333333;          /* 中深灰 */
  --color-gray-500: #666666;          /* 中灰 */
  --color-gray-300: #CCCCCC;          /* 浅灰 */
  --color-gray-200: #E5E5E5;          /* 极浅灰 */
  --color-gray-100: #F5F5F5;          /* 背景灰 */
}
```

**语义化颜色变量（自动映射）：**
- `--color-primary` → 主色调（按钮、链接等）
- `--color-background` → 背景色
- `--color-text-primary` → 主要文字颜色
- `--color-text-secondary` → 次要文字颜色
- `--color-border-light` → 边框颜色

### 间距系统

基于 8px 网格系统：
- `--spacing-xs`: 8px
- `--spacing-sm`: 16px
- `--spacing-md`: 24px
- `--spacing-lg`: 32px
- `--spacing-xl`: 48px
- `--spacing-2xl`: 64px
- `--spacing-3xl`: 96px

### 字体系统

- **字体家族**: Inter (Google Fonts)
- **字号**: 使用响应式 `clamp()` 函数，自动适配不同屏幕
- **字重**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

## 🖼️ 图片替换指南

### 所需图片列表

#### Home 页面
- `hero-artwork.jpg` (1600x900px) - 首页 Hero 大图
- `photography-1.jpg` (800x1000px) - 摄影作品1
- `photography-2.jpg` (800x1000px) - 摄影作品2
- `painting-1.jpg` (800x1000px) - 绘画作品1
- `painting-2.jpg` (800x1000px) - 绘画作品2
- `painting-3.jpg` (800x1000px) - 绘画作品3
- `sculpture-1.jpg` (800x1000px) - 雕塑作品1
- `sculpture-2.jpg` (800x1000px) - 雕塑作品2
- `sculpture-3.jpg` (800x1000px) - 雕塑作品3
- `featured-1.jpg` ~ `featured-4.jpg` (600x750px) - 本月精选
- `gallery-interior.jpg` (1200x800px) - 画廊内部照片

#### On View 页面
- `on-view-painting-1.jpg` ~ `on-view-painting-5.jpg` (800x1000px)
- `on-view-photo-1.jpg` ~ `on-view-photo-3.jpg` (800x1000px)
- `on-view-sculpture-1.jpg` ~ `on-view-sculpture-3.jpg` (800x1000px)

#### About 页面
- `about-hero.jpg` (1600x900px) - 画廊空间照片
- `about-building.jpg` (1200x800px) - 画廊建筑外观
- `portrait-1.jpg` ~ `portrait-6.jpg` (600x750px) - 团队肖像

### 替换步骤

1. **准备图片**
   - 将你的图片按照上述命名约定重命名
   - 建议尺寸：宽度 800-1600px（根据用途）
   - 格式：JPG 或 WebP（推荐）

2. **放置图片**
   ```bash
   # 将图片复制到 images 文件夹
   copy your-image.jpg "C:\Users\Admin\Desktop\my web Ⅱ\images\hero-artwork.jpg"
   ```

3. **验证**
   - 在浏览器中打开 `index.html`
   - 检查图片是否正确显示

### 临时占位符

如果暂时没有图片，CSS 已设置灰色背景作为占位符。网站功能完全正常，只是没有实际图片内容。

## 🚀 使用方法

### 本地运行

1. **直接打开文件**
   ```
   双击 index.html 或在浏览器中打开
   file:///C:/Users/Admin/Desktop/my%20web%20Ⅱ/index.html
   ```

2. **使用本地服务器（推荐）**
   ```powershell
   # 使用 Python
   python -m http.server 8000
   
   # 或使用 Node.js (需要全局安装 http-server)
   npx http-server
   ```

### 页面导航

网站使用 Hash-based 路由：
- 首页: `#home` 或直接打开 `index.html`
- 展览页: `#on-view`
- 关于页: `#about`

点击顶部导航栏即可切换页面，无需刷新。

## 📱 响应式设计

### 断点

- **Desktop**: ≥ 1440px（默认设计）
- **Tablet**: 768px - 1439px
- **Mobile**: < 768px

### 网格自适应

- 4列网格 → 2列（平板）→ 1列（手机）
- 3列网格 → 2列（平板）→ 1列（手机）
- 2列网格 → 1列（平板/手机）

## 🎯 功能特性

### 已实现

✅ **页面路由** - Hash-based 单页应用  
✅ **响应式布局** - 支持所有设备尺寸  
✅ **导航高亮** - 当前页面自动高亮  
✅ **滚动动画** - 页面内容淡入效果  
✅ **悬浮效果** - 作品卡片交互  
✅ **Newsletter 订阅** - 表单验证和反馈  

### 可扩展功能

- 🔲 作品详情弹窗（Modal）
- 🔲 图片灯箱（Lightbox）
- 🔲 过滤和搜索功能
- 🔲 后端 API 集成
- 🔲 CMS 内容管理

## 🛠️ 技术栈

- **HTML5** - 语义化结构
- **CSS3** - 现代布局（Grid + Flexbox）
- **Vanilla JavaScript** - 无框架依赖
- **Google Fonts** - Inter 字体

## 📝 代码规范

### HTML
- 使用语义化标签（`<nav>`, `<section>`, `<article>`）
- 所有图片包含 `alt` 属性
- ARIA 标签提升可访问性

### CSS
- BEM 命名约定（部分）
- 移动优先（Mobile-first）
- CSS 变量集中管理
- 注释分组清晰

### JavaScript
- ES6+ 现代语法
- 函数式编程风格
- 详细注释
- 错误处理

## 🎨 自定义主题

### 更换品牌色

只需修改 `styles.css` 中的 `--color-brand-blue`:

```css
:root {
  --color-brand-blue: #FF6B6B;  /* 改为红色 */
}
```

所有使用主色的元素（Logo、按钮、链接等）会自动更新。

### 更换字体

1. 在 `index.html` 中更改 Google Fonts 链接
2. 在 `styles.css` 中修改 `--font-family-primary`

```css
:root {
  --font-family-primary: 'Playfair Display', serif;
}
```

## 📄 许可

© 2025 Collectiv Gallery. All rights reserved.

---

**开发者**: Google Deepmind Antigravity Agent  
**版本**: 1.0.0  
**最后更新**: 2025-11-20
