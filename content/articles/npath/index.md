+++
title = "LLMs Have an NPath Problem"
description = "I can’t stop being amazed by both how smart and equally stupid LLMs are."
date = 2026-12-10
# Not public yet: four of its five figures are still frames. Remove this line to publish.
draft = true

[extra]
cover = "cover.svg"
styles = ["npath.css"]
scripts = ["bugbits.widget.js"]
+++

<p class="lead">I’m obsessed with the history of astronomy and astrology.</p>

It astounds me how brilliant some of these astrologers were: the calculations they could do, the ideas they had, the observations they made. And yet they all kept circling back to the same flawed conclusions:

<ul>
<li>Yes, the Earth is the center of the universe.</li>
<li>Yes, I can definitely predict the future if I just track Jupiter better than anyone else.</li>
</ul>

This parallels my experience with LLMs. Seemingly anything you ask them, they have the trivia and facts stored in their memory, and they can connect the dots partially.

<dl class="rule">
<dt>NPath</dt><dd>A way to calculate complexity in code, similar to Cyclomatic Complexity. From PHPMD: <i>“The NPath complexity of a method is the number of acyclic execution paths through that method.”</i></dd>
<dt>Why it helps</dt><dd>Roughly, it tells you how many test cases you need to properly test a function, assuming you mocked all calls.</dd>
</dl>

If you <i>weren’t</i> mocking functions, this number grows incredibly large, incredibly fast. We typically have nowhere near enough cases to fully test our functions, even at the unit level. Count the total possible paths, and the average non-trivial application would take more compute than is available in the universe to test this way.

Cyclomatic Complexity and NPath have had a bad reputation as useless metrics, because they’re incredibly easy to game.

You can measure them in a less gameable way, one that captures the true fundamental problem in LLM code. Nobody does, because human engineers <i>typically</i> try to <i>actually</i> solve the problem they are assigned. LLMs, on the other hand, have been trained in excruciating detail to game metrics in ways few humans would ever even think of. The hoops they jump through to <i>not</i> do what was asked of them, and in fact do the complete opposite and spin it as a win, never cease to amaze me.

But you know who else had to jump through hoops like this to connect the dots? It was the literal job description of a medieval court astrologer. They would look up at a random scatter of stars, connect five dots, and confidently declare: “That’s a goat with a fish tail, and it means you shouldn’t deploy on Tuesday.”

And I don’t know about you, but these people were <i>far, far</i> smarter than me.

<p class="pull">Can I invent a game where the only way the LLM can win is if it doesn’t write shitty code?</p>

I’ve been obsessed with that idea for the past year. Well, my friends, I might finally be close, and it might have something to do with an extension of NPath.

<p class="eyebrow">240 BC · Two degrees of error</p>

## Alexandria

You can’t tell a story about complex paths without talking about the insane orbital paths people used to explain how planets (or gods) appeared where they did in the sky, in predictable patterns against the fixed stars.

Alexandria is truly incredible. In 240 BC, a guy named Eratosthenes measured the circumference of the Earth using literally a stick in the ground, a well, and not-too-complicated geometry. He got within ~2% of the actual number. Pretty impressive.

<i>Way</i> more impressive, in my opinion: a full generation earlier, a guy basically no one has heard of to this day, Aristarchus of Samos, used lunar eclipses to calculate the relative sizes of the Earth, the Moon and the Sun, with <i>naked-eye estimates</i>. He realized that the Sun was absolutely gargantuan. His math was perfect. His measurements were bad.

He estimated the angles of the Moon by naked eye, and those were off by 2 degrees. Even so, he observed that the Sun was at least ~19× bigger than the Moon, and that led him to propose the heliocentric model. Correct those 2 degrees of error and you get the right answer: ~400×.

<div class="scroll"><table>
<thead><tr><td></td><th scope="col">Aristarchus (naked eye)</th><th scope="col">Actual</th></tr></thead>
<tbody>
<tr><th scope="row">How much bigger the Sun is than the Moon</th><td class="num">~19×</td><td class="num">~400×</td></tr>
<tr><th scope="row">Sun’s volume vs Earth’s</th><td class="num">over 300×</td><td class="num">~1.3 million×</td></tr>
<tr><th scope="row">Conclusion</th><td class="good">The Sun is the center</td><td class="good">The Sun is the center</td></tr>
</tbody></table></div>

Even with his 7× underestimate, Aristarchus proved the Sun had over 300 times the volume of the Earth. He proposed it must be the center of the universe. Everyone ignored him.

<div class="callout warning" role="note"><b>Spoiler</b>

~200 years later, another guy you’ve also never heard of, Posidonius, got better measurements and got really close to the actual size. Everyone proceeded to ignore him too, and we’ll learn more about why later.

</div>

This is a perfect allegory, to me, for how LLM errors compound.

<ol>
<li>Ask an LLM “what’s the best design to solve this problem?” and it will typically give you a good answer.</li>
<li>Ask it “then why did you do something completely different to solve this problem?” and it will come up with an excuse.</li>
<li>Ask it to look at an existing solution and fix its mistake, and it will give you back garbage.</li>
</ol>

<p class="pull">It’s that pesky little 2 degrees of error. And I think a significant portion of that error is hidden in their NPath.</p>

<p class="eyebrow">150 AD · Gaming the linter</p>

## Insane Circles

Aristotle and Plato had declared that the heavens were divine, and divine things are only allowed to move in perfect, uniform circles (because reasons) around the Earth (duh).

That was the spec. Clean. Simple. Easy to measure. Just look up.

There was just this one obvious problem: the planets kept walking backward. Every so often, Mars would cruise smoothly across the night sky, slow to a stop, back up in reverse for a couple of months, and then turn around and go forward again. Jupiter and Saturn did it too.

To my astrologer friends, this is <b>retrograde</b>. To the astronomers of yore, it was a pain in the ass.

If the Sun is in the center, no problem: Earth is just on a faster inside lane, passing Mars on the highway. If the Earth is in the center… we’ve got quite the astrological pickle.

<dl class="rule">
<dt>The linter</dt><dd>Plato: every function (god) must be a simple, forward-moving circle.</dd>
<dt>The bug</dt><dd>The planets walk backward.</dd>
</dl>

Enter Claudius Ptolemy, another great astrologer (from Alexandria, obviously). He’s the spiritual father of modern LLM coding.

Around 150 AD, Ptolemy figured out how to game the linter. If you accept the fundamental truth that everything moves in circles, you don’t solve your problem by changing what everything is circling around. That would be too simple (and it’s what Aristarchus proposed hundreds of years prior). No, no. This is a problem you explain with two circles, and then three, and four, and even more.

