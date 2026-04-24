import { Screen, Text, Box, Border } from "tui-lib"

const screen = new Screen({
  fps: 60,
})

let count = 0

// 标题
const title = new Text({
  screen,
  text: "🎮 TUI-Lib Counter Demo",
  x: "center",
  y: 2,
  style: { bold: true, color: "cyan" },
})

// 说明
const hint = new Text({
  screen,
  text: "↑↓ to change | Ctrl+C to quit",
  x: "center",
  y: 4,
  style: { dim: true },
})

// 计数器显示
const counterBox = new Box({
  screen,
  x: "center",
  y: 6,
  width: 20,
  height: 3,
  border: Border.line(),
  style: {
    border: { color: "cyan" },
  },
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

updateCounter()
screen.render()

// 键盘
screen.onKey("ArrowUp", () => {
  count++
  updateCounter()
  screen.render()
})

screen.onKey("ArrowDown", () => {
  count--
  updateCounter()
  screen.render()
})

screen.onKey("q", () => {
  process.exit(0)
})

screen.start()
