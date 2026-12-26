// Topic guide and past-exam list, for both subjects.
// share: rough share of the paper, from CSCA Start's analysis of the 2025–26 sittings (cscastart.com/insights). Not official.
// v = YouTube video [id, channel, length, title], checked live on 26 Dec 2026; t = topic, s = where it shows up in the official CSC sample paper (question numbers), how = method, trap = the usual wrong answer.

const PHYS_TOPICS = {
  mech: {share:'About 46% of the paper', items:[
    {v:['3EbUa5ZDybg','Professor Dave Explains','7:37','Frictional Forces: Static and Kinetic'],
     t:'Forces, Hooke\'s law and friction', s:'Sample Q1–Q4',
     how:'Every force has a giver and a receiver. Spring: F = kx. Friction on a body at rest is only as big as it needs to be, up to μN. Three forces can cancel only if the biggest is no more than the sum of the other two.',
     trap:'Using μmg as the friction on a body that is not sliding. In Q3, 10 N pull against a 12 N friction limit means the body stays put and the net force is 0.'},
    {v:['bqf8m7xNvLg','Professor Dave Explains','8:02','Position/Velocity/Acceleration Part 2: Graphical Analysis'],
     t:'Motion graphs and uniform acceleration', s:'Sample Q5, Q6, Q12',
     how:'On an s–t graph the slope is velocity; on a v–t graph the slope is acceleration and the area is displacement. With constant a: v = v₀ + at, s = v₀t + ½at², v² = v₀² + 2as.',
     trap:'Reading an s–t graph as if it were v–t. A line that goes up and then comes back down on s–t means the body turned round.'},
    {v:['GSTW7Mlaoas','EarthPen','5:58','Work-Energy Theorem | Physics Animation'],
     t:'Newton\'s second law and work–energy', s:'Sample Q9, Q13',
     how:'Net force = ma. Work done by the net force equals the change in kinetic energy: W = ΔEₖ. On a smooth surface the pulling force is the net force.',
     trap:'Forgetting that only the component of a force along the motion does work: W = Fs cos θ.'},
    {v:['QIaAleG0Eb4','The Organic Chemistry Tutor','17:18','Speed of a Satellite in Circular Orbit, Orbital Velocity, Period, Centripetal Force, Physics Problem'],
     t:'Circular motion and gravitation', s:'Sample Q7',
     how:'T = 2πr/v, a = v²/r. For orbits, gravity is the centripetal force: GMm/r² = mv²/r, and GM = gR² links it to surface gravity.',
     trap:'Using the surface value of g at orbit height.'},
    {v:['M2xnGcaaAi4','Professor Dave Explains','5:14','Elastic and Inelastic Collisions'],
     t:'Momentum', s:'Not in the sample; common in recalled papers',
     how:'If no outside force acts along a line, total momentum along it is conserved. Kinetic energy is conserved only in elastic collisions.',
     trap:'Applying energy conservation to a collision where the bodies stick together.'}
  ]},
  em: {share:'About 30% of the paper', items:[
    {v:['dEuBykX5_B4','The Organic Chemistry Tutor','10:52','Resistors In Series and Parallel Circuits - Keeping It Simple!'],
     t:'Circuits: series, parallel, I–U graphs', s:'Sample Q10, Q14',
     how:'Series: R = R₁ + R₂. Parallel: 1/R = 1/R₁ + 1/R₂. On an I–U graph the slope is 1/R, so the steeper line has the smaller resistance.',
     trap:'Reading the slope of an I–U graph as R instead of 1/R.'},
    {v:['i1TJV-9ljDs','The Organic Chemistry Tutor','8:04','Electric Power and The Cost of Electricity Using kWh'],
     t:'Electric power and motors', s:'Sample Q15',
     how:'For a motor, power taken in is UI, heat in the coil is I²R, and the rest is mechanical output. U = IR does not apply to a running motor.',
     trap:'Computing the current of a running motor as U/R.'},
    {v:['MdczQCWQJis','Physics with Professor Matt Anderson','4:34','The Parallel Plate Capacitor | Physics with Professor Matt Anderson | M19-07'],
     t:'Electric fields and capacitors', s:'Sample Q11, Q16',
     how:'Work by the field: W = qEd = qU. C = Q/U and C = εS/(4πkd). Disconnected from the battery, Q stays fixed; still connected, U stays fixed.',
     trap:'Keeping U fixed after the capacitor is disconnected.'},
    {v:['7MBawzone30','The Organic Chemistry Tutor','12:21','Magnetic Force on a Moving Charge In a Magnetic Field'],
     t:'Magnetic force', s:'Sample Q17',
     how:'On a moving charge F = qvB (v ⊥ B), on a current F = BIL. A magnetic force is always perpendicular to the velocity, so it does no work.',
     trap:'Saying the magnetic force changes the speed of a charge.'},
    {v:['LDOa7UdfcMQ','The Organic Chemistry Tutor','11:53','Faraday’s Law of Electromagnetic Induction, Magnetic Flux & Induced EMF - Physics & Electromagnetism'],
     t:'Electromagnetic induction', s:'Sample Q18–Q20',
     how:'EMF = ΔΦ/Δt, or BLv for a rod moving on rails. The induced current opposes the change that caused it (Lenz), so a moving rod is slowed down.',
     trap:'Using the flux Φ itself instead of its rate of change. A large but constant flux gives zero EMF.'}
  ]},
  waves: {share:'About 9% of the paper (optics)', items:[
    {v:['ys0mQbJYQjY','The Organic Chemistry Tutor','12:43','Period, Frequency, Amplitude, & Wavelength - Waves'],
     t:'Wave speed', s:'Sample Q8',
     how:'v = fλ. Frequency is set by the source and does not change when a wave enters a new medium; speed and wavelength do.',
     trap:'Changing the frequency at a boundary.'},
    {v:['5bkiQob8ikc','The Organic Chemistry Tutor','14:56','Total Internal Reflection of Light and Critical Angle of Refraction Physics'],
     t:'Refraction and total internal reflection', s:'Recalled papers',
     how:'n = sin i / sin r = c/v. Total internal reflection needs light going from the denser medium, with sin C = 1/n.',
     trap:'Expecting total internal reflection when light goes from air into glass.'}
  ]},
  modern: {share:'About 8% of the paper', items:[
    {v:['MFPKwu5vugg','Professor Dave Explains','3:56','Wave-Particle Duality and the Photoelectric Effect'],
     t:'Photoelectric effect', s:'Recalled papers',
     how:'Eₖ(max) = hf − W₀. Brighter light gives more electrons, not faster ones. Below the threshold frequency nothing comes out, however bright.',
     trap:'Saying higher intensity raises the kinetic energy.'},
    {v:['IDkNlU7zKYU','FuseSchool - Global Education','4:54','Half life | Radioactivity | Physics | FuseSchool'],
     t:'Atoms and nuclei', s:'Recalled papers',
     how:'A photon emitted between levels has hf = Eₘ − Eₙ. In decays, mass number and charge are both conserved. After each half-life, half the nuclei remain.',
     trap:'Halving the amount once per unit of time instead of once per half-life.'}
  ]},
  therm: {share:'About 7% of the paper', items:[
    {v:['WhP6zJbSxec','Tyler DeWitt','6:18','Ideal Gas Law Introduction'],
     t:'Gas laws', s:'Recalled papers',
     how:'pV/T is constant for a fixed amount of gas; pV = nRT. Temperatures always in kelvin.',
     trap:'Putting °C into the gas law.'},
    {v:['O7HwhkYt6YU','Professor Dave Explains','5:44','The First Law of Thermodynamics: Internal Energy, Heat, and Work'],
     t:'Heat and the first law', s:'Recalled papers',
     how:'Q = cmΔt. ΔU = W + Q, with W positive when work is done on the gas and Q positive when heat flows in.',
     trap:'Mixing up the sign of W.'}
  ]}
};