He declared that Jupiter doesn’t actually orbit the Earth (correct). Jupiter, he proclaimed, orbits an invisible ghost in empty space, an epicycle (incorrect), and that invisible ghost orbits the Earth (also incorrect). When the little wheel spins backward faster than the big wheel moves forward, Jupiter appears to go in reverse.

<figure class="fig wide" id="fig-1">
<figcaption><span class="no">Fig. 1</span><b class="claim">A ghost and a second circle reproduce the backward walk exactly, which is why the sky alone could never prove Ptolemy wrong</b></figcaption>
<div class="scroll"><svg class="still" viewBox="0 0 640 270" role="img" aria-label="Left, the planet&#x27;s orbit under the chosen model; right, its position against the fixed stars over time, with backward stretches in red"><circle cx="140" cy="135" r="88" style="fill:none;stroke:var(--rule);stroke-dasharray:3 3"></circle><path d="M188.0 135.0L188.1 135.7L188.4 136.4L188.8 137.1L189.5 137.7L190.3 138.3L191.3 138.8L192.4 139.1L193.7 139.3L195.1 139.4L196.7 139.4L198.4 139.2L200.1 138.8L202.0 138.2L203.9 137.4L205.9 136.4L207.8 135.2L209.8 133.8L211.8 132.2L213.8 130.3L215.7 128.2L217.6 125.9L219.3 123.4L221.0 120.7L222.6 117.8L224.0 114.7L225.2 111.4L226.3 107.9L227.1 104.2L227.8 100.4L228.2 96.5L228.4 92.4L228.4 88.3L228.1 84.0L227.5 79.7L226.7 75.3L225.6 70.9L224.2 66.5L222.5 62.1L220.5 57.8L218.3 53.5L215.7 49.2L212.9 45.1L209.8 41.1L206.4 37.2L202.8 33.5L198.9 30.0L194.8 26.7L190.4 23.5L185.9 20.6L181.1 18.0L176.2 15.6L171.1 13.5L165.8 11.7L160.5 10.2L155.0 9.0L149.5 8.1L143.9 7.5L138.2 7.2L132.6 7.3L126.9 7.7L121.3 8.4L115.7 9.4L110.2 10.8L104.8 12.4L99.6 14.4L94.4 16.6L89.4 19.2L84.6 22.0L80.0 25.0L75.6 28.3L71.4 31.9L67.5 35.6L63.8 39.5L60.3 43.6L57.2 47.9L54.3 52.2L51.7 56.7L49.4 61.3L47.4 66.0L45.7 70.6L44.3 75.4L43.2 80.1L42.3 84.8L41.8 89.4L41.5 94.0L41.6 98.6L41.8 103.0L42.4 107.3L43.1 111.5L44.1 115.5L45.3 119.4L46.7 123.1L48.3 126.6L50.1 129.9L52.0 133.0L54.0 135.8L56.1 138.5L58.3 140.9L60.6 143.1L62.9 145.1L65.3 146.8L67.6 148.3L70.0 149.6L72.3 150.7L74.6 151.6L76.8 152.2L78.9 152.7L80.9 152.9L82.8 153.0L84.6 153.0L86.3 152.8L87.8 152.4L89.1 152.0L90.3 151.4L91.3 150.8L92.1 150.1L92.7 149.4L93.2 148.6L93.4 147.9L93.5 147.1L93.4 146.4L93.1 145.7L92.6 145.1L92.0 144.5L91.2 144.1L90.2 143.8L89.1 143.6L87.9 143.6L86.6 143.7L85.1 144.0L83.6 144.4L82.1 145.1L80.4 145.9L78.8 147.0L77.1 148.2L75.4 149.7L73.8 151.3L72.2 153.2L70.7 155.3L69.2 157.6L67.9 160.1L66.6 162.8L65.5 165.7L64.6 168.8L63.8 172.0L63.3 175.4L62.9 178.9L62.7 182.6L62.8 186.4L63.1 190.2L63.7 194.2L64.5 198.2L65.6 202.2L66.9 206.3L68.5 210.3L70.4 214.4L72.6 218.4L75.1 222.3L77.8 226.2L80.8 229.9L84.1 233.5L87.6 237.0L91.4 240.3L95.4 243.4L99.6 246.3L104.1 249.0L108.7 251.5L113.6 253.7L118.6 255.6L123.7 257.3L129.0 258.6L134.4 259.7L139.8 260.5L145.4 260.9" style="fill:none;stroke:var(--ink-faint);stroke-width:1;stroke-linejoin:round;stroke-linecap:round;opacity:0.8"></path><circle cx="140" cy="135" r="6" style="fill:var(--teal);stroke:none"></circle><text x="140" y="157" text-anchor="middle" style="fill:var(--teal);font-size:10px;font-weight:400">Earth</text><line x1="140" y1="135" x2="156.35256541198478" y2="221.46729789028194" style="stroke:var(--rule);stroke-width:1"></line><circle cx="156.35256541198478" cy="221.46729789028194" r="40" style="fill:none;stroke:var(--plum);stroke-width:1.25;stroke-dasharray:3 3"></circle><circle cx="156.35256541198478" cy="221.46729789028194" r="4" style="fill:var(--surface);stroke:var(--plum);stroke-width:1.5"></circle><text x="164.35256541198478" y="225.46729789028194" text-anchor="start" style="fill:var(--plum);font-size:10px;font-weight:400">ghost</text><line x1="156.35256541198478" y1="221.46729789028194" x2="150.80383908702203" y2="261.0805738993507" style="stroke:var(--plum);stroke-width:1"></line><circle cx="150.80383908702203" cy="261.0805738993507" r="6" style="fill:var(--red);stroke:none"></circle><text x="150.80383908702203" y="251.08057389935072" text-anchor="middle" style="fill:var(--ink);font-size:10px;font-weight:400">Mars</text><line x1="300" y1="236" x2="620" y2="236" style="stroke:var(--rule);stroke-width:1"></line><line x1="300" y1="30" x2="300" y2="236" style="stroke:var(--rule);stroke-width:1"></line><text x="460" y="256" text-anchor="middle" style="fill:var(--ink-faint);font-size:10px;font-weight:400">time →</text><text x="306" y="24" text-anchor="start" style="fill:var(--ink-faint);font-size:10px;font-weight:400">position against the fixed stars ↑</text><path d="M300.0 236.0L300.8 236.2L301.6 236.5L302.4 236.7L303.2 236.9L304.0 237.1L304.8 237.3L305.6 237.5L306.4 237.6L307.2 237.7L308.0 237.8L308.8 237.9L309.6 237.9L310.4 238.0L311.2 238.0L312.0 237.9L312.8 237.9L313.6 237.8L314.4 237.7L315.2 237.6L316.0 237.4L316.8 237.2L317.6 237.0L318.4 236.8L319.2 236.5L320.0 236.2L320.8 236.0L321.6 235.6L322.4 235.3L323.2 235.0L324.0 234.6L324.8 234.2L325.6 233.8L326.4 233.4L327.2 233.0L328.0 232.6L328.8 232.1L329.6 231.7L330.4 231.2L331.2 230.7L332.0 230.2L332.8 229.7L333.6 229.2L334.4 228.7L335.2 228.1L336.0 227.6L336.8 227.1L337.6 226.5L338.4 226.0L339.2 225.4L340.0 224.8L340.8 224.3L341.6 223.7L342.4 223.1L343.2 222.5L344.0 221.9L344.8 221.3L345.6 220.7L346.4 220.1L347.2 219.5L348.0 218.8L348.8 218.2L349.6 217.6L350.4 217.0L351.2 216.3L352.0 215.7L352.8 215.1L353.6 214.4L354.4 213.8L355.2 213.1L356.0 212.5L356.8 211.9L357.6 211.2L358.4 210.5L359.2 209.9L360.0 209.2L360.8 208.6L361.6 207.9L362.4 207.3L363.2 206.6L364.0 205.9L364.8 205.3L365.6 204.6L366.4 203.9L367.2 203.3L368.0 202.6L368.8 201.9L369.6 201.2L370.4 200.6L371.2 199.9L372.0 199.2L372.8 198.6L373.6 197.9L374.4 197.2L375.2 196.5L376.0 195.9L376.8 195.2L377.6 194.5L378.4 193.8L379.2 193.2L380.0 192.5L380.8 191.8L381.6 191.1L382.4 190.5L383.2 189.8L384.0 189.1L384.8 188.5L385.6 187.8L386.4 187.1L387.2 186.4L388.0 185.8L388.8 185.1L389.6 184.4L390.4 183.8L391.2 183.1L392.0 182.4L392.8 181.8L393.6 181.1L394.4 180.5L395.2 179.8L396.0 179.1L396.8 178.5L397.6 177.8L398.4 177.2L399.2 176.5L400.0 175.9L400.8 175.3L401.6 174.6L402.4 174.0L403.2 173.3L404.0 172.7L404.8 172.1L405.6 171.5L406.4 170.8L407.2 170.2L408.0 169.6L408.8 169.0L409.6 168.4L410.4 167.8L411.2 167.2L412.0 166.6L412.8 166.0L413.6 165.4L414.4 164.8L415.2 164.3L416.0 163.7L416.8 163.1L417.6 162.6L418.4 162.0L419.2 161.5L420.0 161.0L420.8 160.5L421.6 159.9L422.4 159.4L423.2 158.9L424.0 158.5L424.8 158.0L425.6 157.5L426.4 157.1L427.2 156.6L428.0 156.2L428.8 155.8L429.6 155.4L430.4 155.0L431.2 154.6L432.0 154.3L432.8 153.9L433.6 153.6L434.4 153.3L435.2 153.1L436.0 152.8L436.8 152.6L437.6 152.3L438.4 152.1L439.2 152.0L440.0 151.8L440.8 151.7L441.6 151.6L442.4 151.6L443.2 151.5L444.0 151.5L444.8 151.5L445.6 151.6L446.4 151.6L447.2 151.7L448.0 151.8L448.8 152.0L449.6 152.1L450.4 152.3L451.2 152.5L452.0 152.7L452.8 152.9L453.6 153.2L454.4 153.4L455.2 153.6L456.0 153.9L456.8 154.1L457.6 154.3L458.4 154.5L459.2 154.7L460.0 154.9L460.8 155.0L461.6 155.2L462.4 155.3L463.2 155.4L464.0 155.4L464.8 155.4L465.6 155.5L466.4 155.4L467.2 155.4L468.0 155.3L468.8 155.2L469.6 155.1L470.4 154.9L471.2 154.8L472.0 154.6L472.8 154.3L473.6 154.1L474.4 153.8L475.2 153.5L476.0 153.2L476.8 152.9L477.6 152.6L478.4 152.2L479.2 151.8L480.0 151.4L480.8 151.0L481.6 150.6L482.4 150.2L483.2 149.7L484.0 149.3L484.8 148.8L485.6 148.3L486.4 147.9L487.2 147.4L488.0 146.8L488.8 146.3L489.6 145.8L490.4 145.3L491.2 144.7L492.0 144.2L492.8 143.6L493.6 143.1L494.4 142.5L495.2 141.9L496.0 141.3L496.8 140.8L497.6 140.2L498.4 139.6L499.2 139.0L500.0 138.4L500.8 137.8L501.6 137.2L502.4 136.5L503.2 135.9L504.0 135.3L504.8 134.7L505.6 134.0L506.4 133.4L507.2 132.8L508.0 132.1L508.8 131.5L509.6 130.8L510.4 130.2L511.2 129.5L512.0 128.9L512.8 128.2L513.6 127.6L514.4 126.9L515.2 126.3L516.0 125.6L516.8 125.0L517.6 124.3L518.4 123.6L519.2 123.0L520.0 122.3L520.8 121.6L521.6 121.0L522.4 120.3L523.2 119.6" style="fill:none;stroke:var(--ink);stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round"></path><path d="M300.0 236.0L300.8 236.2L301.6 236.5L302.4 236.7L303.2 236.9L304.0 237.1L304.8 237.3L305.6 237.5L306.4 237.6L307.2 237.7L308.0 237.8L308.8 237.9L309.6 237.9L310.4 238.0" style="fill:none;stroke:var(--red);stroke-width:3;stroke-linejoin:round;stroke-linecap:round"></path><path d="M444.0 151.5L444.8 151.5L445.6 151.6L446.4 151.6L447.2 151.7L448.0 151.8L448.8 152.0L449.6 152.1L450.4 152.3L451.2 152.5L452.0 152.7L452.8 152.9L453.6 153.2L454.4 153.4L455.2 153.6L456.0 153.9L456.8 154.1L457.6 154.3L458.4 154.5L459.2 154.7L460.0 154.9L460.8 155.0L461.6 155.2L462.4 155.3L463.2 155.4L464.0 155.4L464.8 155.4L465.6 155.5" style="fill:none;stroke:var(--red);stroke-width:3;stroke-linejoin:round;stroke-linecap:round"></path><circle cx="523.200000000001" cy="119.62270140381716" r="4" style="fill:var(--red);stroke:none"></circle></svg></div>
<p class="readout">A ghost circles the Earth; Mars circles the ghost. Right now the wheels add up: Mars moves forward.</p>
<p class="note">The Ptolemy and Sun curves on the right are the same curve. Earth’s own orbit, seen from the Earth, is exactly an epicycle. Still frame. The moving version comes over when the article is moved here.</p>
</figure>

