# Nuclear power unit: from fission to the grid

Splitting uranium makes heat, heat makes steam, and steam turns a generator. This page shows how much uranium fuel is used, how much power reaches the grid and how much heat goes to the lake.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/fission-to-grid)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/fission-to-grid)** (58 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/nuclear/fission-to-grid/)**

![3D model](preview.png)

Hot heavy water (red) heats the steam generator and returns to the reactor (blue). Steam (orange) drives the turbine and generator, and the transformer in front sends the power out. The condenser under the turbine turns the used steam into water, which flows back (green).

## How the numbers are found

1. **Fissions per second.** Divide the heat made each second by the heat from one fission. The result is in units of 10 to the power 18.

   $$F=\frac{Q\times 10^{6}}{3.2\times 10^{-11}}\times 10^{-18}$$

2. **Fuel used per day.** Burnup is the heat taken from each kilogram of uranium. Q in MW is also the heat in MW-days made in one day.

   $$U=\frac{Q}{B}$$

3. **Gross electric power.** The generator output is the reactor heat multiplied by the gross efficiency.

   $$P_g=Q\,\frac{\eta}{100}$$

4. **Heat to the lake.** Heat that does not become electricity leaves through the condenser.

   $$Q_c=Q-P_g$$

5. **Net power to the grid.** Pumps and other equipment in the plant use some of the power first.

   $$P_n=P_g-P_s$$

One fission gives about 200 MeV of useful heat, or 3.2e-11 J, so 1 watt needs about 3.1e10 fissions each second. The starting values follow public data for one large CANDU unit in Ontario: 2776 MW of heat, about 934 MW gross and about 878 MW net, or about 31.6 percent net. This reactor type uses natural uranium, heavy water and steam generators. Its average fuel burnup is about 7.2 to 8.3 MW-days of heat per kg of uranium. The unit runs at steady power for the whole day. Heat to the lake is reactor heat minus gross electric power. All heat that does not become electricity is counted as heat to the lake. Small losses to the air, generator losses and heat added by pumps are not shown separately. Real efficiency also changes with reactor power and lake temperature, but here it is set by hand.

Made with AI help (Claude).
