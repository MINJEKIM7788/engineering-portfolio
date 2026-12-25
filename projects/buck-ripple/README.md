# Buck converter: ripple in the inductor current

A buck converter lowers a DC voltage by switching it on and off very quickly. This page shows how the inductor smooths the current, and how much ripple is left.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/buck-ripple)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/buck-ripple)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/buck-ripple/)**

![3D model](preview.png)

Two transistors on the heat sink switch the input voltage, and the copper-wound ring is the inductor. The lamp in front of each transistor lights while that transistor is on, slowed down so the eye can follow it.

## How the numbers are found

1. **Output voltage.** The output is the average of the switched input voltage.

   $$V_{out}=D\,V_{in}$$

2. **Ripple current.** The current falls during the off time, at a rate set by the output voltage and the inductance.

   $$\Delta I_L=\frac{V_{out}(1-D)}{L\,f_s}$$

3. **Peak current.** Half of the ripple sits above the load current. The inductor must carry this peak without saturating.

   $$I_{peak}=I_{out}+\frac{\Delta I_L}{2}$$

4. **Valley current.** The other half sits below the load current.

   $$I_{valley}=I_{out}-\frac{\Delta I_L}{2}$$

5. **Ripple ratio.** This compares the ripple with the load current. Many designs aim for about 20 to 40%.

   $$r=\frac{\Delta I_L}{I_{out}}\times 100$$

The switches, inductor and capacitors are ideal, and the converter is in steady state. The output voltage is treated as constant during one period. The duty cycle is entered in percent and used as a fraction in the formulas. The lower switch is a transistor, so the inductor current may go below zero at light load. Voltage drops in the switches and the winding are left out, as are dead time and switching losses. A real inductor also loses inductance as its current rises, so the real ripple can be larger. A negative valley means current flows backwards for part of each period.

Made with AI help (Claude).
