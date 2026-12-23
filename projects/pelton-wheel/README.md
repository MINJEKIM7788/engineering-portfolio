# Pelton wheel: bucket speed, flow and power

A Pelton wheel turns a fast water jet into shaft power. This page finds the flow and head needed for a chosen power, and the wheel speed that would get the most from that jet.

**[Open the interactive page](https://minjekim7788.github.io/engineering-portfolio/projects/pelton-wheel/)**

![Preview](preview.png)

*Renewable energy, 4RG3 Renewable Generation*

## Why it matters

Pelton turbines suit hydropower sites with a large height drop and a modest flow. Matching wheel speed to jet speed helps avoid wasting the energy of the water.

## Calculation

1. **Find the bucket speed**

   $$u=\frac{\pi D N}{60}$$

2. **Find the jet speed**

   $$v_1=\text{ratio}\times u$$

3. **Find the flow for the chosen power**

   $$Q=\frac{P}{\eta_m\,\rho\,u\,(v_1-u)(1-\cos\theta)}$$

4. **Find the head that makes this jet**

   $$H=\frac{(v_1/C_v)^2}{2g}$$

5. **Find the best wheel speed**

   $$N_{opt}=\frac{60\,(v_1/2)}{\pi D}$$

6. **Find the power at that speed**

   $$P_{opt}=\eta_m\,\rho Q\left(\frac{v_1}{2}\right)^2(1-\cos\theta)$$

## Key points

- With the same jet and flow, the wheel gives the most power when the buckets move at half the jet speed.
- When the speed ratio is already 2, the power at best speed equals the chosen shaft power.
- The jet speed depends on the head, so a site's height drop largely sets the best wheel speed for a given diameter.

## Limits

The model assumes no friction on the buckets, one fixed mechanical efficiency of 0.95 at every speed, and that all the water hits the buckets. It ignores windage changes and does not size the jet or buckets. It does not check that the head, diameter or speed is practical. Real wheels usually run with the bucket speed a little under half the jet speed.

Built with AI help (Claude). The JavaScript and Python versions were written separately and compared at three sets of inputs.