The problem with this is exactly like coding with LLMs: it’s completely wrong. But everyone was convinced (for whatever reason), despite what Aristarchus and Posidonius had proved hundreds of years earlier, that the Sun wasn’t that big, neither was Jupiter, and the Earth was totally the center of the universe.

Then came the other problem we alluded to earlier. This only explained Mars and Jupiter. The same problem kept cropping up in every planet, and every time they found one, they said:

> No, no. Keep ignoring Aristarchus. There’s just another ghost we didn’t know about at another random point in space. Trust us. Just add another circle. It’s simple.

They didn’t fix their architectural design problem, the fundamental issue causing all of their miscalculations. They stuck to their guns and kept adding circles. By the Middle Ages, keeping the sky compiling required 40 to 80 interlocking circles.

<div class="scroll"><table>
<thead><tr><th>Ptolemy’s sky</th><th>An LLM codebase</th></tr></thead>
<tbody>
<tr><td>Plato’s rule: only uniform circles</td><td>The linter: keep every function under 10</td></tr>
<tr><td>The Earth stays at the center</td><td>The first design stays, whatever the evidence</td></tr>
<tr><td>An epicycle around an invisible ghost</td><td>A helper function, or a boolean flag on a struct</td></tr>
<tr><td>“Just add another circle”</td><td>“Just add another flag”</td></tr>
<tr><td>Every wheel is a perfect circle</td><td>Every function scores well</td></tr>
<tr><td>40 to 80 interlocking circles</td><td>A system nobody can change</td></tr>
</tbody></table></div>

