# AI glasses outdoors: can you read the text?

A see-through display adds light on top of the real scene. This page shows how background light, lens darkness and display brightness decide whether the text can be read.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/outdoor-contrast)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/outdoor-contrast)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/outdoor-contrast/)**

![3D model](preview.png)

The glasses face a small outdoor scene with a sun and an electrical panel. The green text floats in the view. It fades when the background is too bright and gets stronger when the display wins.

## How the numbers are found

1. **Background light at the eye.** The lens lets only part of the background light through.

   $$L_{eye}=L_b\cdot\frac{T}{100}$$

2. **Contrast ratio.** Compare a lit pixel, which has both kinds of light, with a clear pixel, which has only the background.

   $$CR=\frac{L_{eye}+L_d}{L_{eye}}$$

3. **Luminance needed.** Turn the formula around to find the display light that gives 4.5 to 1.

   $$L_{need}=(4.5-1)\,L_{eye}$$

4. **Display power.** Power depends on how much of the picture is lit and how bright it is.

   $$P=1000\,P_{white}\cdot\frac{A}{100}\cdot\frac{L_d}{6000}$$

The display can only add light, so a black pixel is simply clear. The target contrast ratio is 4.5 to 1, the usual minimum for normal text in the web accessibility guidelines (WCAG). The largest luminance of this example display is 6000 cd/m², and power rises in proportion to luminance and lit area. Typical background values are 700 cd/m² for an overcast outdoor scene, 2000 for an average cloudy sky, 5000 for a scene in full sunlight and 8000 for an average clear sky. Display luminance is the value at the eye, so lens transmission is not applied to it. 1 W is 1000 mW. The background is treated as one even brightness. Reflections on the lens, text size, colour and how the eye adapts are left out. The power covers the display only, not the processor or radio.

Made with AI help (Claude).
