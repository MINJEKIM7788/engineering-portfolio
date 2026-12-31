# Microphone array: how glasses hear one voice in a noisy room

Several small microphones on a glasses frame hear the same sound at slightly different times. This page shows how adding their signals keeps a voice from the front and weakens noise from the side.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/microphone-array)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/microphone-array)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/microphone-array/)**

![3D model](preview.png)

The gold rings on the front bar are the microphones, wired to a small processor in the open side arm. Blue waves come from the front and orange waves come from the side. The distance between the waves is not to scale.

## How the numbers are found

1. **Phase step.** This is how far the wave shifts from one microphone to the next. Put the spacing in metres. The formula gives radians, and the result is shown in degrees.

   $$p=\frac{2\pi f d\sin a}{c}$$

2. **Side noise level.** Add the N shifted waves and compare the result with a sound from the front.

   $$L=20\log_{10}\left|\frac{\sin(Np/2)}{N\sin(p/2)}\right|$$

3. **Noise removed.** Turn the decibels back into a share of the sound pressure.

   $$r=100\left(1-10^{L/20}\right)$$

4. **Random noise gain.** Noise that is different in every microphone partly averages out.

   $$G=10\log_{10}N$$

5. **Highest clean frequency.** At this frequency the spacing d, in metres, is exactly half a wavelength. Above it, the pattern is no longer clean for every direction.

   $$f_{max}=\frac{c}{2d}$$

The speed of sound c is 343 m/s. The microphones stand in a straight line with equal spacing, and their signals are added with equal weight (delay-and-sum). The level is relative to a sound from the front, where it is 1 (0 dB), and -60 dB is the lowest value shown. The percentage compares sound pressure, not power. Random noise is taken as different in every microphone, so it falls by 10 log10(N) dB. The highest clean frequency uses the half-wavelength limit: for every direction the pattern is clean only when the spacing is below half a wavelength, so up to fmax = c/(2d), with d in metres. The factor 2 is always included. The calculation uses one tone from a distant source. Echoes, the shadow of the head and differences between microphones are left out. Some settings give a row longer than a real frame, and the 3D model then squeezes the spacing to fit.

Made with AI help (Claude).