And here is the punchline: if you inspected any <i>single</i> wheel in Ptolemy’s machine, it passed the linter with flying colors. Every single component had a complexity of <code>1</code>: it was just a simple, uniform circle.

<p class="pull">This is the exact reason Cyclomatic Complexity doesn’t work.</p>

For 20+ years, Cyclomatic Complexity has been the industry’s favorite way to measure whether code is “too complicated”. You count the decision points (<code>if</code>, <code>while</code>, <code>for</code>, <code>case</code>) in a function and add 1. Keep every function under 10, keep every wheel a nice, small circle, and your codebase is supposedly healthy.

There are two fatal flaws with this, and LLMs exploit both of them ruthlessly:

<ol>
<li>If you simply move complexity into a helper function, Cyclomatic Complexity goes down.</li>
<li>Some <code>if</code>s are more complicated than other <code>if</code>s.</li>
</ol>

#1 is not too difficult to solve with static analysis. I’m having an Aristarchus moment, wondering why no one ever thought to calculate it before.

#2 is a bit more complicated than Cyclomatic Complexity to calculate, but, guess what, that’s what NPath solves (and everyone’s been ignoring that, too).

<p class="eyebrow">The two species of if</p>

## Some Paths Are Worse Than Others

To Cyclomatic Complexity, every <code>if</code> statement is identical. Each one adds <code>+1</code> to your score. In reality, there are two completely different species of <code>if</code> statements:

<dl class="rule">
<dt>Narrowing</dt><dd><code>if</code>s that narrow the universe.</dd>
<dt>Splitting</dt><dd><code>if</code>s that split the universe in half.</dd>
</dl>

Imagine a function that starts with four guard clauses at the top:

<p class="codecap good"><span>Guard clauses</span><span>cyclomatic 5 · NPath 5</span></p>

```go
func launch_rocket(r *Rocket) error {
    if r == nil        { return ErrNoRocket }
    if !r.has_fuel     { return ErrNoFuel }
    if r.crew == 0     { return ErrNoCrew }
    if r.weather_bad   { return ErrBadWeather }
    return r.ignite()
}
```

What is the Cyclomatic Complexity of this function? 5 (1 base path + 4 <code>if</code>s). What is the NPath complexity, the total number of paths through this function? Also 5. Why? Because each <code>if</code> statement exits immediately. None of them split the universe in two.

Now look at a second function with the exact same Cyclomatic Complexity of 5:

<p class="codecap bad"><span>Independent ifs</span><span>cyclomatic 5 · NPath 16</span></p>

```go
func calculate_orbit(p *Planet) {
    if p.is_retrograde {
        p.angle -= 15
    }
    if p.near_jupiter {
        p.speed *= 1.2
    }
    if p.in_equant {
        p.offset += 4
    }
    if p.is_tuesday {
        p.angle += p.offset
    }
}
```

Try getting that to work with only 5 test cases!

Cyclomatic Complexity looks at both functions, sees four <code>if</code> statements, and gives them the exact same score: 5. NPath looks at the second function and gives it a 16 (2⁴). Add just 6 more <code>if</code> statements like that, and Cyclomatic Complexity says your score is 11. NPath says your score is 1,024 (2¹⁰).

