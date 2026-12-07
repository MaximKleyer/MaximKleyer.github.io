# maximkleyer.github.io

Source for my portfolio site: https://maximkleyer.github.io

Static HTML and CSS, no build step, served by GitHub Pages from `main`.

| Path | What it is |
|---|---|
| `index.html` | Homepage |
| `cfb-projection-model.html` | College Football Projection System case study |
| `heartrate.html` | RGB Heart Rate Monitor live demo |
| `assets/` | Stylesheet and social preview image |
| `other/` | Side projects (see below) |

## Side projects

`other/` holds three React + Vite apps. Each one's source is in `other/src/<app>/` and its committed build is in `other/<app>/`, which is what the site serves.

- [Valorant GM Simulator](https://maximkleyer.github.io/other/gm-sim/)
- [Pocket Summoner](https://maximkleyer.github.io/other/pocket-summoner/)
- [Champions Speed Calc](https://maximkleyer.github.io/other/champions-speed-calc/)

To rebuild after changing an app: `cd other && npm run build`, then commit the output.
