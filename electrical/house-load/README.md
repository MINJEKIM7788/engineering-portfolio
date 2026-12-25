# House service size: from loads to amperes

A house service must carry the loads that are likely to run together. This page adds up the calculated load of one single dwelling on a 120/240 V service and turns it into a current.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/house-load)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/house-load)** (48 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/house-load/)**

![3D model](preview.png)

Power comes down the mast, through the meter and into the panel. From there, breakers feed the vehicle charger, the air conditioner and the other circuits. The parts are shown side by side on one wall, and the moving dots show the direction of power.

## How the numbers are found

1. **Basic load.** The living area sets the load for lights and general outlets. The brackets mean round up to a whole number.

   $$P_b=5000+1000\left\lceil\frac{A-90}{90}\right\rceil$$

2. **Range load.** A range rarely runs with everything on, so it counts as 6000 W. Only 40% of the part above 12 kW is added.

   $$P_r=6000+0.4\times 1000\,\max(0,\,R-12)$$

3. **Other loads.** The dryer, water heater and similar loads count at a quarter of their total rating.

   $$P_o=0.25\times 1000\,R_{other}$$

4. **Calculated load.** Add all parts, with air conditioning and the charger at full rating. Then compare the sum with the minimum and keep the larger value.

   $$P=\max\left(P_b+P_r+P_{ac}+P_{ev}+P_o,\;P_{min}\right)$$

5. **Service current.** Divide the load by the 240 V between the two hot wires.

   $$I=\frac{P}{240}$$

The method is for a single dwelling in the Canadian code, as used in Ontario. The basic load is 5000 W for the first 90 m² of living area, plus 1000 W for each additional 90 m² or part of it. One electric range counts as 6000 W up to a 12 kW rating, plus 40% of the part above 12 kW. Air conditioning and the vehicle charger count at 100%. Other loads, such as a clothes dryer and a storage water heater, count at 25% of their rating because an electric range is present. The result is not less than 24000 W when the area without the basement is 80 m² or more, and not less than 14400 W when it is smaller. The current is the load divided by 240 V. Electric heating is left out, so the result is too low for a house that uses it. The page covers one single dwelling with one electric range. It gives the minimum current only and does not choose wires or breakers.

Made with AI help (Claude).
