# Skyline Relay — ClawHunt #15327

## 交付概览

Skyline Relay 是一个浏览器原生 Canvas 2D 平台跳跃游戏。项目无需第三方库、外部图片、字体、音频或网络请求，打开 `index.html` 即可运行。

本项目覆盖订单要求的可玩版本、可复现运行环境、验收测试和试玩评分表。所有画面元素均由 Canvas 基元和程序代码生成。

## 运行

直接打开 `index.html`。如果浏览器限制本地脚本，可在项目目录运行：

```bash
python -m http.server 8000
```

然后访问 `http://127.0.0.1:8000/`。

操作方式：

- A/D 或左右方向键移动
- W、上方向键或空格跳跃
- R 重置关卡

## 自动验收

打开 `tests/smoke.html`，应显示 5 项 PASS 和 `SMOKE TEST PASSED`。

试玩步骤和评分标准见 [playtest.md](playtest.md)。

## 交付文件

- `index.html`：运行入口和画布界面
- `game.js`：关卡数据、物理、碰撞、摄像机、信标、检查点和终点逻辑
- `tests/smoke.html`：浏览器内可执行冒烟测试
- `playtest.md`：操作说明、目标和评分 rubric
- `original-requirement.md`：订单需求与验收映射
- `reference-product.md`：参考成品行为说明

## 验收对应关系

1. 多段高空平台、尖刺、检查点和终点组成完整平台跳跃题。
2. 可运行工程使用固定 960×540 逻辑画布，并适配常见浏览器窗口缩放。
3. 信标计数、得分、失误次数和完成提示提供可观察验收反馈。
4. 冒烟测试覆盖初始状态、移动、跳跃、平台数量和信标数量。
5. 代码和图形为本项目原创，来源说明见 `original-requirement.md`。

## 来源与授权

代码为本项目原创。图形由 Canvas 基元程序化生成，没有第三方素材。项目不读取个人数据，不发送网络请求，不含有效凭证。