# Can camera glasses read a nameplate?

A camera in a pair of glasses looks at the metal nameplate on a motor. This page shows how many pixels each letter gets, and how far a head turn smears the letters.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/camera-range)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/camera-range)** (36 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/camera-range/)**

![3D model](preview.png)

The blue frame shows how wide the camera sees. The orange lines mark the small part of that view filled by the nameplate. The gap between the glasses and the motor is not to scale.

## How the numbers are found

1. **Pixels per degree.** Image width and field of view give the focal length f in pixels. One degree near the image centre then covers this many pixels.

   $$f=\frac{W/2}{\tan(\mathrm{FOV}/2)},\quad p=f\,\frac{\pi}{180}$$

2. **Letter height in pixels.** Divide the letter height by the distance, both in the same unit, and multiply by the focal length.

   $$h_{px}=\frac{h}{d}\,f$$

3. **Blur in pixels.** The head turns through a small angle while the shutter is open. Pixels per degree turn that angle into a smear length.

   $$b=\omega\,t_{exp}\,p,\quad t_{exp}=\frac{1}{120}\,\mathrm{s}$$

4. **Largest reading distance.** This is the distance where the letter is exactly 16 pixels high.

   $$d_{max}=\frac{h\,f}{16}$$

The exposure time is fixed at 1/120 s. The guide of a widely used text-recognition library says each character should be at least 16 x 16 pixels, and that more than 24 x 24 pixels does not help. Only the letter height is checked here. The field of view is measured across the image width. The plate faces the camera, sits near the image centre, and the lens has no distortion. The focal length in pixels is f = (image width / 2) / tan(field of view / 2). Focus, light level, image noise, reflections on the metal, lens distortion and image compression are left out. A plate seen at an angle has narrower letters. The reading distance uses letter size only and does not include blur.

Made with AI help (Claude).
