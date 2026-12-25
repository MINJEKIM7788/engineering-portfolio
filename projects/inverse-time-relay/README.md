# Overcurrent relay: more current, faster trip

An overcurrent relay watches the current in a power line and opens a breaker when the current is too high. This page shows how fault current, current transformer, pickup and time dial set the time before it trips.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/inverse-time-relay)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/inverse-time-relay)** (53 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/inverse-time-relay/)**

![3D model](preview.png)

The bus bar on the left carries the line current through the current transformer, which makes a small copy of it. That copy feeds a coil on a steel core. The disc edge sits in the gap of this core, and the disc turns until two contacts touch. The front cover of the relay is left off so the parts are visible.

## How the numbers are found

1. **CT ratio.** The ratio tells how much smaller the relay current is than the line current.

   $$CTR=\frac{I_{CT}}{5}$$

2. **Relay current.** Divide the fault current by the CT ratio.

   $$I_r=\frac{I_f}{CTR}$$

3. **Multiple of pickup.** Compare the relay current with the current at which the relay starts to act.

   $$M=\frac{I_r}{I_s}$$

4. **Operating time.** The curve gives a time for this multiple, and the time dial scales it.

   $$t=k\left[\frac{\beta}{M^{\alpha}-1}+L\right]$$

The relay follows the IEEE very inverse curve, with α = 2, β = 19.61 s and L = 0.491 s. The CT secondary is rated 5 A and the CT is ideal. The fault current stays constant until the relay trips. CT saturation, disc overtravel and the breaker's own opening time are left out. The formula only works above pickup, because below pickup the relay does not trip. A real setting must also be coordinated with the other relays and fuses on the line.

Made with AI help (Claude).
