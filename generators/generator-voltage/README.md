# Synchronous generator: turning magnet to three-phase voltage

A magnet turns inside a ring of coils and makes a voltage in each one. This page shows how speed and poles set the frequency, and how turns, flux and winding factor help set the voltage.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/generator-voltage)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/generator-voltage)** (60 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/generators/generator-voltage/)**

![3D model](preview.png)

One quarter of the stator is cut away to show the rotor inside. Copper field coils turn the rotor poles into magnets, and the red, green and blue coils in the slots belong to the three phases. The shaft runs in two bearings and also carries the cooling fans and the exciter, which supplies the field current.

## How the numbers are found

1. **Frequency.** Every pair of poles that passes a coil makes one full cycle.

   $$f=\frac{p\,n}{120}$$

2. **Time of one cycle.** A higher frequency means a shorter cycle.

   $$T=\frac{1000}{f}$$

3. **Phase voltage.** More turns, more flux or a higher frequency gives more voltage. The winding factor is the part of the ideal voltage that the spread-out coils keep.

   $$E=\frac{4.44\,f\,N\,\Phi\,k_w}{1000}$$

4. **Line voltage.** In a star connection, the voltage between two lines is larger than the voltage of one phase.

   $$V_L=\sqrt{3}\,E$$

Frequency is poles times speed in rpm divided by 120. The RMS phase voltage uses the constant 4.44, which holds for a sine wave. The winding is star connected, so the line voltage is the square root of 3 times the phase voltage. One second is 1000 ms and one kilovolt is 1000 V. The reference frequency is 60 Hz, where a 2-pole machine turns at 3600 rpm and a 4-pole machine at 1800 rpm. Steam and nuclear units use 2 or 4 poles, while water turbines use many poles and turn slowly. This is the voltage with no load connected. Voltage drop under load and magnetic saturation are left out. Some input combinations give voltages and frequencies far above those of normal power generators. The model shows separate pole pieces for every pole count, but fast steam units normally use a smooth round rotor.

Made with AI help (Claude).
