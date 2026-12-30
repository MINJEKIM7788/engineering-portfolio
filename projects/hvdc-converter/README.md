# HVDC converter: turning AC into high-voltage DC

Long power links often use direct current, so the AC from the grid must be converted first. This page shows how two thyristor bridges in series make the DC voltage, and what the firing angle does to it.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/hvdc-converter)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/hvdc-converter)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/hvdc-converter/)**

![3D model](preview.png)

Three thyristor towers hang from the roof beams, and the lit strips show in slow motion which valves carry current. Outside, the blue star transformer feeds the upper bridge and the green delta transformer feeds the lower one.

## How the numbers are found

1. **DC voltage.** Find the voltage of one bridge, subtract the commutation drop, and double it for two bridges.

   $$V_d=2\left(1.35\,V\cos\alpha-\frac{3}{\pi}X_c I_d\right)$$

2. **DC power.** Kilovolts multiplied by kiloamperes give megawatts.

   $$P=V_d I_d$$

3. **Overlap angle.** The current needs time to move from one valve to the next. This angle is the length of that handover.

   $$u=\arccos\left(\cos\alpha-\frac{2X_c I_d}{\sqrt{2}\,V}\right)-\alpha$$

4. **Reactive power.** The power factor is close to the real DC voltage divided by the ideal one. It gives the reactive power.

   $$Q=P\tan\left(\arccos\frac{V_d}{2\times 1.35\,V}\right)$$

Two equal six-pulse bridges in series make one twelve-pulse converter. The voltage factor is 1.35, which is 3√2/π rounded, and V is the line-to-line RMS voltage on the valve side. The commutation drop of one bridge is (3/π) times Xc times Id. The overlap angle follows from cos(α + u) = cos(α) − 2·Xc·Id/(√2·V). The power factor is approximated as the DC voltage of one bridge divided by 1.35·V, and Q = P·tan(acos(power factor)). The DC current is perfectly smooth and losses are zero. The method holds for an overlap below 60 degrees. Above that, extra valves conduct together and the equations change. Valve losses, harmonics, AC filters and changes in the grid voltage are left out.

Made with AI help (Claude).
