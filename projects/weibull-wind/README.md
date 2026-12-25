# Wind statistics: from wind speed to yearly power density

Wind speed changes all the time, and the power in the wind grows with the cube of the speed. This page turns two site numbers into the mean speed, the mean power and the yearly energy through one square metre.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/weibull-wind)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/weibull-wind)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/weibull-wind/)**

![3D model](preview.png)

The spinning cups measure wind speed and the vane lines up with the wind, shown by the blue streaks. Cables carry both signals to the logger box, which runs on a small solar panel. The mast is drawn shorter than a real one.

## How the numbers are found

1. **Mean wind speed.** The scale speed and the shape set the average speed. The gamma function gives the average of the distribution.

   $$\bar{v}=c\,\Gamma\left(1+\frac{1}{k}\right)$$

2. **Mean power density.** This averages the cube of every wind speed in the year, so strong winds count much more.

   $$\frac{P}{A}=\frac{1}{2}\rho c^3\,\Gamma\left(1+\frac{3}{k}\right)$$

3. **Yearly energy.** Multiply the mean power by the hours in a year. Dividing by 1000 changes Wh to kWh.

   $$E=\frac{P}{A}\cdot\frac{8760}{1000}$$

4. **Power at the mean speed.** This is the power if the wind always blew at its mean speed. It is too low for a real year.

   $$P_{\bar{v}}=\frac{1}{2}\rho\bar{v}^3$$

5. **Energy pattern factor.** This ratio shows how much the changing wind adds. A smaller k means more spread and a larger factor.

   $$\mathrm{EPF}=\frac{P/A}{P_{\bar{v}}}$$

Wind speeds follow a Weibull distribution over the whole year. Air density is constant and a year has 8760 hours. The area faces the wind at all times. The result is the power in the wind, not the output of a turbine. An ideal open rotor can take at most 59.3% of it, and real turbines take less. A real site may not fit a Weibull curve exactly, and its wind changes with height and from year to year.

Made with AI help (Claude).
