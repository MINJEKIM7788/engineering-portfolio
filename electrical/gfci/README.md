# GFCI: how missing current cuts the power

A ground fault circuit interrupter (GFCI) compares the current going out with the current coming back. This page finds the current through a person, the current missing from the return wire and the longest time the device may take to trip.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/gfci)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/gfci)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/gfci/)**

![3D model](preview.png)

The GFCI is cut open and drawn much larger than real size. Both wires pass through the sensing ring, and the contacts open when some current returns through the person and the floor instead. The model repeats three stages: before the fault, during the fault and after the trip. The results are for the time during the fault.

## How the numbers are found

1. **Current through the body.** The body, shoes and floor are in series, so their resistances add. The factor 1000 changes amperes to milliamperes.

   $$I=\frac{1000\,V}{R_b+R_s}$$

2. **Current in the neutral.** The neutral carries what is left after the body current goes another way. The ring senses this difference.

   $$I_n=I_h-\frac{I}{1000}$$

3. **Compare with the trip level.** A result of 1 or more means the GFCI must trip.

   $$M=\frac{I}{6}$$

4. **Longest trip time.** Put the current in milliamperes into this formula to get seconds. Below 6 mA no trip time applies, so no value is given.

   $$T=\begin{cases}(20/I)^{1.43} & 6\le I\le 260\\ 0.025 & I>260\end{cases}$$

A Class A GFCI must trip at a ground fault current of 6 mA or more and must not trip at 4 mA or less. The longest trip time is (20/I)^1.43 seconds with I in mA, from 6 to 260 mA, and 25 ms above 260 mA. Below 6 mA no trip time applies, so no value is given. The body is one resistance in series with the shoes and floor, and all of the fault current goes through the body. The tool is a resistive load, so the currents subtract directly. A normal 15 A breaker does not trip at these small fault currents. A GFCI does not protect a person who touches both the hot and the neutral wire. Real body and floor resistances change with moisture, contact area and voltage, so the current is only an estimate. The pictures show one direction of flow, but the real current is AC and reverses many times each second. This is a study model and not a safety check for a real installation.

Made with AI help (Claude).
