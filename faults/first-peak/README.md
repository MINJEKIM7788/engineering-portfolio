# The first peak of a fault current

When a short circuit starts, the current can swing far above its steady value for the first few cycles. This page shows how the X/R ratio and the switching moment set that first peak, and how much of the extra is left when a breaker opens.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/first-peak)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/first-peak)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/faults/first-peak/)**

![3D model](preview.png)

Cables from the source terminals feed two copper bars. A solid copper link bolted across the right-hand end is the short circuit. The current goes out in one bar and back in the other, so the bars push apart with a force that grows with the square of the current. The motion is slowed down and the bending is exaggerated.

## How the numbers are found

1. **Peak factor.** The 1 is the AC crest. The second term is the DC part still present after half a cycle, with s as a fraction from 0 to 1.

   $$k=\sqrt{2}\left(1+s\,e^{-\pi/(X/R)}\right)$$

2. **First peak.** Multiply the rms fault current by the peak factor.

   $$I_p=k\,I$$

3. **DC part left.** The offset fades with time constant T until the contacts open at time t, in seconds.

   $$DC=100\,s\,e^{-t/T},\quad T=\frac{X/R}{2\pi\cdot 60}$$

4. **Total rms at opening.** The AC part and the remaining DC part are combined as squares, not added directly.

   $$I_{tot}=I\sqrt{1+2\left(\frac{DC}{100}\right)^2}$$

The frequency is 60 Hz, so one cycle lasts 1/60 s. The AC part keeps a constant rms value I. The largest DC offset starts at sqrt(2) times I and dies away with T = (X/R)/(2 pi 60) seconds. The first peak is taken half a cycle after the start. The switching moment scales the offset by a share s, where 100 percent is the worst moment, near zero voltage in an inductive circuit. The DC part left is given as a percentage of sqrt(2) times I. The well-known breaker factor 2.6 comes from X/R = 17 with full offset, which gives 2.59. The force between two busbars grows with the square of the current. The chart assumes that the arc goes out at the first current zero after the contacts part. The peak formula is an approximation, because the true peak can come slightly before half a cycle. The AC part does not fade here, although it can near generators. A real breaker may need a later current zero to clear the fault. The page does not calculate the force in newtons or check a breaker against a rating.

Made with AI help (Claude).