<figure class="fig wide" id="fig-2">
<figcaption><span class="no">Fig. 2</span><b class="claim">Each guard clause adds one path; each independent if doubles them. Cyclomatic Complexity counts both as +1.</b></figcaption>
<p class="rowlab"><b>launch_rocket</b> Guard clauses narrow the universe. One dot per path.</p>
<div class="scroll"><svg class="still" viewBox="0 0 600 132" role="img" aria-label="Paths through a function of guard clauses"><rect x="16" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="23" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="30" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="37" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="44" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="51" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="58" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="65" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="72" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><text x="588" y="48" text-anchor="end" style="fill:var(--ink-faint);font-size:10.5px;font-weight:400">NPath</text><text x="588" y="76" text-anchor="end" style="fill:var(--ink);font-size:22px;font-weight:600">9</text><text x="588" y="100" text-anchor="end" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">cyclomatic 9</text></svg></div>
<p class="rowlab"><b>calculate_orbit</b> Independent ifs split it. Red paths are the ones Cyclomatic Complexity doesn’t count.</p>
<div class="scroll"><svg class="still" viewBox="0 0 600 132" role="img" aria-label="Paths through a function of independent ifs"><rect x="16" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="23" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="30" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="37" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="44" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="51" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="58" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="65" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="72" y="8" width="5" height="5" rx="1" style="fill:var(--teal)"></rect><rect x="79" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="86" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="93" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="100" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="107" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="114" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="121" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="128" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="135" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="142" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="149" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="156" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="163" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="170" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="177" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="184" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="191" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="198" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="205" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="212" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="219" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="226" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="233" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="240" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="247" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="254" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="261" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="268" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="275" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="282" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="289" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="296" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="303" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="310" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="317" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="324" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="331" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="338" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="345" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="352" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="359" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="366" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="373" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="380" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="387" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="394" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="401" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="408" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="415" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="422" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="429" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="436" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="443" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="450" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="457" y="8" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="16" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="23" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="30" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="37" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="44" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="51" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="58" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="65" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="72" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="79" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="86" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="93" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="100" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="107" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="114" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="121" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="128" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="135" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="142" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="149" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="156" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="163" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="170" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="177" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="184" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="191" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="198" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="205" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="212" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="219" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="226" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="233" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="240" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="247" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="254" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="261" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="268" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="275" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="282" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="289" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="296" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="303" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="310" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="317" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="324" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="331" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="338" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="345" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="352" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="359" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="366" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="373" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="380" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="387" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="394" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="401" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="408" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="415" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="422" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="429" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="436" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="443" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="450" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="457" y="15" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="16" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="23" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="30" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="37" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="44" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="51" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="58" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="65" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="72" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="79" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="86" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="93" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="100" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="107" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="114" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="121" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="128" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="135" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="142" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="149" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="156" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="163" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="170" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="177" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="184" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="191" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="198" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="205" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="212" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="219" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="226" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="233" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="240" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="247" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="254" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="261" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="268" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="275" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="282" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="289" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="296" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="303" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="310" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="317" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="324" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="331" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="338" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="345" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="352" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="359" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="366" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="373" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="380" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="387" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="394" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="401" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="408" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="415" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="422" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="429" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="436" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="443" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="450" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="457" y="22" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="16" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="23" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="30" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="37" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="44" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="51" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="58" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="65" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="72" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="79" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="86" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="93" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="100" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="107" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="114" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="121" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="128" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="135" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="142" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="149" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="156" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="163" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="170" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="177" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="184" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="191" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="198" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="205" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="212" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="219" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="226" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="233" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="240" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="247" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="254" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="261" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="268" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="275" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="282" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="289" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="296" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="303" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="310" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="317" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="324" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="331" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="338" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="345" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="352" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="359" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="366" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="373" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="380" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="387" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="394" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="401" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="408" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="415" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="422" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="429" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="436" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="443" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="450" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><rect x="457" y="29" width="5" height="5" rx="1" style="fill:var(--red)"></rect><text x="588" y="48" text-anchor="end" style="fill:var(--ink-faint);font-size:10.5px;font-weight:400">NPath</text><text x="588" y="76" text-anchor="end" style="fill:var(--red);font-size:22px;font-weight:600">256</text><text x="588" y="100" text-anchor="end" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">cyclomatic 9</text></svg></div>
<p class="readout">8 ifs. Guard clauses: 9 paths, the same as Cyclomatic Complexity. Independent ifs: 256 paths, and Cyclomatic Complexity still says 9.</p>
<p class="note">Still frame. The moving version comes over when the article is moved here.</p>
</figure>

Why did the paths explode in the second function?

<p class="pull">State. It’s the invisible ghost of programming.</p>

<p class="eyebrow">The large context problem</p>

## What Is Complexity Anyway?

Or a better question is… why hasn’t anyone even attempted to measure it decently yet?

I started studying informal complexity theory (I will call it) about a year ago. I had dreamed of a programming language whose compiler made it impossible to represent every type of bug that shouldn’t even be allowed.

The LLMs were getting pretty good, so I thought, let’s see how good they really are. Can they make a programming language that’s potentially even more difficult than Rust?

<div class="callout caution" role="note"><b>Spoiler</b>

No.

</div>

Once I had explored most of what I wanted to explore, and figured out that most of what I always wanted was possible and could be (in my subjective opinion) reasonably ergonomic and understandable, I got a little bored with the language.

There was a way more interesting problem.

<p class="pull">Why can LLMs solve pretty hard problems of ~1–2k lines of code far better than I can, but devolve into being almost worthless as soon as you get to ~10k lines?</p>

This is the Large Context Problem. It remains largely unsolved.

But I thought there was a little more to it than just that. In everything I asked them to do, I saw three consistent problems:

<ol>
<li>Their predicate ordering made no sense.</li>
<li>They created unnecessary state, used it incorrectly, and tested it poorly.</li>
<li>They copy-pasted code, but slightly differently (and incorrectly).</li>
</ol>

All the literature points to LLMs largely just having a copy/paste problem. “They’re just stochastic parrots,” everyone parrots!

But from my experience, this was a far lesser problem than their endless desire to create state that shouldn’t exist, and then not use it correctly, and riddle your codebase with the hardest bugs to test and find.

It turns out that what I noticed about predicate ordering was just the tip of the iceberg of an ordering problem.

<p class="eyebrow">The equation</p>

## Bug Bits

I’ve been obsessed with the idea that code is just a surface area for bugs. I wanted to measure what the surface area for bugs in a program is.

If you can measure this correctly, it’s a metric that can’t easily be gamed without purely deleting functionality from your app (which LLMs will attempt to do instead of making code simpler).

A fun fact: it is far easier to build a bridge in a terrible location in a city than it is to remove it once it’s built.

It’s like writing code. It is just so damn easy to write terrible code that doesn’t work. But once it’s there, and everyone has coded around the fact that it doesn’t work, your bugs become a feature, and then it’s hard to ever make the code actually work. It’s like playing the least fun game of Jenga ever devised.

Well, LLMs, fortunately, are not humans. So we can ask them to play this un-fun game for us. But first, we need a way to measure the problem and, specifically, where it’s originating.

<div class="formula">Bug Bits = log₂( n! · k² · d² )<small>I take the log₂ of that giant number so it doesn’t overflow your screen.</small></div>

<div class="scroll"><table>
<thead><tr><th>Term</th><th>What it counts</th><th>The LLM sin it measures</th></tr></thead>
<tbody>
<tr><td class="num">n</td><td>Order-dependent steps, making <code>n!</code> the number of possible temporal orderings</td><td>Predicate ordering that makes no sense: the ordering problem</td></tr>
<tr><td class="num">k</td><td>Unique states</td><td>Unnecessary state, used incorrectly and tested poorly</td></tr>
<tr><td class="num">d</td><td>Unmocked NPath, including helper functions</td><td>Copy-pasted, slightly different predicates, and complexity hidden in helpers</td></tr>
</tbody></table></div>

