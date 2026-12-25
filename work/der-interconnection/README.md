# Voltage rise from a solar and battery system

When a site sends solar and battery power back to the grid, the voltage at the site goes up. This page shows how much it rises, and the minimum current rating the inverter breaker needs.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/der-interconnection)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/der-interconnection)** (45 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/work/der-interconnection/)**

![3D model](preview.png)

Solar panels and a battery feed one inverter. Its power passes through a safety switch, a breaker panel and a meter, then travels along the service cable to the pole transformer.

## How the numbers are found

1. **Net power.** Add the solar and battery power, then take away what the site uses. A negative result means the site draws power from the grid.

   $$P_{net}=P_{pv}+P_{b}-P_{L}$$

2. **Voltage rise.** Power sent through the cable resistance lifts the voltage. Reactive power absorbed by the inverter lowers it a little.

   $$\Delta V=\frac{P_{net}R-QX}{V_s},\quad R=2rL,\; X=2xL,\; Q=|P_{pv}+P_b|\tan(\cos^{-1}pf)$$

3. **Site voltage.** Add the rise to the transformer voltage and compare it with the 252 V limit.

   $$V=V_s+\Delta V$$

4. **Rise in percent.** A percentage makes it easy to compare the rise with a voltage limit.

   $$\Delta V_{\%}=\frac{\Delta V}{V_s}\times 100$$

5. **Minimum breaker current.** Multiply the inverter current by 1.25 to leave a 25% margin. This is the exact value, with no rounding to a standard breaker size.

   $$I_b=1.25\,\frac{|P_{pv}+P_b|}{V_s\,pf}$$

The supply is single-phase and the transformer holds 240 V. Each cable conductor has a resistance of 0.64 Ω/km and a reactance of 0.08 Ω/km, and current flows out and back through two conductors. The load has a power factor of 1. The breaker factor is 1.25, and the breaker current is the exact result, not rounded to a standard size. The upper voltage limit is 252 V, which is 5% above 240 V. In the formulas, power is in watts and length is in kilometres. The voltage formula is an approximation that reads slightly high when the rise is large. It leaves out the transformer impedance, voltage changes in the wider grid and the effect of heat on the cable. A real breaker is sized from the inverter's rated current and also needs a fault current check.

Made with AI help (Claude).
