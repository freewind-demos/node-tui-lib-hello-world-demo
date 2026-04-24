# node-tui-lib-hello-world-demo

## 简介

TUI-Lib 是一个纯 Node.js 编写的终端界面库，用面向对象的方式构建 TUI。

## 快速开始

### 环境要求

- Node.js >= 14

### 运行

```bash
pnpm install
pnpm start
```

## 概念讲解

### 创建屏幕

```javascript
import { Screen } from "tui-lib"

const screen = new Screen({
  fps: 60,
})
```

### 创建组件

```javascript
const text = new Text({
  screen,
  text: "Hello",
  x: "center",
  y: 5,
  style: { bold: true, color: "cyan" },
})
```

### 边框

```javascript
import { Border } from "tui-lib"

const box = new Box({
  screen,
  x: 0,
  y: 0,
  width: 20,
  height: 5,
  border: Border.line(),
})
```

### 键盘事件

```javascript
screen.onKey("ArrowUp", () => {
  // 处理
})

screen.start()  // 开始事件循环
```

## 完整示例

```javascript
import { Screen, Text, Box, Border } from "tui-lib"

const screen = new Screen({ fps: 60 })
let count = 0

const title = new Text({
  screen,
  text: "🎮 TUI-Lib Counter Demo",
  x: "center",
  y: 2,
  style: { bold: true, color: "cyan" },
})

const hint = new Text({
  screen,
  text: "↑↓ to change | Ctrl+C to quit",
  x: "center",
  y: 4,
  style: { dim: true },
})

const counterBox = new Box({
  screen,
  x: "center",
  y: 6,
  width: 20,
  height: 3,
  border: Border.line(),
  style: { border: { color: "cyan" } },
})

const counterText = new Text({
  parent: counterBox,
  text: "0",
  x: "center",
  y: 0,
  style: { bold: true, size: "large" },
})

function updateCounter() {
  counterText.setText(String(count))
}

screen.onKey("ArrowUp", () => { count++; updateCounter(); screen.render() })
screen.onKey("ArrowDown", () => { count--; updateCounter(); screen.render() })
screen.onKey("q", () => process.exit(0))

screen.start()
```

## 完整讲解

TUI-Lib 使用**面向对象**的设计，每个组件都是类实例。

**Screen**: 主控制器，管理渲染循环和事件分发。

**父子关系**: 子组件通过 `parent` 属性指定父组件，父组件移动时子组件一起移动。

**定位**: 支持 `x: "center"` 居中，也支持具体数值。

**启动**: 调用 `screen.start()` 启动事件循环，60fps 自动重绘。

TUI-Lib API 简洁，适合构建中小型 TUI 应用。