Look closely at those three pieces, because they are nearly the three LLM sins we just discussed. Together, they make the static analysis impossible to game.

<figure class="fig wide" id="fig-3" data-widget="bugbits">
<figcaption><span class="no">Fig. 3</span><b class="claim">The usual tricks lower Cyclomatic Complexity and raise Bug Bits</b></figcaption>
<div class="controls" role="group" aria-label="Try a trick"><span>try a trick:</span><button type="button" data-preset="start" aria-pressed="true">start</button><button type="button" data-preset="helpers" aria-pressed="false">split into 5 helpers</button><button type="button" data-preset="flags" aria-pressed="false">stash 2 flags on a struct</button><button type="button" data-preset="order" aria-pressed="false">add an order-dependent step</button></div>
<div class="sliders">
<label>n · order-dependent steps <b data-out="n"></b><input type="range" data-in="n" min="0" max="12" step="1" value="2"></label>
<label>k · unique states <b data-out="k"></b><input type="range" data-in="k" min="1" max="64" step="1" value="4"></label>
<label>d · unmocked NPath <b data-out="d"></b><input type="range" data-in="d" min="0" max="12" step="1" value="4"></label>
</div>
<div class="bb-bar" role="img" aria-label="Bug Bits split into the n factorial, k squared and d squared terms"><i class="bb-n" data-bar="n"></i><i class="bb-k" data-bar="k"></i><i class="bb-d" data-bar="d"></i></div>
<p class="bb-key"><span><i class="bb-n"></i>n! <b data-out="bits-n"></b></span><span><i class="bb-k"></i>k² <b data-out="bits-k"></b></span><span><i class="bb-d"></i>d² <b data-out="bits-d"></b></span></p>
<p class="totals"><span><b data-out="total"></b> Bug Bits</span><span><b data-out="cc"></b> largest function’s Cyclomatic Complexity</span></p>
<p class="readout" aria-live="polite" data-out="say"></p>
<p class="note">Illustrative numbers, not a measured program. The sliders compute the formula for any values you choose.</p>
</figure>

<p class="eyebrow">Rice’s Theorem</p>

## The Proof Is in the Circles

I spent the last year trying to crack the true holy grail: Rice’s Theorem complexity.

It is unfortunately impossible to know exactly how simple a program can be. In computer science, Rice’s Theorem (and its cousin, Kolmogorov complexity) basically says that for any non-trivial program, you cannot statically prove whether there is a simpler program that does exactly the same thing. Doing so requires solving the Halting Problem.

And for 1,400 years, medieval astrologers had the exact same alibi!

Why couldn’t anyone use math to prove that Ptolemy’s 80 circles were wrong? Because mathematically, a chain of spinning circles is just a Fourier transform. Give a smart mathematician enough interlocking circles of different sizes and speeds (and ghosts), and they can trace literally any orbit in the universe to arbitrary precision, including Homer Simpson’s face.

When an LLM writes a 400-line tangle of helper functions, boolean flags and slightly mutated predicates (<code>if</code>s), Rice’s Theorem is its defense lawyer:

> Hah! the LLM says. Try and prove I don’t need all 12 of these boolean flags! I’ll distract you by psychobabbling some random Perlin noise about how our business logic really is an 80-wheel cosmic Spirograph!

When the full weight of Rice’s Theorem hit me, I felt a wave of defeat. LLMs are always going to suck. We can’t prove that they’re bad. How are they ever going to get better? How are they ever going to write code like good human code, if there’s no way for them to know they are writing bad code?

Except at that exact wave of defeat I realized… wait a minute… you can measure how bad code is…

<p class="pull">You can’t measure how good it could be. But you can measure how bad it is! And they can min/max that!</p>

It’s kind of like running toward the mountains on the horizon: you don’t know exactly how far away they are, but you do know you’re headed in the right direction.

In a similar fashion, we can’t know the lower bound of complexity, the ideal program, but we can find the theoretical upper bound. That’s the program’s bug surface: <code>n! · k² · d²</code>.

Reducing it does not ever mean you’ve reached the simplest possible program. If you take one step toward the mountains, it doesn’t mean you’ve arrived. But it does mean you’ve gotten closer: you’ve reached a simpler version of the program.

Cyclomatic Complexity and naive NPath alone do not. You can increase total Bug Bits while decreasing individual NPaths and Cyclomatic Complexity.

<div class="scroll"><table>
<thead><tr><th>Gaming attempt</th><th>Cyclomatic / naive NPath</th><th>Bug Bits</th></tr></thead>
<tbody>
<tr><td>Hide <code>if</code> statements by chopping a function into 5 helper functions</td><td class="good">Goes down</td><td>Unchanged. <code>d</code> is unmocked NPath: it traces right through your helper functions. Your score doesn’t drop by a single bit.</td></tr>
<tr><td>Delete <code>if</code> statements by stashing boolean flags on a struct</td><td class="good">Goes down</td><td class="bad">Goes up. <code>k²</code> (state) spikes, and because those flags have to be mutated before they’re read, <code>n!</code> (temporal ordering) explodes.</td></tr>
<tr><td>Create code that needs to be executed in a certain order, but may not be</td><td>Unchanged</td><td class="bad">Goes up. You’ve multiplied <code>n!</code>.</td></tr>
</tbody></table></div>

### The 2-degree bug becomes load-bearing

And this brings us back to our spoiler from Alexandria: why everyone ignored Posidonius for over a thousand years, even after he fixed Aristarchus’s 2-degree measurement error and got the distance to the Sun nearly right.

Why would Claudius Ptolemy, a genuinely brilliant mathematician, throw out Posidonius’s accurate measurements and keep Aristarchus’s broken, 2-degree-off number?

Because the proof was in the circles.

When Ptolemy built his master model of the universe, he assumed there was no empty, wasted space in the heavens. He packed every planet’s epicycles tightly together like nested Russian dolls:

<ul>
<li>The outer edge of the Moon’s circles touched the inner edge of Mercury’s circles.</li>
<li>Mercury’s outer edge touched Venus’s inner edge.</li>
<li>And when Ptolemy stacked Venus’s epicycles on top of Mercury’s, and calculated the gap left between the outside of Venus and the inside of Mars, the gap was 1,210 Earth radii.</li>
</ul>

