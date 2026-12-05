# 亚伯拉罕·林肯主题网站 | Abraham Lincoln Website

**在线访问：https://reindeerch.github.io/lincoln-website/**

中文为主、英文原文对照的林肯主题静态网站：生平、主要事件、演讲、党派、民主贡献、解放黑奴、后世影响、林肯为什么成为林肯，共八大专章。

A static website about Abraham Lincoln (1809–1865), 16th President of the United States, in Chinese with English originals of his famous speeches. No build step; works by opening `index.html` or on GitHub Pages.

## 本地查看 | View locally

直接用浏览器打开 `index.html` 即可；或在项目目录运行：

```bash
python3 -m http.server 8000
# 然后打开 http://localhost:8000/
```

## 部署到 GitHub Pages | Deploy to GitHub Pages

1. 将本目录推送到 GitHub 仓库（例如 `lincoln-website`）。
2. 在仓库 Settings → Pages → Build and deployment → Source 选择 **Deploy from a branch**，Branch 选择 `main`，文件夹选择 `/ (root)`。
3. 保存后访问 `https://<用户名>.github.io/lincoln-website/`。

本项目不推送任何操作均由使用者自行完成；仓库中无构建步骤、无外部依赖（图片均在本地 `assets/`）。

## 目录结构 | Structure

```
lincoln-website/
├── index.html            首页：英雄区、关键事实、时间线预览
├── biography.html        1. 生平
├── timeline.html         2. 主要事件（大事年表，可搜索、可按时期过滤）
├── speeches.html         3. 他的演讲（葛底斯堡演说全文等，中英对照）
├── party.html            4. 他的党派（辉格党 → 共和党）
├── democracy.html        5. 他对民主的贡献
├── emancipation.html     6. 他对解放黑奴的贡献
├── legacy.html           7. 对后世的影响
├── influences.html       8. 影响他的人 / 林肯为什么成为林肯
├── sources.html          资料来源与图片版权说明
├── style.css             全站样式（深蓝 + 金色，响应式）
├── script.js             时间线搜索/过滤、演说中英文切换
├── data/timeline.json    年表数据（40余个事件，机器可读）
└── assets/               8 张本地图片（公有领域 / CC0 / 无版权限制）
    ├── lincoln-portrait-1863.jpg      加德纳 1863 年肖像
    ├── birthplace-cabin.jpg           出生地小屋
    ├── lincoln-home-springfield.jpg   斯普林菲尔德故居
    ├── gettysburg-address.jpg         葛底斯堡演说手稿
    ├── emancipation-proclamation.jpg  《解放奴隶宣言》手稿
    ├── mary-todd-lincoln.jpg          玛丽·托德·林肯
    ├── fords-theatre.jpg              福特剧院内部
    └── lincoln-memorial-1920.jpg      1920 年林肯纪念堂坐像安装
```

## 内容与来源 | Content & sources

- 事实核对来源：Wikipedia、Britannica、美国国会图书馆（Library of Congress）、国家公园管理局（NPS）、国家档案馆（NARA）、耶鲁 Avalon Project、美国专利商标局（USPTO）、史密森尼学会等，完整列表见 `sources.html`。
- 演说英文原文属公有领域；中文译文为本站翻译，仅供学习。
- 图片均通过 Wikimedia Commons API 核验版权状态后下载到本地；未核实版权的图片一律未使用。详见 `sources.html` 的图片来源表与“未能完全核实”说明。

## 注意事项 | Notes

- 葛底斯堡演说词数因抄本而异（布利斯抄本约 272 词，早期抄本约 271 词），本站采用布利斯抄本全文并注明差异。
- 埃迪·林肯出生年份个别网站误写为 1848 年，经核对正确为 1846 年 3 月 10 日。
- 林肯是否患有临床抑郁症、与安·拉特利奇的关系等，史学界尚无定论，本站只陈述有文献依据的事实，不作定论。
