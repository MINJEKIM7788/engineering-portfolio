# A neural network that reads gauges

A small network looks at a camera picture of a round gauge and reads the needle. It runs in the browser, so no picture leaves the device.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/gauge-reader)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/gauge-reader)** (53 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/gauge-reader/)**

![Picture of the page](preview.png)

## Results

| Test | Result |
|---|---|
| 5,000 new drawings | average error 3.3% of the scale |
| The same, only when it is sure (92% of them) | average error 2.3% of the scale |
| 16 real photos it never saw | 9 answered with an average error of 3.5%, 7 times "not sure" |
| A second network, trained with harder drawings | 13 of the 16 photos answered, but with larger errors (average 4.0%, largest 7.8%). It was not used. |

## Files

| File | What it does |
|---|---|
| `gauge.js` | draws gauges with random dials, light, dirt and blur |
| `train.py` | trains the network with numpy only |
| `net.js` | runs the network in the browser |
| `weights.bin` | the 52,082 numbers it learned |
| `check.py` | runs the network in another way and compares the readings |
| `photos/` | 16 free photos, with their credits |

Run the check with `python3 check.py`.

Made with AI help (Claude). Do not use it for safety decisions.
