# Decay heat: cooling a reactor after shutdown

A reactor that is switched off still makes heat. This page shows how much heat is left, how slowly it fades, and how much water it could boil away.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/decay-heat)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/decay-heat)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/nuclear/decay-heat/)**

![3D model](preview.png)

The vessel is cut open to show the fuel and the inserted control rods. Follow the orange pipe from the vessel, through the pump, to the heat exchanger, and the blue pipe back. Green pipes carry the separate cooling water, and clear sections show the water moving. This is a simplified loop and is not to scale.

## How the numbers are found

1. **Share of full power.** Here t is the time after shutdown and T is the time at power, both in seconds.

   $$p=100\times 0.066\left(t^{-0.2}-(t+T)^{-0.2}\right)$$

2. **Decay heat.** Multiply the share by the reactor heat before shutdown.

   $$P_d=\frac{p}{100}\,P_0$$

3. **Water boiled away.** The heat first warms the water to 100 °C and then turns it into steam. The factor 3.6 changes kg/s to tonnes per hour.

   $$m_h=3.6\times\frac{1000\,P_d}{4.19\,(100-T_w)+2257}$$

4. **Kettles.** Divide the heat in kW by 2 kW per kettle, then by 1000 to count in thousands.

   $$n=\frac{1000\,P_d}{2\times 1000}$$

The Way-Wigner formula is used with the constants 0.066 and 0.2, and with both times in seconds. It is an approximation for about 10 seconds to 100 days after shutdown. The reactor ran at constant full power before shutdown. Water heats up to 100 °C at normal air pressure with a specific heat of 4.19 kJ/(kg·K), and boiling it takes 2257 kJ/kg. All the decay heat goes into the water. One kettle uses 2 kW. One day is 86400 seconds and one hour is 3600 seconds. The formula is a simple approximation. It does not replace a detailed calculation for a real fuel load. Right after shutdown the real value is about 6 to 7 percent of full power, but this page starts 36 seconds later. The boiling result shows what would happen if boiling water were the only way to remove the heat. In normal cooling, pumps and heat exchangers carry the heat away, and backup power can keep the pumps running.

Made with AI help (Claude).