Which, by pure mathematical coincidence, was the exact number Aristarchus had gotten from his broken, 2-degree-off measurement of the Sun!

<figure class="fig wide" id="fig-4">
<figcaption><span class="no">Fig. 4</span><b class="claim">Aristarchus’s Sun fits the gap Ptolemy’s nested shells leave; Posidonius’s Sun smashes through Mars</b></figcaption>
<div class="scroll"><svg class="still" viewBox="0 0 640 200" role="img" aria-label="Ptolemy&#x27;s nested planetary shells from the Earth outward, with the Sun placed in the gap between Venus and Mars"><circle cx="28" cy="100" r="9" style="fill:var(--teal);stroke:none"></circle><text x="28" y="128" text-anchor="middle" style="fill:var(--teal);font-size:10px;font-weight:400">Earth</text><rect x="47" y="40" width="22" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="58" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Moon</text><rect x="71" y="40" width="48" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="95" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Mercury</text><rect x="121" y="40" width="98" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="170" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Venus</text><rect x="331" y="40" width="128" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="395" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Mars</text><rect x="461" y="40" width="98" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="510" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Jupiter</text><rect x="561" y="40" width="62" height="120" rx="4" style="fill:var(--surface-2);fill-opacity:1;stroke:var(--rule);stroke-width:1"></rect><text x="592" y="34" text-anchor="middle" style="fill:var(--ink-soft);font-size:10.5px;font-weight:400">Saturn</text><line x1="222" y1="172" x2="328" y2="172" style="stroke:var(--ink-faint);stroke-width:1"></line><line x1="222" y1="167" x2="222" y2="177" style="stroke:var(--ink-faint);stroke-width:1"></line><line x1="328" y1="167" x2="328" y2="177" style="stroke:var(--ink-faint);stroke-width:1"></line><text x="275" y="190" text-anchor="middle" style="fill:var(--ink-faint);font-size:10px;font-weight:400">gap: 1,210 Earth radii</text><circle cx="275" cy="100" r="40" style="fill:var(--gold);fill-opacity:0.7;stroke:var(--gold);stroke-width:1.5"></circle><text x="275" y="104" text-anchor="middle" style="fill:var(--ink);font-size:11px;font-weight:600">Sun</text></svg></div>
<p class="readout">Aristarchus’s too-small Sun slots exactly into the gap between Venus and Mars. The 2-degree error looks like confirmation.</p>
<p class="note">Schematic, not to scale. Only the 1,210 Earth radii gap is a number from the story. Still frame. The moving version comes over when the article is moved here.</p>
</figure>

Do you see what happened?

<p class="pull">The 2-degree bug had become load-bearing (I had to).</p>

If you took Posidonius’s accurate measurement of the Sun and plugged it into Ptolemy’s codebase, the Sun wouldn’t fit between Venus and Mars anymore. It would smash straight through Mars’s epicycles, break Jupiter’s orbit, and blow up the entire dependency graph.

So, faced with a choice between:

<ul>
<li>refactoring 80 interlocking circles to fix a 2-degree bug, or</li>
<li>throwing out the correct data and keeping the broken 2-degree number forever…</li>
</ul>

Ptolemy closed Posidonius’s PR as <code>WONTFIX</code> and left the bug in production for 14 centuries.

### What happens at 10,000 lines

That is exactly (okay, okay, sort of) what happens to an LLM codebase at 10,000 lines of code.

It’s not that 10,000 lines of text can’t fit inside a 1-million-token context window. It’s that by 10,000 lines of code, the LLM’s early 2-degree mistakes in state (<code>k²</code>) have been wrapped in secret temporal-ordering rituals (<code>n!</code>) and surrounded by dozens of copy-pasted, slightly differing predicates (<code>d²</code>).

The bugs are now load-bearing Jenga blocks holding up the sky. When you ask the LLM to fix a bug at 10,000 lines of code, fixing it breaks thirty downstream epicycles, so the LLM panics, adds another ghost boolean to route around your fix, and multiplies your Bug Bits again.

<p class="eyebrow">Local maxima</p>

## The Devil Is in the Details

As I said before, Bug Bits is only part of the problem. My data points to it possibly being 50.4% specifically, though I suspect it’s lower.

You’ve probably heard about local maxima before. Remember our mountain on the horizon from a second ago?

Imagine you’re trying to hike to the top of Mount Everest, and you find yourself standing on top of a 200-foot hill. Right in front of you is a deep canyon, and on the other side of that canyon is Everest. To get to the actual mountain, what do you have to do first?

<p class="pull">You have to walk downhill.</p>

For a machine learning model, and especially for an LLM coding agent, walking downhill is terrifying.

Ptolemy’s 80-circle Spirograph model was the ultimate local maximum. Why did it take humanity 1,400 years to leave it? Because after fourteen centuries of astrologers fine-tuning those 80 circles, the machine was shockingly good at predicting where Jupiter would be next Tuesday!

If you walked up to a medieval astrologer and said, “Hey, let’s delete 79 of these circles and put the Sun in the middle,” do you know what would have happened to your predictions on day 1?

They’d be worse!

Fun historical fact: when Copernicus finally put the Sun back in the center in 1543, his new model was actually less accurate at predicting planetary positions than Ptolemy’s 80-circle monstrosity. (It was the damn circles: Copernicus thought the planets moved in circles, but they move in ellipses.) To get from Ptolemy to Kepler, astronomy had to walk down into the canyon first, breaking a working 1,400-year-old test suite before the math finally got simpler.

### The canyon inside your repo

Now think about how an LLM writes code inside your repo.

When an LLM is fixing a bug or adding a feature at 10,000 lines of code, it is trapped on a local maximum. To actually reduce Bug Bits, to fix the broken state model (<code>k²</code>) or untangle the temporal ordering (<code>n!</code>), the LLM would have to walk downhill into the canyon:

<ol>
<li>It would have to change a core struct or shared function.</li>
<li>That change would immediately break 15 existing callers and turn 30 unit tests bright red.</li>
<li>It would have to trek across the canyon, fixing all 15 callers, before the code compiled and passed tests again.</li>
</ol>