const MATH_TOPICS = {
  func: {share:'About 50% of the paper, together with trigonometry', items:[
    {v:['djT6-YamHaA','The Organic Chemistry Tutor','18:45','How To Find The Domain of a Function - Radicals, Fractions & Square Roots - Interval Notation'],
     t:'Domain, inverse and composite functions', s:'Sample Q1, Q13',
     how:'Domain: no negative under a square root, no zero denominator, log only of positive numbers. Inverse: swap x and y, solve for y. For f(2x − 1) = …, set the inside equal to the input you need.',
     trap:'Reading f⁻¹ as 1/f.'},
    {v:['eRtB5eiqcyQ','Prime Newtons','20:05','Solving Logarithmic and Exponential Inequalities with Restricted Domains'],
     t:'Exponentials and logarithms', s:'Sample Q12, Q14',
     how:'With base above 1, aˣ and logₐx increase; with base between 0 and 1 they decrease. To compare numbers, compare each with 0 and 1 first.',
     trap:'Solving a log inequality and forgetting the domain (the argument must stay positive).'},
    {v:['GYwR0SE5o1U','MrsALovesMath','4:01','Even/Odd Functions'],
     t:'Odd and even functions', s:'Recalled papers',
     how:'Odd: f(−x) = −f(x), graph symmetric about the origin. Even: f(−x) = f(x), symmetric about the y-axis.',
     trap:'Applying the rule given for x > 0 directly to a negative x.'},
    {v:['3wrXDw5ETh4','The Organic Chemistry Tutor','17:17','Finding Absolute Maximum and Minimum Values - Absolute Extrema'],
     t:'Derivatives, monotonicity and extreme values', s:'Sample Q19',
     how:'Find f′(x), solve f′(x) = 0, then compare f at those points and at both end points of the interval. f′ > 0 means increasing.',
     trap:'Taking the local maximum as the maximum on the interval without checking the end points.'}
  ]},
  trig: {share:'Counted with functions', items:[
    {v:['SE5SBTgrwH8','The Organic Chemistry Tutor','18:16','Double Angle Identities & Formulas of Sin, Cos & Tan - Trigonometry'],
     t:'Values, signs and identities', s:'Sample Q5, Q9',
     how:'sin²α + cos²α = 1 gives the missing ratio; the quadrant gives its sign. Double angle: sin 2α = 2 sin α cos α, cos 2α = 2cos²α − 1.',
     trap:'Taking the positive root when the angle is in a quadrant where the ratio is negative.'},
    {v:['P0iRHgp3--w','Brian McLogan','3:03','How to Find the Amplitude Period and Phase Shift of Sine'],
     t:'Graphs of y = A sin(ωx + φ)', s:'Sample Q10',
     how:'Period 2π/|ω| (π/|ω| for tan). Replacing x with x − h shifts the graph right by h. tan x is undefined at x = π/2 + kπ.',
     trap:'Writing the period of tan as 2π/|ω|.'},
    {v:['T--nPHdS1Vo','Mario’s Math Tutoring','9:07','Law of Sines and Law of Cosines (4 Examples)'],
     t:'Solving triangles', s:'Recalled papers',
     how:'Two sides and the angle between them: law of cosines. A side and its opposite angle: law of sines. Area = ½ab sin C.',
     trap:'Mixing up which angle is opposite which side.'}
  ]},
  geo: {share:'About 35% of the paper, together with sequences', items:[
    {v:['u_39J-syjB0','The Organic Chemistry Tutor','10:04','Graphing Circles and Writing Equations of Circles In Standard Form - Conic Sections'],
     t:'Lines, distance and circles', s:'Sample Q3, Q8',
     how:'Parallel lines have equal slopes and different intercepts. Distance from a point to Ax + By + C = 0 is |Ax₀ + By₀ + C|/√(A² + B²). Complete the square to read a circle\'s centre and radius.',
     trap:'Choosing a line that is the same line, not a parallel one, or giving r² as the radius.'},
    {v:['qlCErXgu-Bg','MasterWuMathematics','9:45','Conic Sections - Focus, Directrix and Eccentricity'],
     t:'Ellipse, hyperbola, parabola', s:'Sample Q6, Q17',
     how:'Ellipse: c² = a² − b². Hyperbola: c² = a² + b². Eccentricity e = c/a. Check which axis the foci are on by seeing which denominator belongs to x.',
     trap:'Using c² = a² − b² for a hyperbola.'},
    {v:['dYPRYO8QhxU','The Organic Chemistry Tutor','10:07','Finding The Angle Between Two Vectors - Calculus 3'],
     t:'Vectors in the plane and in space', s:'Sample Q15, Q20',
     how:'Add vectors component by component. a ⊥ b ⇔ a·b = 0. The angle between two planes comes from their normal vectors: cos θ = |n₁·n₂|/(|n₁||n₂|).',
     trap:'Giving an obtuse angle between planes. The absolute value keeps it at 90° or less.'}
  ]},
  seq: {share:'Counted with vectors & geometry', items:[
    {v:['9aAWRRzGTXI','Brian McLogan','4:22','What are the formulas for arithmetic and geometric sequences'],
     t:'Arithmetic and geometric sequences', s:'Recalled papers',
     how:'Write a₁ and d (or q) as unknowns; two facts give two equations. Sums: Sₙ = n(a₁ + aₙ)/2 and Sₙ = a₁(1 − qⁿ)/(1 − q).',
     trap:'Using the geometric sum formula when q = 1.'},
    {v:['Ppuj5gw78Vc','Khan Academy','4:04','Partial sums: formula for nth term from partial sum | Series | AP Calculus BC | Khan Academy'],
     t:'Terms from Sₙ and recursive rules', s:'Sample Q7, Q11',
     how:'aₙ = Sₙ − Sₙ₋₁ for n ≥ 2, and a₁ = S₁ separately. For a recursive rule, just compute a₂, a₃, a₄ one after another.',
     trap:'Using Sₙ − Sₙ₋₁ for n = 1 as well.'}
  ]},
  sets: {share:'About 10% of the paper', items:[
    {v:['gfnVHwhEe6U','The Organic Chemistry Tutor','10:18','Rational Inequalities'],
     t:'Sets and inequalities', s:'Sample Q2, Q4',
     how:'Solve each set first, then intersect or join. For fractions, use a sign chart and leave the denominator\'s zero open. Inequalities can be added in the same direction but not multiplied unless all terms are positive.',
     trap:'Including the point that makes the denominator zero.'},
    {v:['EfRRpVB62Ko','The Organic Chemistry Tutor','5:55','Dividing Complex Numbers'],
     t:'Complex numbers', s:'Sample Q18',
     how:'i² = −1. To divide, multiply top and bottom by the conjugate of the denominator.',
     trap:'Forgetting that (1 + i)(1 − i) = 2, not 0.'}
  ]},
  prob: {share:'About 5% of the paper', items:[
    {v:['XJnIdRXUi7A','The Organic Chemistry Tutor','17:41','Permutations and Combinations Tutorial'],
     t:'Counting and classical probability', s:'Sample Q16',
     how:'P = favourable / total, both counted the same way (both with C(n, k), or both ordered). "Same colour" means add the ways for each colour.',
     trap:'Counting ordered outcomes on top and unordered ones on the bottom.'},
    {v:['YhQ-jOLY3MY','Steve Mays','3:43','Mean, Variance, and Standard Deviation of a Binomial Probability Distribution'],
     t:'Statistics and distributions', s:'Recalled papers',
     how:'Median: sort first. Variance: mean of the squared deviations. Binomial: E = np, D = np(1 − p).',
     trap:'Taking the middle of the unsorted list as the median.'}
  ]}
};

