[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Jeytm/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Jeytm/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# Sum up 4 December's world news in one image

Entry for the [make.fun bounty "Sum up 4 December's world news in one image"](https://make.fun/bounty/news-image-20261204) ($100 shared by the 50 highest-ranked entries).

The image sums up the world's news of Friday 4 December 2026 in a single
frame. Its lead story is Edmundo González returning to Venezuela, framed by
the day's other world headlines, with "4 DECEMBER 2026" named on the image.

## How it works

`main.ts` (Node, standard library only) copies the bundled `entry.png` to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png` outside the grader).
The image is a JPEG (kept under the `entry.png` name, which the rules allow),
1024×1024 pixels and 361,039 bytes — inside the 1 MiB / 1024×1024 gate.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
