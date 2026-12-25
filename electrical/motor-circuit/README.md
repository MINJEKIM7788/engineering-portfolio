# Three-phase motor circuit: running current, starting current and conductor rating

A motor nameplate gives power, voltage, power factor and efficiency. This page turns those numbers into the full-load current, the starting current and the smallest conductor rating.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/motor-circuit)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/motor-circuit)** (48 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/motor-circuit/)**

![3D model](preview.png)

Power enters the cabinet at the top and passes through the fuses, the contactor and the overload relay. Three conductors then run through the grey conduit to the motor, which drives a pump.

## How the numbers are found

1. **Full-load current.** Divide the shaft power by efficiency to get the electrical power. Voltage and power factor then give the current in each line.

   $$I=\frac{1000\,P_m}{\sqrt{3}\,V\,\mathrm{pf}\,(\eta/100)}$$

2. **Starting current.** With no marked value, use 6 times the full-load current.

   $$I_{st}=6\,I$$

3. **Smallest conductor rating.** The conductors must carry at least 125% of the full-load current.

   $$I_{min}=1.25\,I$$

4. **Check the chosen conductor.** Compare its rating with the full-load current. The result must be 125% or more.

   $$r=\frac{I_c}{I}\times 100$$

The circuit feeds one motor in continuous duty from a balanced three-phase supply. In the Canadian code, its conductors must carry at least 125% of the motor full-load current. The starting (locked-rotor) current is not marked on the motor, so it is taken as 6 times the full-load current. The three-phase factor is the square root of 3, and 1 kW is 1000 W. The size of the breaker or fuse comes from a code table that is not included here. The chosen conductor rating must already be the usable value for the installation. Voltage drop is not checked, and the real starting time depends on the motor and its load.

Made with AI help (Claude).
