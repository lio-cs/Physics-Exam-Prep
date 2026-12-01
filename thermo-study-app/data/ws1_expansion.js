// Worksheet 1 — Section 1: Thermal Expansion (Questions 755–777, 23 problems)
// Grouped into Topic t1 (Solids, Liquids & Density) and Topic t2 (Fit, Stress, Bimetals & Pendulums)
window.ALL_QUESTIONS.push(
  {
    id: 'ws1-755', ws: 'WS1', origNum: '755', topic: 't1', difficulty: 'Core',
    title: 'Aluminum Cube: Edge, Surface Area & Volume Expansion',
    courseSource: 'Oct 20 Board Photo (Worked Example #755)',
    logicKey: 'Apply linear (α), area (2α), and volume (3α) expansion formulas dropping higher-order (αΔT)² terms.',
    statement: 'By how much do the <strong>edge length</strong>, <strong>surface area</strong>, and <strong>volume</strong> of an aluminum cube with an edge length of <strong>10 cm</strong> at <strong>0 °C</strong> change when its temperature is increased to <strong>50 °C</strong>? Given: <span class="math">α = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span>.',
    givens: ['a₀ = 10 cm', 'T₀ = 0 °C → T = 50 °C (ΔT = 50 °C)', 'α = 2.4 × 10⁻⁵ °C⁻¹'],
    steps: [
      {
        label: 'Step 1 — Given Data, Unit Check & Physical Model',
        body:
          'Aluminum is an <strong>isotropic solid</strong> (it expands equally in all three perpendicular directions). List every given value with units before writing equations:<br>' +
          '<div class="ex-sub">• Initial edge length: <span class="math">a₀ = 10 cm = 0.10 m</span><br>' +
          '• Temperature interval: <span class="math">T₀ = 0 °C → T = 50 °C ⇒ ΔT = T − T₀ = 50 °C = 50 K</span><br>' +
          '• Linear expansion coefficient: <span class="math">α = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span><br>' +
          '• Dimensionless strain parameter: <span class="math">α ΔT = (2.4 × 10<sup>−5</sup> °C<sup>−1</sup>)(50 °C) = 1.2 × 10<sup>−3</sup> ≪ 1</span></div>' +
          '<div class="ex-note"><strong>Why ΔT works in °C or K:</strong> A temperature <em>difference</em> has the exact same numerical size in Celsius and Kelvin (<span class="math">ΔT = 50 °C = 50 K</span>). Because <span class="math">αΔT = 0.0012 ≪ 1</span>, dropping higher-order <span class="math">(αΔT)²</span> terms introduces less than 0.1% error.</div>'
      },
      {
        label: 'Step 2 — Edge Length Change Δa (1D Linear Expansion)',
        body:
          'Write the governing linear expansion law symbolically first:<br>' +
          '<div class="ex-eq">a = a₀(1 + αΔT) &nbsp;⇒&nbsp; Δa = a − a₀ = a₀ α ΔT</div>' +
          'Substitute numerical values with units:<br>' +
          '<div class="ex-eq">Δa = (10 cm)(2.4 × 10<sup>−5</sup> °C<sup>−1</sup>)(50 °C) = 10 cm × 1.2 × 10<sup>−3</sup> = <strong>0.012 cm = 0.12 mm</strong></div>' +
          'Final edge length: <span class="math">a = 10 cm + 0.012 cm = 10.012 cm</span>.<br>' +
          '<span class="ex-box">Δa = 0.012 cm (0.12 mm)</span>'
      },
      {
        label: 'Step 3 — Total Surface Area Change ΔA (2D Area Expansion)',
        body:
          'A cube has <strong>6 congruent square faces</strong>, so its initial total surface area is:<br>' +
          '<div class="ex-eq">A₀ = 6 a₀² = 6 × (10 cm)² = 600 cm²</div>' +
          'Derive the 2D coefficient from <span class="math">A = 6[a₀(1 + αΔT)]² = A₀(1 + 2αΔT + α²ΔT²) ≈ A₀(1 + 2αΔT)</span>, so <span class="math">β_A = 2α</span>:<br>' +
          '<div class="ex-eq">ΔA = A₀ (2α) ΔT = (600 cm²) × 2(2.4 × 10<sup>−5</sup> °C<sup>−1</sup>)(50 °C) = 600 × 2.4 × 10<sup>−3</sup> cm² = <strong>1.44 cm²</strong></div>' +
          'Final surface area: <span class="math">A = 600 + 1.44 = 601.44 cm²</span>.<br>' +
          '<span class="ex-box">ΔA = 1.44 cm²</span>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Students often forget the factor of <strong>6</strong> in <span class="math">A₀ = 6a₀²</span> (computing only one face, 0.24 cm²) or forget the factor of <strong>2</strong> in <span class="math">2α</span>.</div>'
      },
      {
        label: 'Step 4 — Volume Change ΔV (3D Volumetric Expansion)',
        body:
          'Initial volume of the cube:<br>' +
          '<div class="ex-eq">V₀ = a₀³ = (10 cm)³ = 1000 cm³ (= 1 dm³ = 1 L)</div>' +
          'Derive the 3D coefficient from <span class="math">V = [a₀(1 + αΔT)]³ ≈ V₀(1 + 3αΔT)</span>, so <span class="math">β = 3α</span>:<br>' +
          '<div class="ex-eq">ΔV = V₀ (3α) ΔT = (1000 cm³) × 3(2.4 × 10<sup>−5</sup> °C<sup>−1</sup>)(50 °C) = 1000 × 3.6 × 10<sup>−3</sup> cm³ = <strong>3.60 cm³</strong></div>' +
          'Final volume: <span class="math">V = 1000 + 3.60 = 1003.6 cm³</span>.<br>' +
          '<span class="ex-box">ΔV = 3.60 cm³</span>'
      }
    ],
    answer: 'Δa = 0.012 cm (0.12 mm) · ΔA = 1.44 cm² · ΔV = 3.60 cm³',
    verify: 'Exact match with Oct 20 chalkboard photo (160205.jpg): a = 10.012 cm, A = 601.44 cm², V = 1003.6 cm³. Note relative changes scale cleanly as 1 : 2 : 3 (0.12% : 0.24% : 0.36%).'
  },
  {
    id: 'ws1-756', ws: 'WS1', origNum: '756', topic: 't1', difficulty: 'Core',
    title: 'Aluminum Rod: Relative and Absolute Elongation',
    courseSource: 'Oct 20 Board Photo (Worked Example #756)',
    logicKey: 'Relative elongation ε = ΔL/L₀ = αΔT is dimensionless and independent of L₀; absolute elongation is ΔL = L₀·ε.',
    statement: 'The temperature of an aluminum rod of length <strong>1.5 m</strong> is increased by <strong>15 °C</strong>. Given <span class="math">α = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span>, determine the <strong>relative</strong> and <strong>absolute</strong> change in length.',
    givens: ['L₀ = 1.5 m', 'ΔT = 15 °C', 'α = 2.4 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Relative change in length', body: '<span class="math">ΔL / L₀ = α ΔT = 2.4 × 10<sup>−5</sup> × 15 = <strong>3.6 × 10<sup>−4</sup></strong> = <strong>0.036%</strong></span>.' },
      { label: 'Step 2 — Absolute change in length', body: '<span class="math">ΔL = L₀ α ΔT = 1.5 m × 3.6 × 10<sup>−4</sup> = 5.4 × 10<sup>−4</sup> m = <strong>0.54 mm</strong></span>.' }
    ],
    answer: 'Relative: 3.6 × 10⁻⁴ (0.036%) · Absolute: 0.54 mm',
    verify: 'Exact match with Oct 20 chalkboard photo (160756.jpg): Δl = 0.54 mm, Δl_rel = 3.6 × 10⁻⁴ = 0.036%.'
  },
  {
    id: 'ws1-757', ws: 'WS1', origNum: '757', topic: 't1', difficulty: 'Core',
    title: 'Copper Coin Warmed in a Pocket',
    courseSource: 'Oct 20 Board Theory (Area Expansion ΔA = 2αA₀ΔT)',
    logicKey: 'Compute the initial circular area A₀ = πd²/4, then apply isotropic area expansion ΔA = 2αA₀ΔT.',
    statement: 'A copper one-forint coin has a diameter of <strong>16.5 mm</strong> at room temperature (<strong>20 °C</strong>). Its coefficient of linear thermal expansion is <span class="math">α = 1.8 × 10<sup>−5</sup> °C<sup>−1</sup></span>. By how much does the <strong>surface area</strong> of the coin increase if it is kept in a pocket long enough to reach body temperature (<strong>36 °C</strong>)?',
    givens: ['d₀ = 16.5 mm (r₀ = 8.25 mm)', 'ΔT = 36 − 20 = 16 °C', 'α = 1.8 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Initial area', body: 'Area of one circular face: <span class="math">A₁ = π d₀² / 4 = π (16.5 mm)² / 4 = 213.825 mm²</span>. (For both faces of a thin coin, <span class="math">A_total = 2A₁ = 427.65 mm²</span>.)' },
      { label: 'Step 2 — Area increase ΔA = 2αA₀ΔT', body: 'Fractional area increase: <span class="math">2αΔT = 2 × 1.8 × 10<sup>−5</sup> × 16 = 5.76 × 10<sup>−4</sup></span>.' },
      { label: 'Step 3 — Multiply by initial area', body: 'One face: <span class="math">ΔA₁ = 213.825 × 5.76 × 10<sup>−4</sup> = <strong>0.123 mm²</strong></span>. Both faces (full flat surface area): <span class="math">ΔA_2faces = <strong>0.246 mm²</strong></span>.' }
    ],
    answer: '0.123 mm² (single face) · 0.246 mm² (both faces combined)',
    verify: 'Check via expanded diameter: d = 16.5(1 + 2.88×10⁻⁴) = 16.50475 mm ⇒ π(d² − d₀²)/4 = 0.1232 mm².'
  },
  {
    id: 'ws1-758', ws: 'WS1', origNum: '758', topic: 't1', difficulty: 'Core',
    title: 'Submerged Zinc Sphere on a Heated Balance (Conceptual)',
    courseSource: 'Thermal Expansion & Archimedes’ Buoyancy Principle',
    logicKey: 'Buoyant force F_b = ρ_water V_Zn g changes as (1 + β_Zn ΔT)/(1 + β_water ΔT). Compare β_water vs. 3α_Zn.',
    statement: 'At room temperature, a balance is in equilibrium. A <strong>zinc sphere</strong> suspended from one arm of the balance is completely immersed in <strong>water</strong>. How does the equilibrium of the balance change if the water is heated?',
    givens: ['Room temp (~20 °C) heated up', 'β_water ≈ 2.1 × 10⁻⁴ °C⁻¹', 'β_Zn = 3α_Zn ≈ 0.9 × 10⁻⁴ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Write apparent weight', body: 'The downward tension on the sphere’s balance arm is <span class="math">T = m_Zn g − F_b</span>, where buoyant force is <span class="math">F_b = ρ_water(T) · V_Zn(T) · g</span>.' },
      { label: 'Step 2 — Track how F_b changes with heating', body: 'As temperature rises by <span class="math">ΔT > 0</span>, the sphere expands (<span class="math">V_Zn = V₀(1 + β_Zn ΔT)</span>) while water density drops (<span class="math">ρ_w = ρ₀/(1 + β_w ΔT)</span>): <span class="math">F_b(T) = F_b0 · (1 + β_Zn ΔT) / (1 + β_w ΔT)</span>.' },
      { label: 'Step 3 — Compare expansion coefficients', body: 'Above 4 °C, water expands significantly faster than solid zinc (<span class="math">β_water ≈ 2.1×10<sup>−4</sup> > β_Zn ≈ 0.9×10<sup>−4</sup> °C<sup>−1</sup></span>). Therefore the denominator grows faster, <span class="math">F_b</span> <strong>decreases</strong>, and the sphere’s apparent weight <strong>increases</strong>.' }
    ],
    answer: 'Equilibrium is broken: the arm holding the zinc sphere moves DOWNWARD (apparent weight increases).',
    verify: 'Note the water anomaly edge case: only between 0 °C and 4 °C does water contract on heating; since the problem specifies room temperature (~20 °C), β_water > β_Zn unambiguously.'
  },
  {
    id: 'ws1-759', ws: 'WS1', origNum: '759', topic: 't1', difficulty: 'Standard',
    title: 'Liquid Overflow from a Heated Glass Flask',
    courseSource: 'Apparent vs. True Volume Expansion',
    logicKey: 'Overflow volume equals the difference between liquid expansion and glass cavity expansion: ΔV_over = V₀(β_liq − 3α_glass)ΔT.',
    statement: 'A <strong>400 cm³</strong> glass flask was completely filled with a liquid and then heated by <strong>50 °C</strong>. During heating, <strong>2 cm³</strong> of liquid overflowed. Determine the <strong>coefficient of volume expansion of the liquid</strong>, given that the coefficient of linear expansion of the glass is <span class="math">α = 8 × 10<sup>−6</sup> °C<sup>−1</sup></span>.',
    givens: ['V₀ = 400 cm³', 'ΔT = 50 °C', 'ΔV_overflow = 2 cm³', 'α_glass = 8 × 10⁻⁶ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Glass cavity expansion coefficient', body: 'A hollow glass flask expands in volume just like solid glass: <span class="math">β_glass = 3α_glass = 3 × 8 × 10<sup>−6</sup> = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span>.' },
      { label: 'Step 2 — Apparent expansion equation', body: 'The spilled volume is the excess of liquid expansion over flask expansion: <span class="math">ΔV_overflow = ΔV_liq − ΔV_glass = V₀(β_liq − β_glass)ΔT</span>.' },
      { label: 'Step 3 — Solve for β_liq', body: '<span class="math">β_liq − β_glass = 2 / (400 × 50) = 1.0 × 10<sup>−4</sup> °C<sup>−1</sup></span>.<br>Adding glass expansion: <span class="math">β_liq = 1.0 × 10<sup>−4</sup> + 0.24 × 10<sup>−4</sup> = <strong>1.24 × 10<sup>−4</sup> °C<sup>−1</sup></strong></span>.' }
    ],
    answer: 'β_liquid = 1.24 × 10⁻⁴ °C⁻¹',
    verify: 'Check forward: liquid expands by 400 × 1.24×10⁻⁴ × 50 = 2.48 cm³; flask expands by 400 × 2.4×10⁻⁵ × 50 = 0.48 cm³; overflow = 2.48 − 0.48 = 2.00 cm³.'
  },
  {
    id: 'ws1-760', ws: 'WS1', origNum: '760', topic: 't1', difficulty: 'Standard',
    title: 'Dulong–Petit U-Tube Method for Liquid Expansion',
    courseSource: 'Hydrostatic Equilibrium + Thermal Density Law',
    logicKey: 'Equal pressures at the bottom of the U-tube give ρ₁gh₁ = ρ₂gh₂ ⇒ h₂/h₁ = ρ₁/ρ₂ = 1 + βΔT (independent of glass expansion!).',
    statement: 'To determine the coefficient of volume expansion of a liquid, a <strong>U-tube</strong> is filled with the liquid at <strong>0 °C</strong>. One arm is placed in melting ice (<strong>0 °C</strong>), while the other is placed in boiling water (<strong>100 °C</strong>). The liquid level is <strong>120 mm</strong> high in the cold arm and <strong>126 mm</strong> high in the hot arm. Determine <span class="math">β</span> of the liquid.',
    givens: ['T₁ = 0 °C, h₁ = 120 mm', 'T₂ = 100 °C, h₂ = 126 mm', 'ΔT = 100 °C'],
    steps: [
      { label: 'Step 1 — Hydrostatic pressure balance', body: 'At the bottom connecting tube, pressures from both arms must balance: <span class="math">p_atm + ρ₁ g h₁ = p_atm + ρ₂ g h₂ ⇒ ρ₁ h₁ = ρ₂ h₂</span>.' },
      { label: 'Step 2 — Substitute density–temperature law', body: 'Since <span class="math">ρ₂ = ρ₁ / (1 + βΔT)</span>, we get <span class="math">h₂ / h₁ = ρ₁ / ρ₂ = 1 + βΔT</span>.' },
      { label: 'Step 3 — Solve for β', body: '<span class="math">β = (h₂ − h₁) / (h₁ ΔT) = (126 − 120) / (120 × 100) = 6 / 12000 = <strong>5.0 × 10<sup>−4</sup> °C<sup>−1</sup></strong></span>.' }
    ],
    answer: 'β = 5.0 × 10⁻⁴ °C⁻¹',
    verify: 'Key beauty of Dulong–Petit’s method: the glass tube’s expansion does not affect hydrostatic height h, making this an absolute measurement of β!'
  },
  {
    id: 'ws1-761', ws: 'WS1', origNum: '761', topic: 't1', difficulty: 'Standard',
    title: 'Clinical Mercury Thermometer Design',
    courseSource: 'Volume Expansion ΔV = A·Δh = V₀βΔT',
    logicKey: 'Capillary length comes directly from range ÷ resolution; reservoir volume comes from equating volume rise A·(1 mm) to V₀β(0.1 °C).',
    statement: 'A mercury thermometer measures temperatures between <strong>35 °C</strong> and <strong>42 °C</strong> with a reading resolution of <strong>0.1 °C/mm</strong>. Given <span class="math">β_Hg = 1.8 × 10<sup>−4</sup> °C<sup>−1</sup></span> and neglecting glass expansion:<br><strong>a)</strong> What is the required length of the capillary tube if its cross-sectional area is <strong>0.0036 mm²</strong>?<br><strong>b)</strong> What is the volume of the mercury reservoir?',
    givens: ['Range: 35 °C to 42 °C (ΔT_tot = 7 °C)', 'Resolution: 0.1 °C/mm (10 mm/°C)', 'A = 0.0036 mm²', 'β_Hg = 1.8 × 10⁻⁴ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Part (a): Required capillary length', body: 'Temperature span is <span class="math">ΔT_tot = 42 − 35 = 7 °C</span>. At <span class="math">0.1 °C per mm</span>, each degree needs <span class="math">10 mm</span>, so:<br><span class="math">L = 7 °C / (0.1 °C/mm) = <strong>70 mm = 7.0 cm</strong></span>. (Notice <span class="math">L</span> depends only on range and resolution.)' },
      { label: 'Step 2 — Part (b): Mercury volume expansion per mm', body: 'For a <span class="math">ΔT = 0.1 °C</span> rise, the mercury thread advances by <span class="math">Δh = 1 mm</span>, displacing volume <span class="math">ΔV = A · Δh = 0.0036 mm² × 1 mm = 0.0036 mm³</span>.' },
      { label: 'Step 3 — Solve for reservoir volume V₀', body: '<span class="math">ΔV = V₀ β_Hg ΔT ⇒ V₀ = 0.0036 / (1.8 × 10<sup>−4</sup> × 0.1) = <strong>200 mm³ = 0.20 cm³</strong></span>.' }
    ],
    answer: 'a) L = 70 mm (7.0 cm) · b) V₀ = 200 mm³ (0.20 cm³)',
    verify: 'Check over the full 7 °C range: ΔV_tot = 200 × 1.8×10⁻⁴ × 7 = 0.252 mm³; divided by A = 0.0036 mm² gives L = 70.0 mm.'
  },
  {
    id: 'ws1-762', ws: 'WS1', origNum: '762', topic: 't1', difficulty: 'Core',
    title: 'Derivation: Temperature Dependence of Density',
    courseSource: 'Oct 20 Board Photo (#763 Derivation) · Sample Midterm Q1(c)',
    logicKey: 'Mass m is invariant under heating while volume grows as V = V₀(1 + βΔT); substitute into ρ = m/V.',
    statement: 'How does the <strong>density</strong> of a body change when it is heated? Derive an expression for the density after a temperature increase <span class="math">ΔT</span>.',
    givens: ['Initial density ρ₀ = m / V₀', 'Volume expansion V = V₀(1 + βΔT)', 'β = 3α for isotropic solids'],
    steps: [
      { label: 'Step 1 — Conservation of mass', body: 'Heating changes volume without adding or removing matter: <span class="math">m = ρ₀ V₀ = ρ V</span>.' },
      { label: 'Step 2 — Substitute volume expansion', body: '<span class="math">ρ(T) = m / V = m / [V₀(1 + βΔT)] = <strong>ρ₀ / (1 + βΔT)</strong></span> (or <span class="math">ρ₀ / (1 + 3αΔT)</span> for isotropic solids).' },
      { label: 'Step 3 — First-order approximation', body: 'Because <span class="math">βΔT ≪ 1</span>, using <span class="math">1/(1 + x) ≈ 1 − x</span> gives <span class="math">ρ(T) ≈ ρ₀(1 − βΔT)</span>. Thus density <strong>decreases</strong> when heated (for normal materials with <span class="math">β > 0</span>).' }
    ],
    answer: 'Density decreases: ρ = ρ₀ / (1 + 3αΔT) ≈ ρ₀(1 − 3αΔT)',
    verify: 'Exact formula used on Oct 20 chalkboard (#763) and Sample Midterm Q1(c).'
  },
  {
    id: 'ws1-763', ws: 'WS1', origNum: '763', topic: 't1', difficulty: 'Core',
    title: 'Density of Aluminum in Boiling Water',
    courseSource: 'Oct 20 Board Photo (Worked Example #763)',
    logicKey: 'Apply ρ(100 °C) = ρ₀ / (1 + 3αΔT) with ΔT = 100 °C.',
    statement: 'The density of aluminum at <strong>0 °C</strong> is <span class="math">ρ₀ = 2.7 kg/dm³</span> and its coefficient of linear thermal expansion is <span class="math">α = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span>. What will be its density when immersed in <strong>boiling water</strong> (100 °C)?',
    givens: ['ρ₀ = 2.7 kg/dm³ at 0 °C', 'T = 100 °C (ΔT = 100 °C)', 'α = 2.4 × 10⁻⁵ °C⁻¹'],
    steps: [
      {
        label: 'Step 1 — Given Data & Conservation Principle',
        body:
          'List all given quantities and state the governing physical principle clearly on your exam sheet:<br>' +
          '<div class="ex-sub">• Initial density at <span class="math">T₀ = 0 °C</span>: <span class="math">ρ₀ = 2.7 kg/dm³ (= 2.7 g/cm³ = 2700 kg/m³)</span><br>' +
          '• Final temperature (boiling water at 1 atm): <span class="math">T = 100 °C ⇒ ΔT = 100 − 0 = 100 °C = 100 K</span><br>' +
          '• Linear expansion coefficient of aluminum: <span class="math">α = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span><br>' +
          '• Volumetric expansion coefficient (isotropic solid): <span class="math">β = 3α = 7.2 × 10<sup>−5</sup> °C<sup>−1</sup></span></div>' +
          '<strong>Physical principle:</strong> Heating expands the solid’s volume while its <strong>mass <span class="math">m</span> remains strictly constant</strong> (<span class="math">m = ρ₀ V₀ = ρ V</span>).'
      },
      {
        label: 'Step 2 — Symbolic Derivation of ρ(T)',
        body:
          'Combine conservation of mass with the 3D thermal expansion law <span class="math">V(T) = V₀(1 + 3αΔT)</span>:<br>' +
          '<div class="ex-eq">ρ(T) = m / V(T) = (ρ₀ V₀) / [V₀(1 + 3αΔT)] = <strong>ρ₀ / (1 + 3αΔT)</strong></div>' +
          '<div class="ex-note"><strong>Why the denominator grows:</strong> Because <span class="math">ΔT > 0</span>, the denominator <span class="math">(1 + 3αΔT) > 1</span>, so density <em>decreases</em> upon heating. Notice that initial volume <span class="math">V₀</span> cancels completely, and you may keep <span class="math">ρ₀</span> in <span class="math">kg/dm³</span> (or <span class="math">g/cm³</span>) since the denominator is dimensionless!</div>'
      },
      {
        label: 'Step 3 — Numerical Substitution & Final Boxed Answer',
        body:
          'First compute the dimensionless volumetric expansion factor:<br>' +
          '<div class="ex-eq">3αΔT = 3 × (2.4 × 10<sup>−5</sup> °C<sup>−1</sup>) × (100 °C) = 7.2 × 10<sup>−3</sup> = 0.0072</div>' +
          '<div class="ex-eq">1 + 3αΔT = 1.0072</div>' +
          'Divide the initial density by this factor:<br>' +
          '<div class="ex-eq">ρ(100 °C) = (2.7 kg/dm³) / 1.0072 = 2.68070 kg/dm³ ≈ <strong>2.681 kg/dm³</strong> (≈ 2.68 kg/dm³)</div>' +
          '<span class="ex-box">ρ(100 °C) = 2.681 kg/dm³ (≈ 2.68 kg/dm³)</span>' +
          '<div class="ex-note"><strong>Exam Trap (Sample Test Q1c preview):</strong> Never multiply by <span class="math">(1 + 3αΔT)</span> by mistake (that would make hot aluminum <em>denser</em>!), and never forget the factor of <strong>3</strong> in <span class="math">3α</span>.</div>'
      }
    ],
    answer: 'ρ(100 °C) = 2.681 kg/dm³ (≈ 2.68 kg/dm³)',
    verify: 'Matches Oct 20 chalkboard photo (161231.jpg): ρ_new = 2.68 kg/dm³. Density dropped by ~0.72% as expected.'
  },
  {
    id: 'ws1-767', ws: 'WS1', origNum: '767', topic: 't1', difficulty: 'Core',
    title: 'Percentage Length & Area Change of a Steam-Heated Aluminum Tube',
    courseSource: 'Oct 20 Board Theory (Relative Linear & Area Expansion)',
    logicKey: 'Percentage changes depend only on α and ΔT: ΔL/L₀ = αΔT and ΔA/A₀ = 2αΔT.',
    statement: 'An aluminum tube is first filled with water at <strong>16 °C</strong> and then with steam at <strong>100 °C</strong>. Given <span class="math">α_Al = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span>:<br><strong>a)</strong> By what percentage does the length of the tube change?<br><strong>b)</strong> By what percentage does the cross-sectional area of the tube change?',
    givens: ['T₁ = 16 °C → T₂ = 100 °C (ΔT = 84 °C)', 'α_Al = 2.4 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Part (a): Percentage length change', body: '<span class="math">(ΔL / L₀) × 100% = αΔT × 100% = 2.4 × 10<sup>−5</sup> × 84 × 100% = <strong>0.2016%</strong></span>.' },
      { label: 'Step 2 — Part (b): Percentage cross-sectional area change', body: 'A hollow circular cross-section scales like any 2D area with factor <span class="math">2α</span>:<br><span class="math">(ΔA / A₀) × 100% = 2αΔT × 100% = <strong>0.4032%</strong></span>.' }
    ],
    answer: 'a) +0.202% (0.2016%) · b) +0.403% (0.4032%)',
    verify: 'Exact check for area: (1 + 0.002016)² − 1 = 0.004036 = 0.4036% (linearized 2αΔT is accurate to 3+ significant digits).'
  },
  {
    id: 'ws1-769', ws: 'WS1', origNum: '769', topic: 't1', difficulty: 'Core',
    title: 'Differential Expansion of 1 km Steel and Copper Wires',
    courseSource: 'Linear Thermal Expansion Difference',
    logicKey: 'Since both wires start at the same L₀ and undergo the same ΔT, their length difference is L₀(α_Cu − α_st)ΔT.',
    statement: 'At <strong>10 °C</strong>, steel and copper wires each have a length of <strong>1000 m</strong>. Given <span class="math">α_st = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">α_Cu = 1.8 × 10<sup>−5</sup> °C<sup>−1</sup></span>, what is the difference in their lengths at <strong>25 °C</strong>?',
    givens: ['L₀ = 1000 m', 'ΔT = 25 − 10 = 15 °C', 'α_st = 1.2 × 10⁻⁵ °C⁻¹', 'α_Cu = 1.8 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Write each expansion', body: '<span class="math">ΔL_Cu = L₀ α_Cu ΔT = 1000 × 1.8×10<sup>−5</sup> × 15 = 0.27 m</span>;<br><span class="math">ΔL_st = L₀ α_st ΔT = 1000 × 1.2×10<sup>−5</sup> × 15 = 0.18 m</span>.' },
      { label: 'Step 2 — Take the difference', body: '<span class="math">L_Cu − L_st = L₀(α_Cu − α_st)ΔT = 1000 × 0.6×10<sup>−5</sup> × 15 = <strong>0.09 m = 9.0 cm</strong></span>.' }
    ],
    answer: '0.09 m (9.0 cm, copper wire longer)',
    verify: '0.27 m − 0.18 m = 0.09 m. Exact!'
  },
  {
    id: 'ws1-775', ws: 'WS1', origNum: '775', topic: 't1', difficulty: 'Core',
    title: 'Liquid Volume Expansion Coefficient from Percentage Increase',
    courseSource: 'Definition of Volume Expansion Coefficient β',
    logicKey: 'By definition, ΔV/V₀ = βΔT ⇒ β = (relative volume change) / ΔT.',
    statement: 'Determine the coefficient of volume expansion of a liquid whose volume increases by <strong>5%</strong> when its temperature rises by <strong>60 °C</strong>.',
    givens: ['ΔV / V₀ = 5% = 0.05', 'ΔT = 60 °C'],
    steps: [
      { label: 'Step 1 — Apply β = (ΔV/V₀) / ΔT', body: '<span class="math">β = 0.05 / 60 °C = <strong>8.33 × 10<sup>−4</sup> °C<sup>−1</sup></strong></span>.' }
    ],
    answer: 'β = 8.33 × 10⁻⁴ °C⁻¹',
    verify: 'Magnitude (~10⁻³ °C⁻¹) is typical of organic liquids such as acetone, ethanol, or gasoline.'
  },
  {
    id: 'ws1-776', ws: 'WS1', origNum: '776', topic: 't1', difficulty: 'Standard',
    title: 'Mercury Weight Thermometer (Finding Glass α)',
    courseSource: 'Thermal Expansion of Liquid + Vessel + Density Law',
    logicKey: 'The mass of mercury filling a flask at temperature T is m(T) = ρ(T)V(T) = m₀(1 + 3α_glass ΔT)/(1 + β_Hg ΔT).',
    statement: 'A glass flask can hold <strong>0.68 kg</strong> of mercury at <strong>0 °C</strong> and <strong>0.67 kg</strong> of mercury at <strong>100 °C</strong>. Given that the coefficient of volume expansion of mercury is <span class="math">β_Hg = 1.80 × 10<sup>−4</sup> °C<sup>−1</sup></span>, determine the coefficient of linear expansion of the glass.',
    givens: ['m₀ = 0.68 kg at 0 °C', 'm₁ = 0.67 kg at 100 °C (ΔT = 100 °C)', 'β_Hg = 1.80 × 10⁻⁴ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Relate full-flask mass to density and volume', body: 'At 0 °C: <span class="math">m₀ = ρ₀ V₀</span>. At 100 °C: <span class="math">V₁ = V₀(1 + 3α_g ΔT)</span> and <span class="math">ρ₁ = ρ₀ / (1 + β_Hg ΔT)</span>, so:<br><span class="math">m₁ / m₀ = (1 + 3α_g ΔT) / (1 + β_Hg ΔT)</span>.' },
      { label: 'Step 2 — Solve for 3α_g ΔT', body: '<span class="math">1 + 3α_g ΔT = (0.67 / 0.68)(1 + 1.80×10<sup>−4</sup> × 100) = 0.985294 × 1.018 = 1.003029</span>.<br><span class="math">3α_g ΔT = 0.003029</span>.' },
      { label: 'Step 3 — Solve for α_glass', body: '<span class="math">α_g = 0.003029 / (3 × 100) = <strong>1.01 × 10<sup>−5</sup> °C<sup>−1</sup></strong></span>.' }
    ],
    answer: 'α_glass = 1.01 × 10⁻⁵ °C⁻¹',
    verify: 'Quick check: apparent expansion ≈ (0.68−0.67)/0.67 = 0.01493 over 100 °C ⇒ β_app ≈ 1.49×10⁻⁴; then 3α_g ≈ 1.80×10⁻⁴ − 1.49×10⁻⁴ = 0.31×10⁻⁴ ⇒ α_g ≈ 1.0×10⁻⁵ °C⁻¹ (classic soda-lime glass!).'
  },
  {
    id: 'ws1-777', ws: 'WS1', origNum: '777', topic: 't1', difficulty: 'Standard',
    title: 'Balanced Copper–Iron Composite Rod When Heated',
    courseSource: 'Mechanics Torque Equilibrium (Week 5) + Linear Thermal Expansion',
    logicKey: 'Torque of a uniform rod pivoted at one end is τ = mg(L/2) = ½ ρ A g L². On heating, masses stay fixed while lever arms L/2 grow proportionally to α!',
    statement: 'A copper rod and an iron rod, both with cross-sectional area <strong>1 cm²</strong>, are glued together end-to-end and balanced with the joint directly over a pivot. The copper rod is <strong>0.30 m</strong> long. Given <span class="math">ρ_Cu = 8.6 kg/dm³</span> and <span class="math">ρ_Fe = 7.8 kg/dm³</span>:<br><strong>a)</strong> Determine the length of the iron rod required for equilibrium.<br><strong>b)</strong> What happens if the temperature increases?',
    givens: ['A = 1 cm² (same for both)', 'L_Cu = 0.30 m', 'ρ_Cu = 8.6 kg/dm³', 'ρ_Fe = 7.8 kg/dm³'],
    steps: [
      { label: 'Step 1 — Part (a): Torque balance about the joint', body: 'Each rod’s center of mass sits at <span class="math">L/2</span> from the joint, and its mass is <span class="math">m = ρ A L</span>. Setting torques equal:<br><span class="math">(ρ_Cu A L_Cu) g (L_Cu/2) = (ρ_Fe A L_Fe) g (L_Fe/2) ⇒ ρ_Cu L_Cu² = ρ_Fe L_Fe²</span>.' },
      { label: 'Step 2 — Solve for L_Fe', body: '<span class="math">L_Fe = L_Cu √(ρ_Cu / ρ_Fe) = 0.30 × √(8.6 / 7.8) = 0.30 × 1.0500 = <strong>0.315 m (31.5 cm)</strong></span>.' },
      { label: 'Step 3 — Part (b): Effect of heating', body: 'When heated by <span class="math">ΔT</span>, each rod’s mass <span class="math">m</span> stays constant, while its center-of-mass lever arm increases by <span class="math">(1 + αΔT)</span>. Thus <span class="math">τ_Cu(T) = τ₀(1 + α_Cu ΔT)</span> and <span class="math">τ_Fe(T) = τ₀(1 + α_Fe ΔT)</span>. Because <span class="math">α_Cu (1.8×10<sup>−5</sup>) > α_Fe (1.2×10<sup>−5</sup>)</span>, copper’s torque grows more.' }
    ],
    answer: 'a) L_Fe = 0.315 m (31.5 cm) · b) Tilts downward toward the copper side',
    verify: 'Check initial torque ratio: 8.6 × 0.30² = 0.774 vs. 7.8 × 0.3150² = 0.774. Matches worksheet hint for part (b)!'
  },
  // ================= TOPIC 2: FIT, STRESS, BIMETALS & PENDULUMS =================
  {
    id: 'ws1-764', ws: 'WS1', origNum: '764', topic: 't2', difficulty: 'Standard',
    title: 'Heated Steel Rail: Elongation & Elastic Compression Work',
    courseSource: 'lecture_note_cor.pdf Sec 3.5.2 (σ = Eε) & Sec 3.7 (Elastic Work)',
    logicKey: 'First find free expansion ΔL = L₀αΔT; compressing it elastically back requires spring-like work W = ½ F_max ΔL = ½ (EA/L₀)(ΔL)².',
    statement: 'A steel rail has a length of <strong>20 m</strong> at <strong>0 °C</strong>, with <span class="math">α_st = 1.17 × 10<sup>−5</sup> °C<sup>−1</sup></span>.<br><strong>a)</strong> By how much does the rail lengthen when heated to <strong>200 °C</strong>?<br><strong>b)</strong> How much mechanical work would be required to compress the rail back to its original length at 0 °C if <span class="math">E = 2 × 10<sup>11</sup> N/m²</span> and its cross-sectional area is <strong>0.5 dm²</strong>?',
    givens: ['L₀ = 20 m', 'ΔT = 200 °C', 'α_st = 1.17 × 10⁻⁵ °C⁻¹', 'E = 2 × 10¹¹ N/m²', 'A = 0.5 dm² = 5 × 10⁻³ m²'],
    steps: [
      { label: 'Step 1 — Part (a): Thermal elongation', body: '<span class="math">ΔL = L₀ α_st ΔT = 20 × 1.17 × 10<sup>−5</sup> × 200 = <strong>0.0468 m = 4.68 cm</strong></span>.' },
      { label: 'Step 2 — Convert cross-sectional area to m²', body: '<span class="math">1 dm² = 10<sup>−2</sup> m² ⇒ A = 0.5 dm² = 5.0 × 10<sup>−3</sup> m²</span>.' },
      { label: 'Step 3 — Part (b): Elastic compression work', body: 'By Hooke’s law (Lecture Notes Eq. 3.22), <span class="math">F(x) = (EA/L₀)x</span> increases linearly from 0 to <span class="math">F_max = EA(ΔL/L₀) = 2.34 × 10<sup>6</sup> N</span>. Work is the area under F(x):<br><span class="math">W = ½ F_max ΔL = ½ (EA/L₀)(ΔL)² = ½ × (2×10<sup>11</sup> × 5×10<sup>−3</sup> / 20) × (0.0468)² = <strong>54,756 J ≈ 54.8 kJ</strong></span>.' }
    ],
    answer: 'a) ΔL = 4.68 cm · b) W = 54.8 kJ (54,756 J)',
    verify: 'Using expanded length L = 20.0468 m in denominator gives 54.63 kJ (0.2% difference). Units: (N/m²)·m²·m = N·m = J.'
  },
  {
    id: 'ws1-765', ws: 'WS1', origNum: '765', topic: 't2', difficulty: 'Core',
    title: 'Thermal Tensile Force of a Rigidly Fixed Iron Beam',
    courseSource: 'lecture_note_cor.pdf Sec 3.5.2 (Hooke’s Law σ = Eε)',
    logicKey: 'Cooling prevents contraction ε = α|ΔT|, generating tensile stress σ = Eα|ΔT| and force F = EAα|ΔT| (independent of beam length!).',
    statement: 'An iron beam with a cross-sectional area of <strong>0.5 dm²</strong> is rigidly fixed between two walls at <strong>20 °C</strong>. Given <span class="math">E = 2 × 10<sup>11</sup> N/m²</span> and <span class="math">α = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span>, what force does the beam exert on the walls at <strong>−10 °C</strong>?',
    givens: ['A = 0.5 dm² = 5 × 10⁻³ m²', 'T₁ = 20 °C → T₂ = −10 °C (|ΔT| = 30 °C)', 'E = 2 × 10¹¹ N/m²', 'α = 1.2 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Suppressed thermal strain', body: 'If free, the beam would contract by relative strain <span class="math">ε = |ΔL|/L₀ = α|ΔT| = 1.2 × 10<sup>−5</sup> × 30 = 3.6 × 10<sup>−4</sup></span>.' },
      { label: 'Step 2 — Thermal stress and force', body: 'Using <span class="math">σ = Eε</span> and <span class="math">F = σA</span>:<br><span class="math">F = E A α |ΔT| = (2 × 10<sup>11</sup>)(5 × 10<sup>−3</sup>)(3.6 × 10<sup>−4</sup>) = <strong>3.6 × 10<sup>5</sup> N = 360 kN</strong></span> (pulling inward on the walls).' }
    ],
    answer: 'F = 360 kN (3.6 × 10⁵ N, inward tensile pull)',
    verify: 'Notice beam length L₀ cancels out completely! Stress σ = 72 MPa, well within typical structural steel/iron yield strength.'
  },
  {
    id: 'ws1-766', ws: 'WS1', origNum: '766', topic: 't2', difficulty: 'Challenge',
    title: 'Symmetric Copper–Aluminum Sandwich Strip Expansion',
    courseSource: 'lecture_note_cor.pdf Sec 3.5.2 (Axial Force Equilibrium + Thermal Strain)',
    logicKey: 'Because cladding is symmetric on both sides, the strip stays straight with uniform strain ε. Net axial force ΣF = 0 gives an E·d weighted average α_eff!',
    statement: 'A copper plate of thickness <strong>2 mm</strong> is coated on <strong>both sides</strong> with an aluminum layer of thickness <strong>1 mm</strong>. Given <span class="math">α_Al = 1.1 × 10<sup>−5</sup> °C<sup>−1</sup></span>, <span class="math">α_Cu = 1.8 × 10<sup>−5</sup> °C<sup>−1</sup></span>, <span class="math">E_Al = 2.2 × 10<sup>11</sup> N/m²</span>, and <span class="math">E_Cu = 10<sup>11</sup> N/m²</span>, a strip of length <strong>2 m</strong> is cut from this sandwich plate. Determine its change in length when heated by <strong>10 °C</strong>.',
    givens: ['d_Cu = 2 mm, d_Al = 2 × 1 mm = 2 mm', 'L₀ = 2 m, ΔT = 10 °C', 'Given α_Al = 1.1×10⁻⁵, α_Cu = 1.8×10⁻⁵ °C⁻¹', 'Given E_Al = 2.2×10¹¹, E_Cu = 1.0×10¹¹ N/m²'],
    steps: [
      { label: 'Step 1 — Symmetry & total layer thicknesses', body: 'Symmetry (1 mm cladding on each face of the 2 mm core) prevents bending, so all layers share the same final strain <span class="math">ε = ΔL/L₀</span>. Total cladding thickness is <span class="math">d_Al = 1 + 1 = 2 mm</span> (same width <span class="math">w</span> as copper).' },
      { label: 'Step 2 — Axial force balance (no external load)', body: 'Each material’s elastic strain is <span class="math">(ε − αΔT)</span>. Zero net force requires:<br><span class="math">E_Cu (w d_Cu)(ε − α_Cu ΔT) + E_Al (w d_Al)(ε − α_Al ΔT) = 0</span>.' },
      { label: 'Step 3 — Solve for effective α_eff and ΔL', body: 'Since <span class="math">d_Cu = d_Al = 2 mm</span>, thickness and width cancel:<br><span class="math">α_eff = (E_Cu α_Cu + E_Al α_Al) / (E_Cu + E_Al) = (1.0×1.8 + 2.2×1.1) × 10<sup>−5</sup> / (1.0 + 2.2) = 4.22 / 3.2 × 10<sup>−5</sup> = 1.3188 × 10<sup>−5</sup> °C<sup>−1</sup></span>.<br><span class="math">ΔL = L₀ α_eff ΔT = 2 × 1.3188×10<sup>−5</sup> × 10 = <strong>0.264 mm</strong></span>.' }
    ],
    answer: 'ΔL = 0.264 mm (α_eff = 1.32 × 10⁻⁵ °C⁻¹)',
    verify: 'Note: The worksheet’s given values for “Al” (1.1×10⁻⁵, 2.2×10¹¹) are actually steel’s textbook constants (a minor label swap in the draft PDF). Using the exact given numbers yields 0.264 mm, cleanly bounded between pure Al (0.22 mm) and pure Cu (0.36 mm).'
  },
  {
    id: 'ws1-768', ws: 'WS1', origNum: '768', topic: 't2', difficulty: 'Standard',
    title: 'Steel Sphere & Aluminum Hole: Three Thermal Fit Scenarios',
    courseSource: 'Sample Midterm Q1 (Shrink-Fit Logic)',
    logicKey: 'Holes expand like the surrounding plate. Match d_sphere(T_st) = d_hole(T_Al) for each scenario; since α_Al > α_st, heating both lets the hole overtake the sphere!',
    statement: 'The diameter of a steel sphere is <strong>4.16 cm</strong> at <strong>0 °C</strong>. The diameter of a hole in an aluminum plate is <strong>4.15 cm</strong> at <strong>0 °C</strong>. Given <span class="math">α_Al = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">α_st = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span>:<br><strong>a)</strong> Sphere temperature to pass through the hole at 0 °C?<br><strong>b)</strong> Plate temperature to admit the sphere at 0 °C?<br><strong>c)</strong> Common temperature where both diameters are equal?',
    givens: ['D₀ = 4.16 cm (steel)', 'd₀ = 4.15 cm (Al hole)', 'α_st = 1.2 × 10⁻⁵ °C⁻¹', 'α_Al = 2.4 × 10⁻⁵ °C⁻¹'],
    steps: [
      {
        label: 'Step 1 — Given Data & Key Physical Rule for Holes',
        body:
          'List both diameters at the reference temperature <span class="math">T₀ = 0 °C</span>:<br>' +
          '<div class="ex-sub">• Steel sphere: <span class="math">D₀ = 4.16 cm</span>, <span class="math">α_st = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span><br>' +
          '• Hole in aluminum plate: <span class="math">d₀ = 4.15 cm</span>, <span class="math">α_Al = 2.4 × 10<sup>−5</sup> °C<sup>−1</sup></span><br>' +
          '• Initial interference (oversize): <span class="math">D₀ − d₀ = 0.01 cm</span> (sphere is too big at 0 °C)</div>' +
          '<strong>Key Exam Rule:</strong> When a metal plate is heated uniformly, a circular hole inside it expands <em>outward</em> at the exact same linear rate <span class="math">d(T) = d₀(1 + α_Al ΔT)</span> as a solid disk of aluminum.<br>' +
          'Because <span class="math">T₀ = 0 °C</span>, the temperature change is simply <span class="math">ΔT = T − 0 = T</span>. The sphere just barely passes when <span class="math">D(T_st) = d(T_Al)</span>.'
      },
      {
        label: 'Step 2 — Part (a): Cool the Steel Sphere Only (Plate Fixed at 0 °C)',
        body:
          'Set the sphere’s cooled diameter equal to the fixed hole diameter <span class="math">d₀ = 4.15 cm</span>:<br>' +
          '<div class="ex-eq">D₀(1 + α_st T_a) = d₀ &nbsp;⇒&nbsp; T_a = (d₀ − D₀) / (D₀ α_st)</div>' +
          'Substitute with units:<br>' +
          '<div class="ex-eq">T_a = (4.15 cm − 4.16 cm) / [4.16 cm × 1.2 × 10<sup>−5</sup> °C<sup>−1</sup>] = (−0.01) / (4.992 × 10<sup>−5</sup>) °C = <strong>−200.32 °C</strong></div>' +
          '<span class="ex-box">(a) T_a = −200.3 °C</span>'
      },
      {
        label: 'Step 3 — Part (b): Heat the Aluminum Plate Only (Sphere Fixed at 0 °C)',
        body:
          'Set the heated hole diameter equal to the fixed sphere diameter <span class="math">D₀ = 4.16 cm</span>:<br>' +
          '<div class="ex-eq">d₀(1 + α_Al T_b) = D₀ &nbsp;⇒&nbsp; T_b = (D₀ − d₀) / (d₀ α_Al)</div>' +
          'Substitute with units:<br>' +
          '<div class="ex-eq">T_b = (4.16 cm − 4.15 cm) / [4.15 cm × 2.4 × 10<sup>−5</sup> °C<sup>−1</sup>] = (+0.01) / (9.960 × 10<sup>−5</sup>) °C = <strong>+100.40 °C</strong></div>' +
          '<span class="ex-box">(b) T_b = +100.4 °C</span>'
      },
      {
        label: 'Step 4 — Part (c): Heat Both Together to Common Temperature T_c',
        body:
          'Since <span class="math">α_Al > α_st</span>, heating both simultaneously lets the aluminum hole grow faster than the steel sphere and overtake it. Equate both diameters at common temperature <span class="math">T_c</span>:<br>' +
          '<div class="ex-eq">D₀(1 + α_st T_c) = d₀(1 + α_Al T_c)</div>' +
          'Expand and collect all <span class="math">T_c</span> terms on one side:<br>' +
          '<div class="ex-eq">D₀ − d₀ = (d₀ α_Al − D₀ α_st) T_c &nbsp;⇒&nbsp; T_c = (D₀ − d₀) / (d₀ α_Al − D₀ α_st)</div>' +
          'Substitute numerical values:<br>' +
          '<div class="ex-eq">T_c = 0.01 / [(4.15)(2.4×10<sup>−5</sup>) − (4.16)(1.2×10<sup>−5</sup>)] = 0.01 / (9.960×10<sup>−5</sup> − 4.992×10<sup>−5</sup>) = 0.01 / (4.968×10<sup>−5</sup>) = <strong>+201.29 °C</strong></div>' +
          '<span class="ex-box">(c) T_c = +201.3 °C</span>' +
          '<div class="ex-note"><strong>Exam Sanity Check:</strong> Because <span class="math">α_Al = 2α_st</span>, heating the plate alone requires half the temperature swing of cooling the steel alone (100.4 °C vs. 200.3 °C). When heating both, steel expands at half of aluminum’s rate, so the net closing rate halves and the required <span class="math">ΔT</span> doubles back to ~201.3 °C!</div>'
      }
    ],
    answer: 'a) −200.3 °C · b) +100.4 °C · c) +201.3 °C',
    verify: 'Intuition check: Al expands 2× faster than steel, so heating plate alone takes half the |ΔT| of cooling steel alone (100 °C vs 200 °C), while heating both requires overcoming steel’s expansion too (~201 °C).'
  },
  {
    id: 'ws1-770', ws: 'WS1', origNum: '770', topic: 't2', difficulty: 'Core',
    title: 'Iron & Copper Wires Keeping Constant 5 cm Difference',
    courseSource: 'Oct 20 Board Photos (Worked Example #770, 162313 & 162506)',
    logicKey: 'Constant difference L₁(T) − L₂(T) = const at ALL T requires ΔL₁ = ΔL₂ ⇒ L₀₁α₁ = L₀₂α₂ (smaller α must be the longer wire!).',
    statement: 'For the proper operation of an instrument, the difference in length between an iron wire and a copper wire must be <strong>5 cm at all temperatures</strong>. Given <span class="math">α_Fe = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">α_Cu = 1.8 × 10<sup>−5</sup> °C<sup>−1</sup></span>, what must the wire lengths be at <strong>0 °C</strong>?',
    givens: ['L_Fe − L_Cu = 5 cm (constant)', 'α_Fe = 1.2 × 10⁻⁵ °C⁻¹', 'α_Cu = 1.8 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Equal expansion condition', body: 'For <span class="math">L_Fe(T) − L_Cu(T) = L₀_Fe − L₀_Cu</span> at all <span class="math">ΔT</span>, their expansions must match: <span class="math">L₀_Fe α_Fe ΔT = L₀_Cu α_Cu ΔT ⇒ L₀_Fe / L₀_Cu = α_Cu / α_Fe = 1.8 / 1.2 = 3/2</span>.' },
      { label: 'Step 2 — Use the 5 cm difference', body: 'Since <span class="math">L₀_Fe = 1.5 L₀_Cu</span>, we have <span class="math">L₀_Fe − L₀_Cu = 0.5 L₀_Cu = 5 cm ⇒ <strong>L₀_Cu = 10 cm</strong></span>.' },
      { label: 'Step 3 — Find iron length', body: '<span class="math">L₀_Fe = 10 cm + 5 cm = <strong>15 cm</strong></span>.' }
    ],
    answer: 'L_Fe = 15 cm · L_Cu = 10 cm (at 0 °C)',
    verify: 'Exact match with Oct 20 chalkboard photos (162313.jpg & 162506.jpg): l₀₁ (Fe) = 15 cm, l₀₂ (Cu) = 10 cm.'
  },
  {
    id: 'ws1-771', ws: 'WS1', origNum: '771', topic: 't2', difficulty: 'Standard',
    title: 'Copper Ring & Iron Sphere at Different Initial Temperatures',
    courseSource: 'Thermal Expansion Equation with Shifted Reference Temperatures',
    logicKey: 'Write each diameter relative to its own reference temperature: d_Cu(T) = d₁[1 + α_Cu(T − 10)] and d_Fe(T) = d₂[1 + α_st(T − 30)], then equate.',
    statement: 'The inner diameter of a copper ring is <strong>0.1805 m</strong> at <strong>10 °C</strong>, while the diameter of an iron sphere is <strong>0.1804 m</strong> at <strong>30 °C</strong>. Given <span class="math">α_st = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">α_Cu = 1.8 × 10<sup>−5</sup> °C<sup>−1</sup></span>, at what common temperature <span class="math">T</span> do their diameters just match?',
    givens: ['d_Cu(10 °C) = 0.1805 m', 'd_Fe(30 °C) = 0.1804 m', 'α_st = 1.2 × 10⁻⁵ °C⁻¹', 'α_Cu = 1.8 × 10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Equate diameters at common temperature T', body: '<span class="math">0.1805[1 + 1.8×10<sup>−5</sup>(T − 10)] = 0.1804[1 + 1.2×10<sup>−5</sup>(T − 30)]</span>.' },
      { label: 'Step 2 — Collect T terms', body: '<span class="math">[0.1805(1.8) − 0.1804(1.2)] × 10<sup>−5</sup> T = 0.1804(1 − 3.6×10<sup>−4</sup>) − 0.1805(1 − 1.8×10<sup>−4</sup>)</span><br><span class="math">1.0842 × 10<sup>−6</sup> T = −1.3245 × 10<sup>−4</sup></span>.' },
      { label: 'Step 3 — Solve for T', body: '<span class="math">T = −1.3245 × 10<sup>−4</sup> / (1.0842 × 10<sup>−6</sup>) = <strong>−122.2 °C</strong></span>.' }
    ],
    answer: 'T = −122.2 °C (must be COOLED, not heated — see verification note)',
    verify: 'Draft-worksheet catch! At 30 °C the Cu ring is already 0.180565 m > 0.1804 m (sphere already passes through!). Because α_Cu > α_Fe, heating widens the gap further; exact fit occurs only upon cooling to −122.2 °C.'
  },
  {
    id: 'ws1-772', ws: 'WS1', origNum: '772', topic: 't2', difficulty: 'Standard',
    title: 'Brass Pendulum Clock Losing 16 Seconds per Day',
    courseSource: 'Simple Pendulum Period T = 2π√(L/g) + Linear Expansion',
    logicKey: 'Because T ∝ L^(1/2), small length expansion ΔL/L₀ = αΔT slows the period by ΔT_p/T₀ ≈ ½ α ΔT_temp, matching the fractional daily time loss.',
    statement: 'The pendulum of a clock consists of a small bob suspended from a light brass wire. The clock keeps perfect time at <strong>0 °C</strong>, but at <strong>20 °C</strong> it <strong>loses 16 s per day</strong>. Determine the coefficient of linear thermal expansion of brass.',
    givens: ['ΔT_temp = 20 °C', 'Daily loss Δt = 16 s', '1 day = 86,400 s'],
    steps: [
      { label: 'Step 1 — Relate fractional period change to length change', body: 'Since <span class="math">T = 2π√(L/g)</span>, at temperature <span class="math">T_temp</span>: <span class="math">T / T₀ = √(1 + αΔT_temp) ≈ 1 + ½ α ΔT_temp</span>. Thus each tick is longer by fractional error <span class="math">ΔT/T₀ ≈ ½ α ΔT_temp</span>.' },
      { label: 'Step 2 — Equate to fractional time lost per day', body: '<span class="math">½ α ΔT_temp = Δt / t_day = 16 / 86,400</span>.' },
      { label: 'Step 3 — Solve for α_brass', body: '<span class="math">α = 2 × 16 / (86,400 × 20) = 32 / 1,728,000 = <strong>1.85 × 10<sup>−5</sup> °C<sup>−1</sup></strong></span>.' }
    ],
    answer: 'α_brass = 1.85 × 10⁻⁵ °C⁻¹',
    verify: 'Standard textbook value for brass is 1.8–1.9 × 10⁻⁵ °C⁻¹ — exact physical match!'
  },
  {
    id: 'ws1-773', ws: 'WS1', origNum: '773', topic: 't2', difficulty: 'Challenge',
    title: 'Radii of Curvature of a Heated Bimetallic Strip',
    courseSource: 'Circular Arc Geometry (L = Rθ) + Differential Linear Expansion',
    logicKey: 'Both riveted strips bend into concentric circular arcs sharing the same central angle θ with radial separation d: L_st = R_st θ and L_Cu = (R_st + d)θ.',
    statement: 'A steel strip and a copper strip, each <strong>30 cm</strong> long, are riveted together to form a bimetal strip. At <strong>0 °C</strong> their centerlines are separated by <strong>4 mm</strong>. Given <span class="math">α_st = 1.1 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">α_Cu = 1.7 × 10<sup>−5</sup> °C<sup>−1</sup></span>, determine the <strong>radii of curvature</strong> of the strips at <strong>100 °C</strong>.',
    givens: ['L₀ = 30 cm', 'd = 4 mm = 0.004 m', 'ΔT = 100 °C', 'α_st = 1.1×10⁻⁵, α_Cu = 1.7×10⁻⁵ °C⁻¹'],
    steps: [
      { label: 'Step 1 — Concentric arc ratio', body: 'Copper expands more (<span class="math">α_Cu > α_st</span>), so copper forms the outer arc (<span class="math">R_Cu = R_st + d</span>) and steel forms the inner arc (<span class="math">R_st</span>), both subtending angle <span class="math">θ</span>:<br><span class="math">(R_st + d) / R_st = L_Cu / L_st = (1 + α_Cu ΔT) / (1 + α_st ΔT)</span>.' },
      { label: 'Step 2 — Solve for inner radius R_st', body: '<span class="math">d / R_st = (α_Cu − α_st)ΔT / (1 + α_st ΔT)</span><br><span class="math">R_st = d(1 + α_st ΔT) / [(α_Cu − α_st)ΔT] = 0.004(1.0011) / (0.6×10<sup>−5</sup> × 100) = <strong>6.674 m</strong></span>.' },
      { label: 'Step 3 — Outer radius R_Cu', body: '<span class="math">R_Cu = R_st + d = 6.674 + 0.004 = <strong>6.678 m</strong></span> (note: independent of strip length 30 cm!).' }
    ],
    answer: 'R_steel = 6.674 m · R_copper = 6.678 m',
    verify: 'Check subtended angle θ = L_st/R_st = 0.30033/6.674 = 0.0450 rad (2.58°); then R_Cu·θ = 6.678 × 0.0450 = 0.30051 m = 0.30(1 + 1.7×10⁻³). Exact!'
  },
  {
    id: 'ws1-774', ws: 'WS1', origNum: '774', topic: 't2', difficulty: 'Standard',
    title: '4 m Steel Pendulum: Length, Period & Stopwatch Sensitivity',
    courseSource: 'Simple Pendulum Formula + Linear Thermal Expansion',
    logicKey: 'Compute L(30 °C) = L₀(1 + αΔT), find ΔT_p ≈ ½ T₀ α ΔT_temp, and compare directly against the 0.01 s stopwatch precision.',
    statement: 'A pendulum is suspended from a thin steel wire. At <strong>10 °C</strong> the length is exactly <strong>4 m</strong>. Given <span class="math">α_st = 1.2 × 10<sup>−5</sup> °C<sup>−1</sup></span> and <span class="math">g = 9.81 m/s²</span>:<br><strong>a)</strong> Pendulum length at 30 °C?<br><strong>b)</strong> By how much does the oscillation period change?<br><strong>c)</strong> A stopwatch has accuracy <strong>0.01 s</strong>. Should thermal expansion be taken into account?',
    givens: ['L₀ = 4.0 m at 10 °C', 'T = 30 °C (ΔT = 20 °C)', 'α_st = 1.2 × 10⁻⁵ °C⁻¹', 'g = 9.81 m/s²'],
    steps: [
      { label: 'Step 1 — Part (a): New length', body: '<span class="math">L = L₀(1 + αΔT) = 4(1 + 1.2×10<sup>−5</sup> × 20) = 4(1.00024) = <strong>4.00096 m</strong></span> (<span class="math">ΔL = 0.96 mm</span>).' },
      { label: 'Step 2 — Part (b): Period change', body: 'Initial period: <span class="math">T₀ = 2π√(4 / 9.81) = 4.01213 s</span>.<br>Period shift: <span class="math">ΔT_p ≈ ½ T₀ α ΔT = ½ (4.01213)(2.4 × 10<sup>−4</sup>) = <strong>4.81 × 10<sup>−4</sup> s (0.48 ms)</strong></span>.' },
      { label: 'Step 3 — Part (c): Stopwatch accuracy check', body: 'Since <span class="math">0.00048 s ≪ 0.01 s</span> (about 20× smaller than the resolution), thermal expansion is <strong>negligible for measuring a single period</strong> (it only becomes detectable if timing ≥ 21 consecutive oscillations).' }
    ],
    answer: 'a) 4.00096 m · b) +0.000481 s (+0.48 ms) · c) No, negligible for 1 period (0.00048 s ≪ 0.01 s)',
    verify: 'Exact difference 2π√(4.00096/9.81) − 2π√(4/9.81) = 0.0004814 s — matches linearized formula to 4 digits!'
  }
);
