# Bridge rectifier: AC to smooth DC

Four diodes turn an alternating voltage into pulses of one direction, and a capacitor fills the gaps between them. This page shows how the capacitor and the load set the ripple that is left.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/bridge-rectifier)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/bridge-rectifier)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/bridge-rectifier/)**

![3D model](preview.png)

The transformer on the left feeds four diodes. The tall capacitor stores charge at each voltage peak and feeds the load resistor between peaks. The moving dots show the current, slowed down.

## How the numbers are found

1. **Peak voltage.** Change the RMS value to a peak value, then subtract two diode drops of 0.7 V each.

   $$V_p=\sqrt{2}\,V_s-2V_D$$

2. **Ripple voltage.** The capacitor is refilled twice per cycle, so the ripple frequency is 2f. Use C in farads.

   $$V_r=\frac{V_p}{2fRC}$$

3. **Average voltage.** The voltage falls almost in a straight line, so the average is half the ripple below the peak.

   $$V_{dc}=V_p-\frac{V_r}{2}$$

4. **Load current.** Ohm's law gives the average current. The factor 1000 changes amperes to milliamperes.

   $$I_{dc}=\frac{V_{dc}}{R}\times 1000$$

5. **Ripple share.** Compare the peak-to-peak ripple with the average voltage.

   $$r=\frac{V_r}{V_{dc}}\times 100$$

Each silicon diode drops a constant 0.7 V, and two diodes conduct at a time. The capacitor is assumed to discharge at a steady rate for a full half cycle. The load is a plain resistor, and the transformer and capacitor have no internal resistance. The ripple formula works best when the ripple is small. It gives a slightly high value because the real discharge ends before the next peak. Real diode drops change with current, and transformer resistance lowers the voltage under load.

Made with AI help (Claude).
