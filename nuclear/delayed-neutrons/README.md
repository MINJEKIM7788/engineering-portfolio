# Why a reactor can be controlled: delayed neutrons

A small share of the neutrons in a reactor appears seconds late. This page shows how that small share slows the power rise enough for machines and people to act.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/delayed-neutrons)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/delayed-neutrons)** (45 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/nuclear/delayed-neutrons/)**

![3D model](preview.png)

The front of the vessel is cut away to show the brass-coloured fuel rods and one red control rod in its clear guide tube. When the drive lifts the control rod a little, more neutrons stay in play and the power rises. Blue dots are prompt neutrons, and the few orange dots are delayed ones.

## How the numbers are found

1. **Prompt jump.** The power first makes a quick, small jump. Its size depends on how close the reactivity is to beta.

   $$\frac{P_1}{P_0}=\frac{\beta}{\beta-\rho}$$

2. **Period with delayed neutrons.** The period is the time the power needs to grow by a factor e, about 2.72.

   $$T=\frac{\beta-\rho}{\lambda\,\rho}$$

3. **Period without delayed neutrons.** If every neutron were prompt, only the short neutron lifetime would slow the growth.

   $$T_0=\frac{L}{\rho}$$

4. **Power after the chosen time.** Multiply the jump by the slow growth that follows it. The start power counts as 100 percent.

   $$P=100\,\frac{\beta}{\beta-\rho}\,e^{t/T}$$

The fuel is uranium-235 with a delayed neutron share beta of 0.0065. All delayed neutrons are treated as one group with a decay constant lambda of 0.077 per second, which gives an average wait of about 13 s. One mk is a reactivity of 0.001. The formulas hold for a reactivity above zero and below beta. A prompt neutron lifetime of 0.9 ms is usual for heavy water reactors. The reactivity is added in one step and then stays constant. The model uses one group of delayed neutrons, no temperature feedback and no control system. Real reactors have control and shutdown systems that act long before the power gets high, so large values here only show the trend.

Made with AI help (Claude).
