# Lévy Quant

Source of the Lévy Quant homepage, planned for <https://levyquant.ai/>.

Lévy Quant is an open, non-commercial quantitative research platform. This repository holds only the hub page; each system lives at its own address:

| Address                   | What it is                                |
| ------------------------- | ----------------------------------------- |
| `daily.levyquant.ai`      | Daily market-news brief                   |
| `alphalab.levyquant.ai`   | Alpha Lab, a trading system in simulation |
| `volatility.levyquant.ai` | Lévy Volatility Lab                       |
| `rexy.levyquant.ai`       | Founder's page, notes, and project pages  |

## Layout

- `docs/index.html` — the single page, English by default with a Chinese switch.
- `docs/assets/` — styles, language switch, theme switch, icon.
- `SPEC.md` — site specification (Chinese).

There is no build step. To preview locally, serve `docs/` with any static file server, for example `python -m http.server 4020 --directory docs`.

## 中文说明

这是 Lévy Quant 总站主页的源代码。Lévy Quant 是一个开放、非商业的量化研究平台；本仓库只包含门户页面，各个系统在各自的子域名上。页面没有构建步骤，用任意静态文件服务器即可本地预览。

## Licence

Code (HTML, CSS, JavaScript) is under the MIT License, see `LICENSE`. Written content is under CC BY-NC 4.0, see `LICENSE-CONTENT.md`.

For research and education only. Nothing here is investment advice.
