# Xenon after a reactor shutdown: why a restart may have to wait

After a shutdown, a gas called xenon-135 builds up in the fuel and absorbs the neutrons a reactor needs. This page shows how high the xenon climbs and when a restart is possible.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/xenon)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/xenon)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/nuclear/xenon/)**

![3D model](preview.png)

This is a simplified pressure tube reactor with part of the vessel cut away. The purple dots stand for xenon, which really sits inside the fuel. The adjuster rods absorb neutrons, so pulling them out gives extra reactivity for a restart.

## How the numbers are found

1. **Xenon now.** Find the burn rate b, then the xenon and iodine at shutdown. The last line adds the xenon left from the start and the xenon made from iodine.

   $$\begin{gathered} b=14\,\lambda_X\,p \\ X_0=\frac{30\,b}{b+\lambda_X},\quad I_0=\frac{0.955\cdot 30\,b}{\lambda_I} \\ X(t)=X_0e^{-\lambda_X t}+\frac{I_0\lambda_I}{\lambda_X-\lambda_I}\left(e^{-\lambda_I t}-e^{-\lambda_X t}\right) \end{gathered}$$

2. **Extra xenon.** The running reactor already balanced its start level. Only the xenon above that level is new.

   $$\Delta X=X(t)-X_0$$

3. **Time of the peak.** At the peak, xenon is made as fast as it decays, so the slope of the curve is zero.

   $$t_p=\frac{1}{\lambda_X-\lambda_I}\ln\left[\frac{\lambda_X}{\lambda_I}\left(1-\frac{X_0(\lambda_X-\lambda_I)}{I_0\lambda_I}\right)\right]$$

4. **Highest xenon load.** Put the peak time into the xenon formula.

   $$X_{max}=X(t_p)$$

5. **Restart margin.** Subtract the extra xenon from the reserve R. A positive result means a restart is possible.

   $$M=R-\Delta X$$

One mk is one thousandth of reactivity. The half-life is 6.585 hours for iodine-135 and 9.169 hours for xenon-135, and each decay constant is ln(2) divided by the half-life. The burn rate at full power is 14 times the xenon decay constant, and it scales with power. The xenon scale is 30 mk, and the iodine share is 0.955. In the formulas, p is the power as a fraction, so 100 percent is 1. The reactor ran long enough at steady power for iodine and xenon to settle, and the shutdown is instant. The reserve is the extra reactivity that the adjuster rods can add. The core is treated as one average point, so differences between regions are left out. The model covers only the time with the reactor shut down, not the burning of xenon after a restart. Other reactivity changes, such as temperature, are not included.

Made with AI help (Claude).