// Past sittings. Official papers are not released; these are rebuilt from students' memories by the site named.
const PAST = {
  phys: {sample:'past/CSCA Physics sample (official).pdf', web:'https://csca.cn/files/CSCA_%E7%89%A9%E7%90%86%E6%A0%B7%E9%A2%98_Physics%20Sample.pdf', sittings:[
    ['April 2026','https://www.cscastart.com/mock/real/physics-2026-04'],
    ['March 2026','https://www.cscastart.com/mock/real/physics-2026-03'],
    ['January 2026','https://www.cscastart.com/mock/real/physics-2026-01'],
    ['December 2025','https://www.cscastart.com/mock/real/physics-2025-12']]},
  math: {sample:'past/CSCA Math sample (official).pdf', web:'https://csca.cn/files/CSCA_%E6%95%B0%E5%AD%A6%E6%A0%B7%E9%A2%98_Mathematics%20Sample.pdf', sittings:[
    ['June 2026','https://www.cscastart.com/mock/real/math-2026-06'],
    ['April 2026','https://www.cscastart.com/mock/real/math-2026-04'],
    ['March 2026','https://www.cscastart.com/mock/real/math-2026-03'],
    ['January 2026','https://www.cscastart.com/mock/real/math-2026-01'],
    ['December 2025','https://www.cscastart.com/mock/real/math-2025-12'],
    ['October 2025','https://www.cscastart.com/mock/real/math-2025-10']]}
};