<figure class="fig wide" id="fig-5">
<figcaption><span class="no">Fig. 5</span><b class="claim">Adding a circle keeps every test green and climbs nowhere; the refactor turns 30 tests red before it reaches lower ground</b></figcaption>
<div class="scroll"><svg class="still" viewBox="0 0 640 230" role="img" aria-label="A landscape with a small hill, a canyon, and Everest beyond it, and the agent&#x27;s position on it"><path d="M0.0 205.4L4.0 205.3L8.0 205.0L12.0 204.7L16.0 204.3L20.0 203.8L24.0 203.2L28.0 202.5L32.0 201.6L36.0 200.5L40.0 199.2L44.0 197.6L48.0 195.8L52.0 193.7L56.0 191.3L60.0 188.6L64.0 185.5L68.0 182.1L72.0 178.4L76.0 174.3L80.0 169.9L84.0 165.3L88.0 160.5L92.0 155.5L96.0 150.4L100.0 145.3L104.0 140.3L108.0 135.5L112.0 131.0L116.0 126.8L120.0 123.1L124.0 119.9L128.0 117.4L132.0 115.5L136.0 114.4L140.0 114.0L144.0 114.4L148.0 115.5L152.0 117.4L156.0 119.9L160.0 123.1L164.0 126.8L168.0 131.0L172.0 135.5L176.0 140.3L180.0 145.3L184.0 150.4L188.0 155.5L192.0 160.5L196.0 165.4L200.0 170.1L204.0 174.5L208.0 178.6L212.0 182.4L216.0 185.9L220.0 189.1L224.0 191.9L228.0 194.5L232.0 196.8L236.0 198.8L240.0 200.6L244.0 202.3L248.0 203.8L252.0 205.1L256.0 206.4L260.0 207.6L264.0 208.8L268.0 209.9L272.0 211.0L276.0 212.1L280.0 213.2L284.0 214.3L288.0 215.4L292.0 216.5L296.0 217.6L300.0 218.7L304.0 219.7L308.0 220.6L312.0 221.5L316.0 222.2L320.0 222.9L324.0 223.4L328.0 223.7L332.0 223.9L336.0 224.0L340.0 223.8L344.0 223.6L348.0 223.1L352.0 222.5L356.0 221.8L360.0 221.0L364.0 220.0L368.0 219.0L372.0 217.9L376.0 216.8L380.0 215.6L384.0 214.4L388.0 213.1L392.0 211.9L396.0 210.6L400.0 209.2L404.0 207.8L408.0 206.4L412.0 204.8L416.0 203.1L420.0 201.3L424.0 199.3L428.0 197.1L432.0 194.6L436.0 191.8L440.0 188.7L444.0 185.2L448.0 181.3L452.0 177.0L456.0 172.2L460.0 166.9L464.0 161.1L468.0 154.8L472.0 148.1L476.0 141.0L480.0 133.4L484.0 125.5L488.0 117.4L492.0 109.1L496.0 100.6L500.0 92.2L504.0 84.0L508.0 75.9L512.0 68.3L516.0 61.1L520.0 54.6L524.0 48.8L528.0 43.9L532.0 39.8L536.0 36.8L540.0 34.9L544.0 34.0L548.0 34.3L552.0 35.7L556.0 38.2L560.0 41.7L564.0 46.2L568.0 51.6L572.0 57.8L576.0 64.6L580.0 72.0L584.0 79.9L588.0 88.1L592.0 96.4L596.0 104.8L600.0 113.2L604.0 121.5L608.0 129.5L612.0 137.2L616.0 144.5L620.0 151.4L624.0 157.9L628.0 163.8L632.0 169.3L636.0 174.3L640.0 178.7L640 230L0 230Z" style="fill:var(--surface-2);stroke:var(--rule);stroke-width:1.25;stroke-linejoin:round;stroke-linecap:round"></path><text x="140" y="100.00046562580351" text-anchor="middle" style="fill:var(--ink-faint);font-size:10px;font-weight:400">your local hill</text><text x="545" y="20.00008613211306" text-anchor="middle" style="fill:var(--ink-faint);font-size:10px;font-weight:400">Everest</text><text x="335" y="213.97412055026476" text-anchor="middle" style="fill:var(--ink-faint);font-size:10px;font-weight:400">the canyon</text><circle cx="116" cy="80.00046562580351" r="3.5" style="fill:none;stroke:var(--plum);stroke-width:1.25"></circle><circle cx="124" cy="80.00046562580351" r="3.5" style="fill:none;stroke:var(--plum);stroke-width:1.25"></circle><circle cx="132" cy="80.00046562580351" r="3.5" style="fill:none;stroke:var(--plum);stroke-width:1.25"></circle><circle cx="140" cy="106.00046562580351" r="7" style="fill:var(--green);stroke:none"></circle><text x="20" y="26" text-anchor="start" style="fill:var(--green);font-size:11px;font-weight:600">tests failing  0</text><text x="20" y="44" text-anchor="start" style="fill:var(--ink);font-size:11px;font-weight:400">Bug Bits  49</text><text x="20" y="62" text-anchor="start" style="fill:var(--ink-soft);font-size:11px;font-weight:400">circles added  3</text></svg></div>
<p class="readout">Another. The hill gets no taller, the machine gets heavier.</p>
<p class="note">Schematic. The 15 callers and 30 tests come from the story; the Bug Bits values are illustrative. Still frame. The moving version comes over when the article is moved here.</p>
</figure>

LLMs hate walking into the canyon. Every instinct baked into them by RLHF and test-driven agent loops screams:

<p class="pull">Add another circle! Add another circle!</p>

### Why LLMs copy-paste

And that is the real reason behind sin #3 from earlier: why LLMs copy-paste code with slight, broken variations.

When an LLM sees a shared function or a set of guard predicates that is almost what it needs, say, 2 degrees off, it refuses to refactor the existing function, because touching it might break the other 12 places that call it (even if they’re using broken code that needs fixing).

So instead of walking down into the canyon to fix the shared logic, the LLM stays safely on its local hill:

<ol>
<li>It leaves the old broken path untouched, so existing tests stay green.</li>
<li>It copy-pastes the logic into a new branch or a parallel function.</li>
<li>And it bolts a slightly different <code>if</code> predicate onto the front of the new copy, so only its new test case takes the new path!</li>
</ol>

Look at any 10,000-line LLM codebase and you will see this fossil record everywhere. You don’t just have duplicate code. You have geological layers of slightly mutated predicates, where every commit adds a new guard clause just to avoid disturbing the ghosts from five commits ago:

<p class="codecap bad"><span>Fossil record</span><span>one more circle per commit</span></p>

```go
if (is_v2 && !legacy_mode && x != nil) {
    // the new path, for the new test only
}
```

This is relevant to machine learning models in general. They can get trapped in this N-dimensional space, where there’s nowhere to go but <i>away</i> from where they want to go, even if they’re very far from the ideal.
