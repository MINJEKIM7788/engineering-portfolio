# Planetary gearbox of a wind turbine

A wind turbine rotor turns slowly but with a very large torque. This page shows how one planetary gear stage raises the speed, lowers the torque and shares the load between several planet gears.

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/planetary-gearbox/)**

![3D model](preview.png)

The rotor shaft turns the planet carrier at the back. The planets roll inside the fixed ring gear and drive the small sun gear in the middle. The housing is cut open, the sun is brass coloured so it is easy to find, and the motion is five times slower than real.

## How the numbers are found

1. **Gear ratio.** The tooth counts of the ring and the sun set the ratio.

   $$i=1+\frac{Z_r}{Z_s}$$

2. **Sun speed.** The sun turns faster than the carrier by the gear ratio.

   $$n_s=i\,n$$

3. **Input torque.** At the same power, a slower rotor needs a larger torque.

   $$T_{in}=\frac{9.549\,P}{n}$$

4. **Output torque.** Without losses, the torque falls by the same ratio that the speed rises.

   $$T_{out}=\frac{T_{in}}{i}$$

5. **Tooth force.** The planets share the sun torque, which acts at the sun radius. The module m is in metres here.

   $$F=\frac{T_{out}}{n_p\,r_s},\quad r_s=\frac{m Z_s}{2}$$

The ring gear is fixed, the carrier is the input and the sun is the output. The gear module is 16 mm, and each planet has (Zr - Zs)/2 teeth. The factor 9.549 converts kW and rpm to kNm. Losses are zero and all planets share the load equally. The marks of ratio 4 and 600 kN only sort the results on this page and are not strength limits. Friction, uneven load sharing, bearings and tooth strength are left out. The calculation does not check whether the planets fit side by side, but the moving picture shows a warning when they overlap. If the planets cannot be spaced evenly, the pictures shift them slightly so that the teeth fit.

Made with AI help (Claude).
