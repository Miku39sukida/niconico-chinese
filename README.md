# niconico中文化

将niconico网站界面翻译为中文的油猴脚本。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展
2. 将 `niconico翻译脚本（篡改猴）.js` 的内容添加到 Tampermonkey

## 功能

- 翻译niconico网站界面为中文
- 支持动态加载内容的翻译
- 支持CSS伪元素内容翻译
- 支持正则表达式匹配（如带数字的标签、季度动画等）

## 已知限制

- **无法跨域翻译**：如X（原Twitter）等外部网站嵌入的内容无法翻译
- **SVG无法翻译**：SVG图标内的文本无法被翻译

## 参与汉化

欢迎大家一起完善翻译！

### 如何贡献

1. Fork（复刻）本仓库
2. 修改 `niconico翻译脚本（篡改猴）.js` 中的 `translations` 数组
3. 运行 `sort_translations.py` 对词条进行排序
4. 提交 Pull Request（提交更改）

### 词条格式

```javascript
["日文原文", "中文翻译", ignoreWhitespace, partialMatch, matchPre]
```

| 参数 | 说明 |
|------|------|
| `ignoreWhitespace` | `true` = 忽略空白/控制字符匹配（用于带 `<br>` 的词条） |
| `partialMatch` | `true` = 部分匹配（文本包含词条即可） |
| `matchPre` | `true` = 允许在 `<pre>` 标签中匹配 |

### 示例

```javascript
// 精确匹配
["動画", "视频", false, false, false]

// 忽略空白匹配（用于带换行的文本）
["フォロー中の新着動画", "关注中的新视频", true, false, false]

// 部分匹配（文本包含词条即可）
["連携していません", "未绑定", false, true, false]

// 允许在 pre 标签中匹配
["居住地・国からは視聴できません。", "无法从您所在的国家/地区观看。", false, false, true]
```

### 正则表达式翻译

对于带动态数字的文本，可以在 `regexTranslations` 数组中添加正则表达式：

```javascript
[/^(\d{4}[春夏秋冬])アニメ$/, "$1季动画"],  // 2024春アニメ → 2024春季动画
[/^(音楽・サウンド)\s*\([0-9,]+\)$/, "$1"],  // 音楽・サウンド (360,375) → 音乐・音效 (360,375)
```

## 相关推荐

- [GitHub 中文化插件](https://github.com/maboloshi/github-chinese) - GitHub 界面汉化

## 作者

[ボーカロイド大好き](https://space.bilibili.com/592777997)
