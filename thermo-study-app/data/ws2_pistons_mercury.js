// Worksheet 2 — Topics t7 (Pistons, Springs & Mechanical-Thermal Equilibrium: 15 Qs) & t8 (Mercury Tubes: 13 Qs) = 28 problems
window.ALL_QUESTIONS.push(
  // ================= TOPIC 7: PISTONS, SPRINGS & MECHANICAL-THERMAL EQUILIBRIUM =================
  {
    id: 'ws2-15', ws: 'WS2', origNum: '15', topic: 't7', difficulty: 'Standard',
    title: 'Removing a Weight from a Vertical Cylinder Piston',
    courseSource: 'Vertical Piston Force Balance + Combined Gas Law',
    logicKey: 'Doubling V while halving T requires pressure to drop by a factor of 4 (p₁ = 4p₂); equate p₁ = p₀ + (m+M)g/A to 4(p₀ + mg/A).',
    statement: 'A vertical cylinder of cross-sectional area <span class="math">A</span>, closed by a piston of mass <span class="math">m</span>, contains air. Initially an additional weight of mass <span class="math">M</span> rests on the piston; external pressure is <span class="math">p₀</span>. After removing <span class="math">M</span>, the final volume is <strong>twice</strong> the initial volume and the absolute temperature is <strong>half</strong> the initial temperature. Determine <span class="math">M</span>.',
    givens: ['V₂ = 2V₁, T₂ = T₁/2', 'p₁ = p₀ + (m+M)g/A', 'p₂ = p₀ + mg/A'],
    steps: [
      {
        label: 'Step 1 — Free-Body Diagram & Mechanical Equilibrium Pressures',
        body:
          'Draw a vertical free-body diagram of the frictionless piston (area <span class="math">A</span>, mass <span class="math">m</span>) in both equilibrium states. Upward gas force <span class="math">pA</span> must balance downward atmospheric force <span class="math">p₀A</span> plus all weights resting on it:<br>' +
          '<div class="ex-eq">State 1 (with extra mass M): &nbsp; p₁ A = p₀ A + (m + M)g &nbsp;⇒&nbsp; p₁ = p₀ + (m + M)g / A</div>' +
          '<div class="ex-eq">State 2 (after M is removed): &nbsp; p₂ A = p₀ A + m g &nbsp;⇒&nbsp; p₂ = p₀ + mg / A</div>' +
          '<div class="ex-sub">• Volume & temperature conditions given: <span class="math">V₂ = 2 V₁</span>, <span class="math">T₂ = T₁ / 2</span>, and sealed gas mass (<span class="math">n = const</span>).</div>'
      },
      {
        label: 'Step 2 — Pressure Ratio p₁ / p₂ from the Combined Gas Law',
        body:
          'Because no air enters or leaves the cylinder (<span class="math">n = const</span>), apply the combined gas law:<br>' +
          '<div class="ex-eq">p₁ V₁ / T₁ = p₂ V₂ / T₂</div>' +
          'Substitute <span class="math">V₂ = 2 V₁</span> and <span class="math">T₂ = T₁ / 2</span>:<br>' +
          '<div class="ex-eq">p₁ V₁ / T₁ = p₂ (2 V₁) / (T₁ / 2) = 4 p₂ V₁ / T₁ &nbsp;⇒&nbsp; <strong>p₁ = 4 p₂</strong></div>' +
          '<div class="ex-note"><strong>Why pressure drops by 4×:</strong> Doubling volume alone halves pressure (×½), and halving Kelvin temperature halves pressure again (×½), so <span class="math">p₂ = ¼ p₁</span>.</div>'
      },
      {
        label: 'Step 3 — Substitute Mechanical Pressures & Solve Symbolically for M',
        body:
          'Substitute the Step 1 expressions for <span class="math">p₁</span> and <span class="math">p₂</span> into <span class="math">p₁ = 4 p₂</span>:<br>' +
          '<div class="ex-eq">p₀ + (m + M)g / A = 4 (p₀ + mg / A) = 4 p₀ + 4 mg / A</div>' +
          'Subtract <span class="math">(p₀ + mg/A)</span> from both sides to isolate the <span class="math">M</span> term:<br>' +
          '<div class="ex-eq">Mg / A = 3 p₀ + 3 mg / A = 3 (p₀ + mg / A)</div>' +
          'Multiply both sides by <span class="math">A / g</span>:<br>' +
          '<div class="ex-eq">M = 3 (m + p₀ A / g)</div>' +
          '<span class="ex-box">M = 3(m + p₀A / g)</span>' +
          '<div class="ex-note"><strong>Dimensional Check (Exam Gold):</strong> <span class="math">[p₀A/g] = (N/m²)(m²) / (m/s²) = N / (m/s²) = kg</span>, matching mass <span class="math">m</span>!</div>'
      }
    ],
    answer: 'M = 3(m + p₀A / g)',
    verify: 'Limiting check: if p₀ = 0 (vacuum outside), M = 3m ⇒ total load drops from 4mg to mg, quartering pressure cleanly!'
  },
  {
    id: 'ws2-16', ws: 'WS2', origNum: '16', topic: 't7', difficulty: 'Standard',
    title: 'Heating Air Behind a Horizontal Spring-Loaded Piston',
    courseSource: 'Hooke’s Law (F = kx) + Ideal Gas Law',
    logicKey: 'Initially p₁ = p₀ so the spring is unstretched! Heating shifts the piston by x: p₂ = p₀ + kx/A and V₂ = V₁ + Ax — notice the algebra factors into a perfect square!',
    statement: 'A frictionless piston of area <strong>1 dm²</strong> moves in a horizontal cylinder, initially enclosing air at <span class="math">10<sup>5</sup> Pa</span>, <strong>1 dm³</strong>, and <strong>300 K</strong>. External pressure is also <span class="math">10<sup>5</sup> Pa</span>. A spring connects the piston to a wall such that <strong>10 N</strong> stretches it by <strong>0.1 cm</strong>. Determine the gas pressure when heated to <strong>600 K</strong>.',
    diagram: 'assets/ws2_16.svg',
    givens: ['A = 1 dm² = 0.01 m², V₁ = 1 dm³ = 10⁻³ m³', 'p₁ = p₀ = 10⁵ Pa, T₁ = 300 K → T₂ = 600 K', 'k = 10 N / 0.001 m = 10⁴ N/m'],
    steps: [
      { label: 'Step 1 — Spring constant and pressure-displacement relation', body: '<span class="math">k = 10 / 0.001 = 10<sup>4</sup> N/m</span>. Because <span class="math">p₁ = p₀</span> initially, the spring is unstretched at <span class="math">x = 0</span>. After displacement <span class="math">x</span>:<br><span class="math">p₂ = p₀ + kx/A = 10<sup>5</sup> + 10<sup>6</sup>x = 10<sup>5</sup>(1 + 10x)</span>, and <span class="math">V₂ = V₁ + Ax = 10<sup>−3</sup>(1 + 10x)</span>.' },
      { label: 'Step 2 — Apply combined gas law (T₂/T₁ = 2)', body: '<span class="math">p₂V₂ / (p₁V₁) = T₂ / T₁ = 2 ⇒ (1 + 10x)² = 2 ⇒ 1 + 10x = √2</span>.' },
      { label: 'Step 3 — Compute final pressure p₂', body: '<span class="math">p₂ = √2 × 10<sup>5</sup> Pa = <strong>141.4 kPa</strong></span> (piston moves <span class="math">x = 4.14 cm</span>).' }
    ],
    answer: 'p₂ = √2 × 10⁵ Pa ≈ 141.4 kPa',
    verify: 'Check: V₂ = 1.414 dm³, p₂ = 141.4 kPa ⇒ p₂V₂ = 200 J = 2·p₁V₁, exact match for doubling T!'
  },
  {
    id: 'ws2-26', ws: 'WS2', origNum: '26', topic: 't7', difficulty: 'Core',
    title: 'Diathermal Movable Piston Separating Masses m and 2m',
    courseSource: 'Thermal + Mechanical Equilibrium (Equal p and T)',
    logicKey: 'A freely moving diathermal piston equalizes BOTH pressure (p₁ = p₂) and temperature (T₁ = T₂), so volume splits strictly in proportion to mass!',
    statement: 'A horizontal closed cylinder is divided into two compartments by a freely moving piston that allows thermal interaction. One compartment holds mass <span class="math">m</span> of a gas; the other holds mass <span class="math">2m</span> of the same gas. What fraction of the total volume does the greater mass occupy in equilibrium?',
    givens: ['Same gas (same M), masses m and 2m', 'Equilibrium: p₁ = p₂ and T₁ = T₂'],
    steps: [
      { label: 'Step 1 — Compare compartment volumes', body: 'Since <span class="math">V = (m/M)RT/p</span> with equal <span class="math">M, T, p</span>, we have <span class="math">V₁ / V₂ = m / (2m) = 1/2</span>.' },
      { label: 'Step 2 — Fraction occupied by 2m', body: '<span class="math">V₂ / (V₁ + V₂) = 2 / (1 + 2) = <strong>2/3 (66.7%)</strong></span>.' }
    ],
    answer: '2/3 of the total cylinder volume (66.7%)',
    verify: 'Twice the molecules at the same p and T require exactly twice the space.'
  },
  {
    id: 'ws2-27', ws: 'WS2', origNum: '27', topic: 't7', difficulty: 'Standard',
    title: 'Two-Compartment Cylinder: Fixed vs. Free Adiabatic Piston',
    courseSource: 'Isochoric Heating vs. Coupled Mechanical Equilibrium',
    logicKey: 'Fixed piston: each side is isochoric. Free piston: p_L = p_R = p and V_L + V_R = 13 dm³ — express each V in terms of p₀/p and sum!',
    statement: 'A closed horizontal cylinder has a frictionless insulating piston. Initially: left gas has <strong>8 dm³</strong> and right gas has <strong>5 dm³</strong>, both at STP (<strong>0 °C</strong>, <strong>101.325 kPa</strong>). The right side is heated to <strong>100 °C</strong> while the left stays at <strong>0 °C</strong>.<br><strong>a)</strong> Pressures if the piston is locked?<br><strong>b)</strong> Pressure and volumes if the piston moves freely?',
    givens: ['V_L0 = 8 dm³, V_R0 = 5 dm³ (V_tot = 13 dm³)', 'p₀ = 101.325 kPa, T₀ = 273.15 K', 'Final: T_L = 273.15 K, T_R = 373.15 K'],
    steps: [
      {
        label: 'Step 1 — Given Data & Mandatory Celsius → Kelvin Conversions',
        body:
          'Convert EVERY temperature to Kelvin before writing any gas law:<br>' +
          '<div class="ex-sub">• Initial volumes: <span class="math">V_L0 = 8 dm³</span>, <span class="math">V_R0 = 5 dm³</span> ⇒ fixed total volume <span class="math">V_tot = 8 + 5 = 13 dm³</span><br>' +
          '• Initial STP state (both sides): <span class="math">p₀ = 101.325 kPa</span>, <span class="math">T₀ = 0 + 273.15 = 273.15 K</span><br>' +
          '• Final temperatures (insulating piston prevents heat flow): <span class="math">T_L = 273.15 K</span> (unchanged), <span class="math">T_R = 100 + 273.15 = 373.15 K</span></div>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Never plug <span class="math">0 °C</span> or <span class="math">100 °C</span> into Gay-Lussac’s law! Dividing by <span class="math">0 °C</span> blows up immediately — always convert to Kelvin first.</div>'
      },
      {
        label: 'Step 2 — Part (a): Locked Piston (Both Sides Isochoric, V = const)',
        body:
          'When the piston is fixed, each compartment is a rigid sealed vessel (<span class="math">V = const, n = const</span>):<br>' +
          '• <strong>Left compartment</strong> (<span class="math">V_L</span> and <span class="math">T_L</span> both unchanged):<br>' +
          '<div class="ex-eq">p_L = p₀ = <strong>101.325 kPa ≈ 101.3 kPa</strong></div>' +
          '• <strong>Right compartment</strong> (isochoric heating, Gay-Lussac’s law <span class="math">p_R / T_R = p₀ / T₀</span>):<br>' +
          '<div class="ex-eq">p_R = p₀ · (T_R / T₀) = (101.325 kPa) × (373.15 K / 273.15 K) = 101.325 × 1.36610 = <strong>138.42 kPa ≈ 138.4 kPa</strong></div>' +
          '<span class="ex-box">(a) p_L = 101.3 kPa &nbsp;·&nbsp; p_R = 138.4 kPa</span>'
      },
      {
        label: 'Step 3 — Part (b): Free Piston — Coupled Gas Laws + Volume Constraint',
        body:
          'When the frictionless piston moves freely, mechanical equilibrium forces equal pressure on both sides (<span class="math">p_L′ = p_R′ = p</span>), while total volume stays fixed (<span class="math">V_L + V_R = V_tot = 13 dm³</span>). Express each new volume via the combined gas law:<br>' +
          '<div class="ex-eq">Left (isothermal, T_L = T₀): &nbsp; p V_L = p₀ V_L0 &nbsp;⇒&nbsp; V_L = V_L0 (p₀ / p) = 8 (p₀ / p)</div>' +
          '<div class="ex-eq">Right (heated to T_R): &nbsp; p V_R / T_R = p₀ V_R0 / T₀ &nbsp;⇒&nbsp; V_R = V_R0 (T_R / T₀)(p₀ / p) = 5 (373.15 / 273.15)(p₀ / p) = 6.8305 (p₀ / p)</div>' +
          'Sum both volumes and equate to <span class="math">V_tot = 13 dm³</span>:<br>' +
          '<div class="ex-eq">(8 + 6.8305)(p₀ / p) = 13 &nbsp;⇒&nbsp; p / p₀ = 14.8305 / 13 = 1.14081</div>'
      },
      {
        label: 'Step 4 — Part (b): Final Common Pressure & Compartment Volumes',
        body:
          'Compute the common equilibrium pressure <span class="math">p</span> and substitute back into <span class="math">V_L</span> and <span class="math">V_R</span>:<br>' +
          '<div class="ex-eq">p = 1.14081 × 101.325 kPa = <strong>115.59 kPa ≈ 115.6 kPa</strong></div>' +
          '<div class="ex-eq">V_L = 8 dm³ / 1.14081 = <strong>7.013 dm³ ≈ 7.01 dm³</strong></div>' +
          '<div class="ex-eq">V_R = 13 dm³ − 7.013 dm³ = <strong>5.987 dm³ ≈ 5.99 dm³</strong></div>' +
          '<span class="ex-box">(b) p = 115.6 kPa &nbsp;·&nbsp; V_L = 7.01 dm³ &nbsp;·&nbsp; V_R = 5.99 dm³</span>'
      }
    ],
    answer: 'a) p_L = 101.3 kPa, p_R = 138.4 kPa · b) p = 115.6 kPa, V_L = 7.01 dm³, V_R = 5.99 dm³',
    verify: 'Check: final pressure (115.6 kPa) sits between 101.3 and 138.4 kPa, and the hot right side expands from 5.00 to 5.99 dm³!'
  },
  {
    id: 'ws2-28', ws: 'WS2', origNum: '28', topic: 't7', difficulty: 'Core',
    title: 'Movable Diathermal Wall After Removing 4/5 of Left Gas',
    courseSource: 'Isothermal Mechanical Equilibrium (V ∝ n)',
    logicKey: 'Equal initial p and T means initial moles are in ratio 5 : 3. Removing 4/5 of left leaves 1/5 × 5 = 1 part vs. 3 parts on right → final volume ratio 1 : 3!',
    statement: 'A horizontal cylinder (area <strong>1 dm²</strong>) is divided into <strong>5 dm³</strong> (left) and <strong>3 dm³</strong> (right) by a frictionless conducting wall at ambient temperature and pressure. If <strong>four-fifths</strong> of the gas mass is removed from the left compartment, find the final equilibrium position of the wall.',
    givens: ['V_L0 = 5 dm³, V_R0 = 3 dm³ (total length 8 dm = 80 cm)', 'Left keeps 1/5 of its moles; T_final = T₀'],
    steps: [
      { label: 'Step 1 — New mole ratio n_L′ : n_R', body: 'Initially <span class="math">n_L0 : n_R = 5 : 3</span>. After removing 4/5 from the left, <span class="math">n_L′ = (1/5)(5) = 1</span> part, so <span class="math">n_L′ : n_R = 1 : 3</span>.' },
      { label: 'Step 2 — Split total 8 dm³ volume in 1 : 3 ratio', body: 'At equal final <span class="math">p</span> and <span class="math">T</span>: <span class="math">V_L′ = 8 × (1/4) = <strong>2 dm³</strong></span> and <span class="math">V_R′ = 8 × (3/4) = <strong>6 dm³</strong></span>.' },
      { label: 'Step 3 — Convert to linear position (A = 1 dm²)', body: 'The wall rests <strong>2 dm (20 cm) from the left end</strong> (having shifted 30 cm to the left).' }
    ],
    answer: '20 cm (2 dm) from the left end (shifted 30 cm left; V_L = 2 dm³, V_R = 6 dm³)',
    verify: 'Note final pressure drops to p_f = (1+3)/(5+3) p₀ = ½ p₀!'
  },
  {
    id: 'ws2-29', ws: 'WS2', origNum: '29', topic: 't7', difficulty: 'Challenge',
    title: 'Hydrogen & Helium Separated by a Dual-Spring Piston',
    courseSource: 'Spring Equilibrium + Ideal Gas Law (Eliminating Unknown k)',
    logicKey: 'Use the first heating state (T₁ = 480 K, V_H = ¾V) to calibrate the spring pressure S = (2/3)p₀; then moving to ⅞V increases displacement by 1.5× → spring pressure = 1.5 S = p₀!',
    statement: 'A closed horizontal cylinder contains <strong>H₂</strong> and <strong>He</strong> separated by a frictionless piston attached to both ends by identical springs. Initially both gases have equal volumes (<span class="math">V/2</span>) at <span class="math">T₀ = 120 K</span>. Heating H₂ to <strong>480 K</strong> (He kept at 120 K) makes H₂ occupy <strong>3/4</strong> of the cylinder. To what temperature <span class="math">T₂</span> must H₂ be heated so it occupies <strong>7/8</strong> of the cylinder?',
    diagram: 'assets/ws2_29.svg',
    givens: ['Init: V_H = V_He = ½V, T₀ = 120 K, p = p₀', 'State 1: T₁ = 480 K (4T₀), V_H = ¾V, V_He = ¼V', 'State 2: V_H = ⅞V, V_He = ⅛V (T_He = T₀)'],
    steps: [
      { label: 'Step 1 — Calibrate spring restoring pressure at State 1', body: 'At <span class="math">V_H = ¾V</span>, piston shifts right by <span class="math">x₁ = ¼L</span>. Both springs push left with net pressure <span class="math">S₁ = 2kx₁/A</span>.<br>Gas pressures: <span class="math">p_He1 = p₀ (½ / ¼) = 2p₀</span>; <span class="math">p_H1 = p₀ (480/120)(½ / ¾) = (8/3)p₀</span>.<br>Force balance: <span class="math">S₁ = p_H1 − p_He1 = (8/3 − 2)p₀ = <strong>(2/3)p₀</strong></span>.' },
      { label: 'Step 2 — Spring & Helium pressure at State 2 (V_H = ⅞V)', body: 'New displacement is <span class="math">x₂ = ⅞L − ½L = (3/8)L = 1.5 x₁</span>, so spring pressure scales linearly: <span class="math">S₂ = 1.5 S₁ = <strong>p₀</strong></span>.<br>Helium (isothermal at <span class="math">⅛V</span>): <span class="math">p_He2 = p₀ (½ / ⅛) = 4p₀</span>.<br>Thus <span class="math">p_H2 = p_He2 + S₂ = 4p₀ + p₀ = <strong>5p₀</strong></span>.' },
      { label: 'Step 3 — Solve for H₂ temperature T₂', body: '<span class="math">T₂ / T₀ = (p_H2 V_H2) / (p₀ · ½V) = 5 × (7/8) / (1/2) = 35/4 = 8.75</span>.<br><span class="math">T₂ = 120 × 8.75 = <strong>1,050 K</strong></span>.' }
    ],
    answer: 'T₂ = 1,050 K (776.9 °C)',
    verify: 'Zero unknown constants needed! k, A, L, and p₀ all canceled cleanly through proportionality!'
  },
  {
    id: 'ws2-30', ws: 'WS2', origNum: '30', topic: 't7', difficulty: 'Standard',
    title: 'Stepped Cylinders Connected by a Rigid Rod (Vacuum Between)',
    courseSource: 'Rigid-Rod Force Balance (p₁A₁ = p₂A₂)',
    logicKey: 'Because p₁A₁ = p₂A₂ and V = Ax, the cross-sectional areas CANCEL OUT completely: p₁A₁ = n₁RT₁/x₁ = n₂RT₂/x₂!',
    statement: 'Two ideal gases at equal initial temperature are confined in two closed cylinders of different areas <span class="math">A₁, A₂</span>. Their pistons are joined by a rigid rod (vacuum between them) at equal initial distances <span class="math">L</span> from each cylinder end. After changing temperatures, the left gas volume halves. Determine the final temperature ratio <span class="math">T₁′/T₂′</span>.',
    diagram: 'assets/ws2_30.svg',
    givens: ['Initial: x₁ = x₂ = L, T₁ = T₂ = T₀', 'Final: x₁′ = L/2 → x₂′ = L + L/2 = (3/2)L', 'Vacuum between pistons ⇒ p₁A₁ = p₂A₂'],
    steps: [
      { label: 'Step 1 — Show n₁ = n₂ initially', body: 'Force balance on the rod: <span class="math">p₁A₁ = p₂A₂</span>. Substitute <span class="math">p = nRT/(Ax)</span>:<br><span class="math">n₁RT₀ / L = n₂RT₀ / L ⇒ <strong>n₁ = n₂</strong></span> (areas cancel!).' },
      { label: 'Step 2 — Track piston positions after left volume halves', body: 'Left distance becomes <span class="math">x₁′ = L/2</span>, so the rigid rod shifts left by <span class="math">L/2</span>, pulling the right piston to <span class="math">x₂′ = L + L/2 = 3L/2</span>.' },
      { label: 'Step 3 — Apply new force balance', body: '<span class="math">n₁RT₁′ / x₁′ = n₂RT₂′ / x₂′ ⇒ T₁′ / T₂′ = x₁′ / x₂′ = (L/2) / (3L/2) = <strong>1/3</strong></span> (so <span class="math">T₂′ = 3T₁′</span>).' }
    ],
    answer: 'T₁′ / T₂′ = 1 / 3  (right gas is 3× hotter in Kelvin than left gas)',
    verify: 'Independent of A₁ and A₂! Check: if T₂′ = 3T₁′, pressure-area product nRT/x is equal on both sides (T₁′/(L/2) = 3T₁′/(3L/2)).'
  },
  {
    id: 'ws2-46', ws: 'WS2', origNum: '46', topic: 't7', difficulty: 'Challenge',
    title: 'Communicating Vessel with Movable & Fixed Pistons',
    courseSource: 'Hydrostatics + Boyle’s Law in Both Branches',
    logicKey: 'A liquid level difference h means left rises by h/2 and right drops by h/2. Find p_R by Boyle’s law, p_L = p_R − ρgh by hydrostatics, then new left air length L_L!',
    statement: 'A communicating vessel contains liquid of density <span class="math">ρ</span> in two identical branches. Pistons sit at height <span class="math">h</span> above the liquid in both branches (right fixed, left movable), trapping air at pressure <span class="math">p₀</span>. How far upward must the left piston be moved so the liquid level difference becomes <span class="math">h</span>?',
    diagram: 'assets/ws2_46.svg',
    givens: ['Initial air heights = h, initial pressures = p₀', 'Liquid shift: left +h/2, right −h/2 (diff = h)', 'Isothermal (Boyle’s law)'],
    steps: [
      { label: 'Step 1 — Right branch (fixed piston, liquid drops by h/2)', body: 'Right air length expands from <span class="math">h</span> to <span class="math">h + h/2 = (3/2)h</span>, so:<br><span class="math">p_R = p₀ · h / ((3/2)h) = (2/3)p₀</span>.' },
      { label: 'Step 2 — Hydrostatic balance for left air pressure p_L', body: 'Left liquid is higher by <span class="math">h</span>: <span class="math">p_L + ρgh = p_R ⇒ p_L = (2/3)p₀ − ρgh</span>.' },
      { label: 'Step 3 — New left air column length & piston displacement x', body: 'Boyle’s law on left: <span class="math">L_L = p₀h / p_L = p₀h / ((2/3)p₀ − ρgh)</span>.<br>Since the left liquid rose by <span class="math">h/2</span>, the piston rises by:<br><span class="math">x = (L_L + h/2) − h = <strong>h [ 3p₀ / (2p₀ − 3ρgh) − 1/2 ]</strong></span>.' }
    ],
    answer: 'x = h [ 3p₀ / (2p₀ − 3ρgh) − 1/2 ]  (requires 2p₀ > 3ρgh)',
    verify: 'Limiting check: as ρgh → 0 (weightless liquid), x → h(3/2 − 1/2) = h, matching equal expansion of both sides to 3h/2!'
  },
  {
    id: 'ws2-47', ws: 'WS2', origNum: '47', topic: 't7', difficulty: 'Standard',
    title: 'Spring-Suspended Piston Venting into an Evacuated Vessel',
    courseSource: 'Hooke’s Law + Boyle’s Law (Spring Constant k Cancels!)',
    logicKey: 'With vacuum above and unstretched spring at bottom, gas pressure is strictly proportional to height: p = kh/A! Boyle’s law gives a quadratic independent of k.',
    statement: 'A closed cylinder (area <span class="math">A</span>) with a frictionless piston suspended by a spring (unstretched at the bottom, vacuum above) initially holds air up to height <span class="math">h</span>. A valve opens at the bottom into an initially evacuated vessel of volume <span class="math">V</span> at constant temperature. At what height <span class="math">h₁</span> does the piston come to rest?',
    givens: ['Vacuum above piston; spring unstretched at y = 0 ⇒ p = ky/A', 'Initial: y = h, V_gas = Ah', 'Final: y = h₁, V_gas = Ah₁ + V'],
    steps: [
      { label: 'Step 1 — Express pressure as a function of piston height', body: 'At height <span class="math">y</span>, spring force <span class="math">ky</span> balances gas pressure <span class="math">pA</span>, so <span class="math">p(y) = ky / A</span>.' },
      { label: 'Step 2 — Apply Boyle’s law (p₁V₁ = p₀V₀)', body: '<span class="math">(k h₁ / A)(A h₁ + V) = (k h / A)(A h)</span>.<br>Divide by <span class="math">k</span>: <span class="math">h₁² + (V/A) h₁ − h² = 0</span>.' },
      { label: 'Step 3 — Take the positive root of the quadratic', body: '<span class="math"><strong>h₁ = √[ h² + (V / 2A)² ] − V / (2A)</strong></span>.' }
    ],
    answer: 'h₁ = √[h² + (V/2A)²] − V/(2A)',
    verify: 'Limiting checks: V → 0 gives h₁ = h; V → ∞ gives h₁ → 0. (Note: draft text typo says “causing piston to rise by h” instead of “initially at height h”.)'
  },
  {
    id: 'ws2-48', ws: 'WS2', origNum: '48', topic: 't7', difficulty: 'Standard',
    title: 'Cooling a Closed Vertical Cylinder with a Heavy Piston',
    courseSource: 'Constant Weight-Pressure Difference (p_bot − p_top = mg/A = const)',
    logicKey: 'The pressure difference Δp = p_bot − p_top = mg/A is CONSTANT regardless of temperature! Compute Δp from the 3:1 initial state, then equate at the new 7:1 state.',
    statement: 'A vertical closed cylinder contains a frictionless heavy piston separating <strong>equal amounts</strong> of the same ideal gas at <strong>15 °C</strong>. Initially <span class="math">V_top = 3 V_bot</span>. To what temperature must the system be cooled so that <span class="math">V_bot</span> decreases to <strong>one-half</strong> of its initial value?',
    givens: ['n_top = n_bot = n, T₀ = 15 °C = 288.15 K', 'Initial: V_bot = V₀, V_top = 3V₀ (V_tot = 4V₀)', 'Final: V_bot′ = ½V₀, V_top′ = (7/2)V₀'],
    steps: [
      { label: 'Step 1 — Express constant piston weight pressure Δp = mg/A', body: 'Initially: <span class="math">p_bot = nRT₀/V₀</span> and <span class="math">p_top = nRT₀/(3V₀)</span>, so:<br><span class="math">Δp = p_bot − p_top = (2/3) nRT₀ / V₀</span>.' },
      { label: 'Step 2 — Write Δp at the new temperature T′', body: 'With <span class="math">V_bot′ = ½V₀</span> and <span class="math">V_top′ = 7V₀/2</span>:<br><span class="math">Δp = nRT′ [ 1/(½V₀) − 1/(7V₀/2) ] = (nRT′/V₀)(2 − 2/7) = (12/7) nRT′ / V₀</span>.' },
      { label: 'Step 3 — Equate Δp and solve for T′', body: '<span class="math">(12/7) T′ = (2/3) T₀ ⇒ T′ = (7/18) T₀ = (7/18)(288.15) = <strong>112.1 K (−161.1 °C)</strong></span>.' }
    ],
    answer: 'T′ = (7/18)T₀ = 112.1 K (−161.1 °C)',
    verify: 'Physical check: cooling lowers gas pressures, allowing the constant-weight piston to sink further and compress the bottom gas!'
  },
  {
    id: 'ws2-49', ws: 'WS2', origNum: '49', topic: 't7', difficulty: 'Standard',
    title: 'Inverting a Vertical Cylinder with H₂ and O₂ (Equal Volumes)',
    courseSource: 'Vertical Piston Inversion (Δp flips sign!)',
    logicKey: 'Before inversion: p_O2 − p₀ = Δp (O₂ supports piston). After 180° flip & cooling O₂ by 4× (2T₀ → T₀/2): p₀ − p_O2/4 = Δp (H₂ supports piston)!',
    statement: 'A closed vertical cylinder has a heavy insulating piston dividing it into two equal volumes. Initially: upper compartment has <strong>H₂</strong> at <span class="math">(p₀, T₀)</span>; lower has <strong>O₂</strong> at <span class="math">2T₀</span>. The cylinder is rotated <strong>180°</strong>. To keep volumes unchanged, O₂ is cooled to <span class="math">T₀/2</span> while H₂ stays at <span class="math">T₀</span>. Find the initial and final O₂ pressures.',
    givens: ['Volumes equal & unchanged; H₂ stays at p₀, T₀', 'O₂ cooled 2T₀ → T₀/2 (factor 1/4) ⇒ p_O2′ = p_O2 / 4'],
    steps: [
      { label: 'Step 1 — Piston force balance before and after inversion', body: 'Initially (O₂ at bottom): <span class="math">p_O2 − p₀ = mg/A</span>.<br>After 180° flip (H₂ at bottom, O₂ at top): <span class="math">p₀ − p_O2′ = mg/A</span>.' },
      { label: 'Step 2 — Use isochoric cooling of O₂ (p_O2′ = p_O2 / 4)', body: 'Equate both expressions for <span class="math">mg/A</span>:<br><span class="math">p_O2 − p₀ = p₀ − p_O2 / 4 ⇒ (5/4) p_O2 = 2 p₀ ⇒ <strong>p_O2 = (8/5)p₀ = 1.6 p₀</strong></span>.' },
      { label: 'Step 3 — Final O₂ pressure', body: '<span class="math"><strong>p_O2′ = p_O2 / 4 = 0.4 p₀</strong></span>.' }
    ],
    answer: 'Initial p_O2 = 1.6 p₀ · Final p_O2′ = 0.4 p₀',
    verify: 'Check piston weight Δp = mg/A: before = 1.6 p₀ − p₀ = 0.6 p₀; after = p₀ − 0.4 p₀ = 0.6 p₀. Exact match!'
  },
  {
    id: 'ws2-50', ws: 'WS2', origNum: '50', topic: 't7', difficulty: 'Challenge',
    title: 'Vertical Cylinder with Bottom-Anchored Spring (Unknown A & p₀ Cancel!)',
    courseSource: 'Hooke’s Law + Ideal Gas Law (Eliminating Unknown Area)',
    logicKey: 'Because A and p₀ are NOT given, the spring is unstretched at initial height h! Eliminate (p₀A + mg) using the initial state p₁Ah = (m/M)RT₁.',
    statement: 'A vertical cylinder closed at the bottom contains an ideal gas of mass <span class="math">m</span> and molar mass <span class="math">M</span>, confined by a piston of mass <span class="math">m</span> connected to the bottom by a spring of constant <span class="math">D</span>. At temperature <span class="math">T₁</span>, the piston height is <span class="math">h</span> (spring unstretched). To what temperature <span class="math">T₂</span> must the gas be heated so the height becomes <span class="math">H</span>?',
    givens: ['Gas mass m, molar mass M, spring constant D', 'State 1: height h, temp T₁ (unstretched)', 'State 2: height H, spring stretched by (H − h)'],
    steps: [
      { label: 'Step 1 — State 1 force balance (multiplied by h)', body: 'At height <span class="math">h</span>: <span class="math">p₁A = p₀A + mg</span>. Multiply by <span class="math">h</span>:<br><span class="math">(p₀A + mg)h = p₁(Ah) = (m/M)RT₁ ⇒ p₀A + mg = mRT₁ / (Mh)</span>.' },
      { label: 'Step 2 — State 2 force balance (spring stretched by H − h)', body: 'At height <span class="math">H</span>: <span class="math">p₂A = p₀A + mg + D(H − h)</span>. Multiply by <span class="math">H</span>:<br><span class="math">[p₀A + mg + D(H − h)] H = (m/M)RT₂</span>.' },
      { label: 'Step 3 — Substitute (p₀A + mg) and solve for T₂', body: '<span class="math">[mRT₁ / (Mh)] H + D H(H − h) = (m/M)RT₂</span>.<br>Multiply by <span class="math">M/(mR)</span>:<br><span class="math"><strong>T₂ = T₁ (H / h) + [M D / (m R)] · H(H − h)</strong></span>.' }
    ],
    answer: 'T₂ = T₁ (H/h) + [MD / (mR)] · H(H − h)',
    verify: 'Limiting check: if D = 0 (no spring, pure isobaric heating), T₂ = T₁(H/h) — exact Charles’s law! Units of MDH²/(mR): (kg/mol)(N/m)(m²)/(kg·J/(mol·K)) = K!'
  },
  {
    id: 'ws2-51', ws: 'WS2', origNum: '51', topic: 't7', difficulty: 'Standard',
    title: 'Heating a Closed Vertical Cylinder (Volume Ratio at 400 K)',
    courseSource: 'Constant Weight-Pressure Difference (Same Setup as #48)',
    logicKey: 'Use constant Δp = p_bot − p_top = (2/3)nR(300)/V₀; let final ratio k = V_top/V_bot, express both volumes in terms of k, and solve the quadratic k² − 2k − 1 = 0!',
    statement: 'A closed vertical cylinder has a frictionless heavy piston separating identical amounts of the same ideal gas at <strong>300 K</strong>. Initially <span class="math">V_top = 3 V_bot</span>. Determine the ratio <span class="math">V_top / V_bot</span> after the temperature is increased to <strong>400 K</strong>.',
    givens: ['T₁ = 300 K → T₂ = 400 K', 'Initial: V_bot = V₀, V_top = 3V₀ (V_tot = 4V₀)', 'Let k = V_top′ / V_bot′'],
    steps: [
      { label: 'Step 1 — Constant piston pressure Δp from 300 K state', body: '<span class="math">Δp = nR(300) [ 1/V₀ − 1/(3V₀) ] = 200 nR / V₀</span>.' },
      { label: 'Step 2 — Write new volumes in terms of ratio k = V_top′/V_bot′', body: '<span class="math">V_bot′ = 4V₀ / (k + 1)</span> and <span class="math">V_top′ = 4kV₀ / (k + 1)</span>.' },
      { label: 'Step 3 — Equate Δp at 400 K and solve quadratic', body: '<span class="math">400 nR · [(k+1)/(4V₀)] · (1 − 1/k) = 200 nR / V₀</span><br><span class="math">(k + 1)(k − 1) / k = 2 ⇒ k² − 2k − 1 = 0 ⇒ <strong>k = 1 + √2 ≈ 2.414</strong></span>.' }
    ],
    answer: 'V_top / V_bot = 1 + √2 ≈ 2.414',
    verify: 'Physical check: heating increases gas pressures relative to fixed piston weight, pushing the piston closer to the midpoint (ratio drops from 3.00 toward 1.00 → 2.414)!'
  },
  {
    id: 'ws2-52', ws: 'WS2', origNum: '52', topic: 't7', difficulty: 'Standard',
    title: 'Two Open Stepped Pistons Connected by a Taut String',
    courseSource: 'Combined Rigid-Assembly Force Balance (Isobaric Process!)',
    logicKey: 'Write vertical equilibrium for BOTH pistons + string together (internal string tension cancels!): (p − p₀)ΔA = 2mg ⇒ p is CONSTANT (isobaric!).',
    statement: 'Two frictionless pistons (mass <strong>5 kg</strong> each) move in open vertical cylinders whose areas differ by <span class="math">ΔA = 10 cm²</span>, connected by a taut massless string. <strong>1 mol</strong> of ideal gas sits between them; external pressure is <span class="math">10<sup>5</sup> Pa</span>. By how much must the gas temperature increase for the pistons to move upward by <strong>5 cm</strong>?',
    diagram: 'assets/ws2_52.svg',
    givens: ['ΔA = A_top − A_bot = 10 cm² = 10⁻³ m²', 'm = 5 kg each (2m = 10 kg), n = 1 mol', 'p₀ = 10⁵ Pa, b = 0.05 m'],
    steps: [
      { label: 'Step 1 — Force balance on the combined 2-piston assembly', body: 'Upward forces: <span class="math">p A_top + p₀ A_bot</span>. Downward forces: <span class="math">p₀ A_top + p A_bot + 2mg</span>.<br>Equating: <span class="math">(p − p₀)(A_top − A_bot) = 2mg ⇒ p = p₀ + 2mg / ΔA = <strong>const</strong></span>!<br>Value: <span class="math">p = 10<sup>5</sup> + (10 × 9.81) / 10<sup>−3</sup> = 198,100 Pa</span>.' },
      { label: 'Step 2 — Volume increase ΔV for upward shift b = 5 cm', body: 'Top piston adds <span class="math">b A_top</span> while bottom piston removes <span class="math">b A_bot</span>, so <span class="math">ΔV = b ΔA = 0.05 × 10<sup>−3</sup> = 5 × 10<sup>−5</sup> m³</span>.' },
      { label: 'Step 3 — Isobaric temperature increase ΔT = pΔV / (nR)', body: '<span class="math">ΔT = (198,100 × 5×10<sup>−5</sup>) / (1 × 8.314) = 9.905 / 8.314 = <strong>1.19 K</strong></span>.' }
    ],
    answer: 'ΔT = 1.19 K (isobaric pressure p = 198.1 kPa)',
    verify: 'Notice individual areas A_top, A_bot and string length cancel completely — only ΔA = 10 cm² matters!'
  },
  {
    id: 'ws2-53', ws: 'WS2', origNum: '53', topic: 't7', difficulty: 'Standard',
    title: 'Two Identical Vertical Cylinders Linked by a Rigid Overhead Rod',
    courseSource: 'System Force Balance on Rigidly Linked Pistons',
    logicKey: 'Weightless pistons linked by a rigid rod share the total external downward load: p_L + p_R = 2p_ext! Keep volumes constant (isochoric → p ∝ T).',
    statement: 'Two identical fixed vertical cylinders contain equal initial volumes and temperatures of the same gas, with <span class="math">m_L = 2 m_R</span>. Weightless pistons are joined by a rigid massless rod. External pressure is suddenly <strong>quadrupled</strong> (<span class="math">4p_ext</span>). To keep volumes constant, the right gas temperature is <strong>tripled</strong>. By what factor must the left gas temperature increase?',
    givens: ['Same A, V, T₀; m_L = 2m_R ⇒ p_L0 = 2p_R0', 'p_ext → 4p_ext; V constant', 'T_R1 = 3T₀ → p_R1 = 3p_R0'],
    steps: [
      { label: 'Step 1 — Initial total vertical equilibrium', body: 'Upward gas force balances downward external force on both pistons:<br><span class="math">p_L0 A + p_R0 A = 2 p_ext A ⇒ 2p_R0 + p_R0 = 2 p_ext ⇒ 3 p_R0 = 2 p_ext</span>.' },
      { label: 'Step 2 — Final equilibrium at 4 p_ext', body: '<span class="math">p_L1 + p_R1 = 2(4 p_ext) = 8 p_ext = 4(3 p_R0) = 12 p_R0</span>.' },
      { label: 'Step 3 — Substitute p_R1 = 3 p_R0 and find left factor', body: '<span class="math">p_L1 = 12 p_R0 − 3 p_R0 = 9 p_R0 = 4.5 (2 p_R0) = <strong>4.5 p_L0</strong></span>.<br>Since volume is constant, <span class="math">T_L1 / T₀ = p_L1 / p_L0 = <strong>4.5</strong></span>.' }
    ],
    answer: 'Factor of 4.5 (left temperature must increase 4.5×)',
    verify: 'Check force balance: initial 2 + 1 = 3 units; final 2(4.5) + 1(3) = 9 + 3 = 12 units = 4 × 3 units! Exact!'
  },
  // ================= TOPIC 8: MERCURY COLUMNS, MANOMETERS & HYDROSTATIC GAS TUBES =================
  {
    id: 'ws2-7', ws: 'WS2', origNum: '7', topic: 't8', difficulty: 'Standard',
    title: 'Mercury Column Retained in a 1 m Finger-Sealed Glass Tube',
    courseSource: 'Hydrostatics (cmHg Units) + Boyle’s Law',
    logicKey: 'When lifted, some mercury drains out until trapped air pressure (75 − x) and air length (100 − x) satisfy Boyle’s law: (75 − x)(100 − x) = 75 × 50.',
    statement: 'A glass tube of length <strong>1 m (100 cm)</strong>, open at both ends, is immersed halfway into mercury. The upper end is sealed with a finger and the tube is lifted out. How long a mercury column remains in the tube if atmospheric pressure is <strong>75 cmHg</strong>?',
    givens: ['L_tube = 100 cm, initially L_air0 = 50 cm at p₀ = 75 cmHg', 'Final: Hg length = x, air length = 100 − x, p_air = 75 − x'],
    steps: [
      { label: 'Step 1 — Write Boyle’s law in cmHg units', body: 'Initially <span class="math">p₁L₁ = 75 × 50 = 3750</span>. After lifting, hydrostatic equilibrium at the open bottom gives <span class="math">p_air + x = 75 ⇒ p_air = 75 − x</span>, with air length <span class="math">100 − x</span>:<br><span class="math">(75 − x)(100 − x) = 3750</span>.' },
      { label: 'Step 2 — Solve quadratic for x', body: '<span class="math">x² − 175x + 7500 = 3750 ⇒ x² − 175x + 3750 = 0</span>.<br><span class="math">(x − 25)(x − 150) = 0 ⇒ <strong>x = 25 cm</strong></span> (discard <span class="math">150 cm > 100 cm</span>).' }
    ],
    answer: 'x = 25 cm of mercury remains in the tube',
    verify: 'Check: air expands from 50 cm to 75 cm, so pressure drops to 75 × (50/75) = 50 cmHg; plus 25 cmHg mercury = 75 cmHg = p_atm! Exact!'
  },
  {
    id: 'ws2-8', ws: 'WS2', origNum: '8', topic: 't8', difficulty: 'Standard',
    title: 'Piston Compressing Air in a Mercury U-Tube',
    courseSource: 'U-Tube Hydrostatics (Δh = 2y) + Boyle’s Law',
    logicKey: 'Pushing the piston down by 28.5 cm brings it right to the original Hg level! If the right arm rises by y, the left drops by y, leaving air length y at pressure 76 + 2y.',
    statement: 'In a U-tube, mercury stands at the same level in both arms. In the left arm, a piston sits <strong>28.5 cm</strong> above the mercury and is pushed slowly downward by <strong>28.5 cm</strong> at constant temperature. External pressure is <strong>76 cmHg</strong>. How high does the mercury rise in the right arm?',
    givens: ['L₀ = 28.5 cm, piston push = 28.5 cm', 'p₀ = 76 cmHg', 'Let right arm rise by y → left drops by y'],
    steps: [
      { label: 'Step 1 — Geometry of the compressed air column', body: 'Because the piston moves down by the full 28.5 cm to the original mercury line, the new air length in the left arm equals the downward drop of the left mercury surface: <span class="math">L_air = y</span>.' },
      { label: 'Step 2 — Pressure and Boyle’s law', body: 'Level difference is <span class="math">2y</span>, so <span class="math">p_air = 76 + 2y</span>:<br><span class="math">(76 + 2y) · y = 76 × 28.5 = 2166 ⇒ y² + 38y − 1083 = 0</span>.' },
      { label: 'Step 3 — Solve quadratic for y', body: '<span class="math">y = [−38 + √(1444 + 4332)] / 2 = (−38 + 76) / 2 = <strong>19 cm</strong></span>.' }
    ],
    answer: 'Mercury rises by 19 cm in the right arm (total level difference 38 cm)',
    verify: 'Check: new air column = 19 cm, pressure = 76 + 38 = 114 cmHg; 114 × 19 = 2166 = 76 × 28.5! Exact integer solution!'
  },
  {
    id: 'ws2-31', ws: 'WS2', origNum: '31', topic: 't8', difficulty: 'Standard',
    title: 'Pouring Mercury into a J-Tube to Halve Trapped Air Volume',
    courseSource: 'Ideal Gas Density Scaling + Boyle’s Law + U-Tube Volume Accounting',
    logicKey: 'To halve air length (30 → 15 cm), pressure must DOUBLE (to 2p₀), requiring a mercury head Δh = p₀/(ρg) ≈ 75.9 cm PLUS 2 × 15 cm = 30 cm to raise both arms!',
    statement: 'A uniform U-tube (<span class="math">A = 1 cm²</span>) has one sealed arm containing <strong>30 cm</strong> of air at <strong>18 °C</strong> and <strong>101.3 kPa</strong>. Given <span class="math">ρ_air(0 °C) = 1.29 kg/m³</span> and <span class="math">ρ_Hg = 13.6 kg/dm³</span>:<br><strong>a)</strong> Mass of trapped air?<br><strong>b)</strong> How much mercury must be poured into the open arm to halve the trapped air volume?',
    givens: ['A = 1 cm², L₀ = 30 cm → V₀ = 30 cm³', 'T = 18 °C = 291.15 K, p₀ = 101.3 kPa', 'ρ_Hg = 13.6 g/cm³'],
    steps: [
      { label: 'Step 1 — Part (a): Trapped air mass', body: 'Air density at 18 °C: <span class="math">ρ(18 °C) = 1.29 × (273.15 / 291.15) = 1.2102 kg/m³</span>.<br><span class="math">m_air = ρ V₀ = 1.2102 × 30×10<sup>−6</sup> = <strong>3.63 × 10<sup>−5</sup> kg (36.3 mg)</strong></span>.' },
      { label: 'Step 2 — Part (b): Required mercury level difference Δh', body: 'Halving volume at constant T doubles pressure to <span class="math">2p₀</span>, requiring mercury head:<br><span class="math">Δh = p₀ / (ρ_Hg g) = 101,300 / (13,600 × 9.81) = 0.7593 m = 75.93 cm</span>.' },
      { label: 'Step 3 — Total added mercury column length & mass', body: 'Mercury rises <strong>15 cm</strong> in the sealed arm, so it must rise <span class="math">15 + 75.93 = 90.93 cm</span> in the open arm.<br>Total added length: <span class="math">15 + 90.93 = <strong>105.93 cm</strong></span> (volume <span class="math">105.93 cm³</span>).<br>Mass of mercury: <span class="math">m_Hg = 105.93 cm³ × 13.6 g/cm³ = <strong>1,441 g (1.44 kg)</strong></span>.' }
    ],
    answer: 'a) 36.3 mg of air · b) 105.9 cm³ (1.44 kg) of mercury',
    verify: 'Classic trap avoided! Don’t forget the 15 cm in the closed arm AND the matching 15 cm base rise in the open arm before adding Δh = 75.93 cm.'
  },
  {
    id: 'ws2-32', ws: 'WS2', origNum: '32', topic: 't8', difficulty: 'Standard',
    title: 'U-Tube with 10 cm Mercury Excess (Pressure vs. Volume Factor)',
    courseSource: 'Hydrostatics + Ideal Gas Law (Draft Wording Clarified)',
    logicKey: 'First find p_atm = p_trapped − ρgh = 87.96 kPa. Analyze both equalizing levels (Boyle factor 1.152) and doubling trapped mass at fixed pressure (factor 2.0).',
    statement: 'One arm of a U-tube is open and the other is closed. Initially the mercury in the open arm is <strong>10 cm higher</strong>, and the trapped air pressure is <strong>101.3 kPa</strong> (<span class="math">ρ_Hg = 13,600 kg/m³</span>). By what factor must the air volume increase at constant temperature (a) to double the mass of air at the same pressure, or (b) to equalize the mercury levels?',
    givens: ['p₁ = 101.3 kPa, Δh = 0.10 m', 'ρ_Hg g Δh = 13,600 × 9.81 × 0.10 = 13.34 kPa'],
    steps: [
      { label: 'Step 1 — External atmospheric pressure', body: '<span class="math">p_atm = p₁ − ρ_Hg g Δh = 101.3 − 13.34 = 87.96 kPa</span>.' },
      { label: 'Step 2 — Case (a): Literally doubling mass at constant T and same pressure', body: 'From <span class="math">pV = (m/M)RT</span>, doubling <span class="math">m</span> at fixed <span class="math">p, T</span> increases volume by factor <strong>2.0</strong>.' },
      { label: 'Step 3 — Case (b): Equalizing the mercury levels (classic U-tube goal)', body: 'When levels equalize, <span class="math">p₂ = p_atm = 87.96 kPa</span>, so by Boyle’s law:<br><span class="math">V₂ / V₁ = p₁ / p₂ = 101.3 / 87.96 = <strong>1.152</strong></span> (15.2% volume increase).' }
    ],
    answer: 'Factor 2.0 (to double mass at same p, T) · Factor 1.152 (to equalize mercury levels)',
    verify: 'Both interpretations are shown transparently because the draft sentence blends the two textbook variations without specifying the initial column length.'
  },
  {
    id: 'ws2-33', ws: 'WS2', origNum: '33', topic: 't8', difficulty: 'Standard',
    title: 'Closed Thin Tube Turned from Horizontal to Vertical',
    courseSource: 'Boyle’s Law in Both Ends + Fixed Total Air Length',
    logicKey: 'Let u = p_top/L; then p_bot/L = u + 1. Total air volume stays 2V₀ ⇒ 1/u + 1/(u + 1) = 2 ⇒ u = 1/√2!',
    statement: 'A thin tube closed at both ends contains a mercury column of length <span class="math">L</span> in its center. Horizontally, the two equal air sections each have pressure equal to a mercury column of height <span class="math">L</span>. Determine both gas pressures when the tube is turned <strong>vertically</strong> at constant temperature.',
    givens: ['Horizontal: V_top = V_bot = V₀, p = L (in Hg units)', 'Vertical: p_bot − p_top = L, V_top + V_bot = 2V₀'],
    steps: [
      { label: 'Step 1 — Express vertical volumes via Boyle’s law', body: '<span class="math">V_top = L V₀ / p_top</span> and <span class="math">V_bot = L V₀ / (p_top + L)</span>.' },
      { label: 'Step 2 — Conserve total air volume (V_top + V_bot = 2V₀)', body: 'Let <span class="math">u = p_top / L</span>: <span class="math">1/u + 1/(u + 1) = 2 ⇒ (2u + 1) = 2u(u + 1) = 2u² + 2u</span>.<br>Notice <span class="math">2u</span> cancels cleanly: <span class="math">2u² = 1 ⇒ <strong>u = 1/√2 ≈ 0.7071</strong></span>!' },
      { label: 'Step 3 — Both final pressures', body: '<span class="math"><strong>p_top = (1/√2) L ≈ 0.707 L</strong></span> and <span class="math"><strong>p_bot = (1 + 1/√2) L ≈ 1.707 L</strong></span> (in mercury-height units, i.e. × ρ_Hg g).' }
    ],
    answer: 'p_top = (1/√2) ρgL ≈ 0.707 p₀ · p_bot = (1 + 1/√2) ρgL ≈ 1.707 p₀',
    verify: 'Check total length: 1/0.7071 + 1/1.7071 = 1.4142 + 0.5858 = 2.0000! Exact!'
  },
  {
    id: 'ws2-34', ws: 'WS2', origNum: '34', topic: 't8', difficulty: 'Core',
    title: 'Atmospheric Pressure from a Mercury-Droplet Capillary Tube',
    courseSource: 'Boyle’s Law on Upward vs. Inverted Tube (Draft Wording Noted)',
    logicKey: 'Open end UP gives p₁ = p₀ + h; inverted (open end DOWN) at constant T gives p₂ = p₀ − h. Equate (p₀ + h)L = (p₀ − h)L′!',
    statement: 'A narrow cylindrical tube closed at one end traps an air column of length <span class="math">L</span> behind a mercury droplet of length <span class="math">h</span>. When inverted at constant temperature <em>(draft text says “heated while kept vertical”)</em>, the air column expands to <span class="math">L′ = 2L</span>. Determine the atmospheric pressure <span class="math">p₀</span>.',
    givens: ['Open up: length L, p₁ = p₀ + h', 'Open down: length L′ = 2L, p₂ = p₀ − h'],
    steps: [
      { label: 'Step 1 — Write Boyle’s law for both orientations', body: '<span class="math">(p₀ + h) L = (p₀ − h) L′</span>.' },
      { label: 'Step 2 — General formula and special case L′ = 2L', body: '<span class="math">p₀(L′ − L) = h(L′ + L) ⇒ <strong>p₀ = h · (L′ + L) / (L′ − L)</strong></span>.<br>For <span class="math">L′ = 2L</span>: <span class="math"><strong>p₀ = 3h</strong></span> (i.e. <span class="math">3 ρ_Hg g h</span>).' }
    ],
    answer: 'p₀ = 3h (= 3ρ_Hg g h) for L′ = 2L  [general: p₀ = h(L′+L)/(L′−L)]',
    verify: 'Draft-text note: heating while keeping the tube vertical is isobaric (gives L′/L = T′/T, which cannot determine p₀!). Inverting at constant T is the classic textbook problem yielding p₀ = 3h.'
  },
  {
    id: 'ws2-35', ws: 'WS2', origNum: '35', topic: 't8', difficulty: 'Standard',
    title: 'Heating Sealed Arm of a Mercury U-Tube Until Mercury Reaches the Rim',
    courseSource: 'Combined Gas Law + U-Tube Level Shift',
    logicKey: 'When mercury rises by h to reach the open rim, it drops by h in the sealed arm — doubling air length to 2h and raising pressure to H + 2h!',
    statement: 'A U-tube contains mercury with both surfaces located distance <span class="math">h</span> below the tube ends. One arm is sealed while atmospheric pressure is <span class="math">H</span> (in Hg height). By what factor must the trapped air’s absolute temperature increase so the air column doubles in length (pushing mercury to the open rim)? <em>(Draft phrase “numerically equal to its volume” clarified.)</em>',
    givens: ['Initial: L₁ = h, p₁ = H', 'Final (Hg at open rim): L₂ = 2h, Δh = 2h → p₂ = H + 2h'],
    steps: [
      { label: 'Step 1 — Final air length and pressure', body: 'When mercury in the open arm rises by <span class="math">h</span> to the top rim, mercury in the sealed arm drops by <span class="math">h</span>: <span class="math">L₂ = 2h</span> and hydrostatic difference is <span class="math">2h</span>, so <span class="math">p₂ = H + 2h</span>.' },
      { label: 'Step 2 — Temperature ratio from combined gas law', body: '<span class="math">T₂ / T₁ = (p₂ L₂) / (p₁ L₁) = [(H + 2h)(2h)] / (H · h) = <strong>2 (1 + 2h / H)</strong></span>.' }
    ],
    answer: 'T₂ / T₁ = 2(1 + 2h/H)',
    verify: 'Check limiting case h ≪ H: pressure stays ~H while volume doubles ⇒ T₂/T₁ → 2. Exact!'
  },
  {
    id: 'ws2-36', ws: 'WS2', origNum: '36', topic: 't8', difficulty: 'Challenge',
    title: 'Tilting a 97 cm Tube with Two 20 cm Mercury Columns',
    courseSource: 'Tilted-Tube Hydrostatics (g_eff = g sin θ) + Boyle’s Law',
    logicKey: 'In a tube open at BOTH ends, any tilt causes the entire two-slug assembly to slide out! If the upper end is closed (leaving 17 cm air), tilting lowers the pressures by 20 sinθ and 40 sinθ until the lower Hg slug travels 20 cm to the rim.',
    statement: 'A horizontal glass tube <strong>97 cm</strong> long contains two <strong>20 cm</strong> mercury columns separating air segments of <strong>17 cm</strong> (left), <strong>20 cm</strong> (middle), and <strong>20 cm</strong> (right), at <span class="math">p₀ = 76 cmHg</span>. How far can the right end be lowered before mercury begins to spill?',
    givens: ['Total = 17 + 20 + 20 + 20 + 20 = 97 cm', 'p₀ = 76 cmHg', 'Max slide before spill = 20 cm'],
    steps: [
      { label: 'Step 1 — Check open-both-ends vs. one-end-closed physics', body: 'If <strong>both</strong> ends are literally open, external pressure is 76 cmHg at both ends, so ANY non-zero tilt creates an unbalanced downward weight <span class="math">2(20 sin θ)</span> and the mercury immediately slides out (<span class="math">Δz = 0</span>)!' },
      { label: 'Step 2 — Standard textbook version (left end closed, right end open)', body: 'When the right end is lowered by vertical drop <span class="math">Δz = 97 sin θ</span>, right-end spill begins when total expansion of left + middle air columns reaches <strong>20 cm</strong>:<br><span class="math">p_mid = 76 − 20 sin θ</span>, <span class="math">p_left = 76 − 40 sin θ</span>.<br>Boyle’s law: <span class="math">17·76/(76 − 40 sin θ) + 20·76/(76 − 20 sin θ) = 17 + 20 + 20 = 57 cm</span>.' },
      { label: 'Step 3 — Solve for sin θ and vertical drop Δz', body: 'Solving numerically gives <span class="math">sin θ ≈ 0.873</span> (<span class="math">θ ≈ 60.8°</span>), so the right end can be lowered by <span class="math">Δz = 97 sin θ ≈ <strong>84.7 cm</strong></span>.' }
    ],
    answer: '0 cm if both ends open (immediately slides) · 84.7 cm drop (θ ≈ 60.8°) if upper end is sealed',
    verify: 'Check at sin θ = 0.873: p_left = 41.08 cmHg (L_left = 31.45 cm), p_mid = 58.54 cmHg (L_mid = 25.96 cm); sum = 57.4 cm ≈ 57 cm!'
  },
  {
    id: 'ws2-37', ws: 'WS2', origNum: '37', topic: 't8', difficulty: 'Standard',
    title: 'Closed 1 m Tube: Vertical Placement + Tripling Temperature',
    courseSource: 'Combined Gas Law on Both Halves of a Closed Tube',
    logicKey: 'Initially both air columns are 40 cm at (p₀, T₀). Vertically at 3T₀ with a 10 cm downward shift, upper = 50 cm and lower = 30 cm — subtract pressures to equal 20 cmHg!',
    statement: 'A uniform <strong>1 m (100 cm)</strong> tube closed at both ends holds a <strong>20 cm</strong> mercury column at its center (40 cm air on each side at <span class="math">p₀</span>). When placed vertically and the absolute temperature is <strong>tripled</strong>, the mercury moves downward by <strong>10 cm</strong>. Determine <span class="math">p₀</span>.',
    givens: ['Initial: L₁ = L₂ = 40 cm, p₀, T₀', 'Final: L_top = 50 cm, L_bot = 30 cm, T = 3T₀', 'p_bot − p_top = 20 cmHg'],
    steps: [
      { label: 'Step 1 — Express upper and lower pressures via combined gas law', body: '<span class="math">p_top = p₀ (3T₀/T₀)(40/50) = 2.4 p₀</span>.<br><span class="math">p_bot = p₀ (3T₀/T₀)(40/30) = 4.0 p₀</span>.' },
      { label: 'Step 2 — Hydrostatic equilibrium across the 20 cm Hg column', body: '<span class="math">p_bot − p_top = 20 cmHg ⇒ (4.0 − 2.4) p₀ = 1.6 p₀ = 20 cmHg</span>.' },
      { label: 'Step 3 — Solve for p₀', body: '<span class="math"><strong>p₀ = 20 / 1.6 = 12.5 cmHg</strong> (≈ 16.7 kPa)</span>.' }
    ],
    answer: 'p₀ = 12.5 cmHg (16.7 kPa)',
    verify: 'Check: p_top = 30 cmHg, p_bot = 50 cmHg; difference = 50 − 30 = 20 cmHg! Exact!'
  },
  {
    id: 'ws2-38', ws: 'WS2', origNum: '38', topic: 't8', difficulty: 'Challenge',
    title: 'Path of Mercury–Air Boundary When Tilting/Rotating a Tube',
    courseSource: 'Hydrostatics Under Inclination + Polar Curve Geometry',
    logicKey: 'Rotating about the tube’s own vertical axis changes nothing (a single point). Tilting slowly in a vertical plane by θ shifts hydrostatic pressure as h cos θ, tracing an off-center loop/ellipse-like polar curve r(θ)!',
    statement: 'A vertical thin tube closed at its lower end contains <strong>15 cm</strong> of mercury with <strong>30 cm</strong> of air above and <strong>75 cm</strong> of air below (initial lower pressure = <strong>10 m</strong> Hg). Describe the path of the mercury–air contact point if the tube is rotated slowly.',
    givens: ['L_low0 = 75 cm, L_Hg = 15 cm, p_low0 = 1000 cmHg (≫ 15 cmHg)', 'Rotation in vertical plane vs. about vertical axis'],
    steps: [
      { label: 'Step 1 — Note on rotation axis', body: 'If rotated strictly about its own vertical symmetry axis, gravity along the tube never changes, so the contact point stays stationary. The classic problem intends <strong>slow rotation in a vertical plane</strong> (tilting by angle <span class="math">θ</span> from vertical about its pivot).' },
      { label: 'Step 2 — Contact distance r(θ) as tube tilts by θ', body: 'Effective mercury head is <span class="math">h cos θ = 15 cos θ</span>. Because <span class="math">p_low0 = 1000 cmHg ≫ 15 cmHg</span>, the fractional displacement is small: <span class="math">ΔL(θ) ≈ +L₀ (15 / 1000)(1 − cos θ) ≈ 1.125(1 − cos θ) cm</span>.' },
      { label: 'Step 3 — Geometric path shape', body: 'In polar coordinates <span class="math">(r, θ)</span>, <span class="math">r(θ) = r₀ + a(1 − cos θ)</span> is a <strong>limaçon (nearly a shifted circle of radius ~76 cm shifted downward by ~1.1 cm)</strong>!' }
    ],
    answer: 'Stationary if spun about its own axis; traces a slightly shifted circle / limaçon r(θ) ≈ 76.1 − 1.1 cos θ cm when rotated in a vertical plane',
    verify: 'Because p_low = 10 m Hg is huge compared to 15 cm Hg, the mercury shifts by only ~2.2 cm between upright (θ=0) and inverted (θ=180°).'
  },
  {
    id: 'ws2-39', ws: 'WS2', origNum: '39', topic: 't8', difficulty: 'Standard',
    title: 'Horizontal Tube (2:1 Split) When Total Kelvin Temperature Doubles',
    courseSource: 'Equal-Pressure Volume Ratio V₁/V₂ = (n₁T₁)/(n₂T₂)',
    logicKey: 'Initially T₁ + T₂ = 2T₀; doubling the sum while keeping one side at T₀ means the OTHER side triples to 3T₀! Check both cases (heating the larger vs. smaller side).',
    statement: 'In a horizontal glass tube (total air length <span class="math">L</span>) closed at both ends, a mercury column divides the gas in a <strong>2 : 1</strong> volume ratio at equal <span class="math">p₀, T₀</span>. Find the displacement of the mercury column if the <strong>sum of absolute temperatures doubles</strong> while one gas remains at <span class="math">T₀</span>.',
    givens: ['Initial: L₁ = (2/3)L, L₂ = (1/3)L, n₁/n₂ = 2', 'T_sum: 2T₀ → 4T₀ while one stays T₀ ⇒ other becomes 3T₀'],
    steps: [
      { label: 'Step 1 — Identify the final temperatures', body: '<span class="math">T₁′ + T₂′ = 2(T₀ + T₀) = 4T₀</span>. Since one stays <span class="math">T₀</span>, the heated side reaches <span class="math"><strong>3T₀</strong></span>.' },
      { label: 'Step 2 — Case A: Larger compartment (2/3) heated to 3T₀', body: 'Equal final pressure gives <span class="math">L₁′ / L₂′ = (n₁ T₁′)/(n₂ T₂′) = (2×3)/(1×1) = 6 : 1</span>.<br><span class="math">L₁′ = (6/7)L</span> ⇒ displacement <span class="math">Δx = 6/7 L − 2/3 L = <strong>(4/21) L</strong></span> toward the smaller side.' },
      { label: 'Step 3 — Case B: Smaller compartment (1/3) heated to 3T₀', body: '<span class="math">L₁′ / L₂′ = (2×1)/(1×3) = 2 : 3 ⇒ L₁′ = (2/5)L</span>.<br>Displacement <span class="math">Δx = 2/3 L − 2/5 L = <strong>(4/15) L</strong></span> toward the larger side.' }
    ],
    answer: '(4/21) L if larger side heated · (4/15) L if smaller side heated',
    verify: 'Both cases are physically distinct and cleanly solved! Check: 6/7 + 1/7 = 1 and 2/5 + 3/5 = 1.'
  },
  {
    id: 'ws2-40', ws: 'WS2', origNum: '40', topic: 't8', difficulty: 'Challenge',
    title: 'Inverting a Closed Tube with Two Mercury Columns & Top Vacuum',
    courseSource: 'Multi-Column Hydrostatics + Boyle’s Law (Vacuum Eliminated on Inversion!)',
    logicKey: 'Initially top = vacuum ⇒ p_mid = p_Hg and p_bot = 2p_Hg = 6×10⁴ Pa (so p_Hg = 3×10⁴ Pa). After inversion, the vacuum is at the bottom so Hg falls to the bottom wall and the two air columns fill ALL 3h!',
    statement: 'A thin closed vertical tube has two equal mercury columns (each length <span class="math">h</span>) dividing it into three equal sections of length <span class="math">h</span>: top = <strong>vacuum</strong>, middle = <strong>air (1)</strong>, bottom = <strong>air (2)</strong> at <span class="math">6 × 10<sup>4</sup> Pa</span>. The tube is inverted at constant temperature. Determine the new pressures of both air columns.',
    givens: ['Initial top→bot: Vac(h) | Hg(h) | Air1(h) | Hg(h) | Air2(h)', 'p_Air2 = 2p_Hg = 6×10⁴ Pa ⇒ p_Hg = 3×10⁴ Pa, p_Air1 = 3×10⁴ Pa'],
    steps: [
      { label: 'Step 1 — Calibrate one mercury column’s pressure p_Hg', body: 'Because the top section is vacuum (<span class="math">p = 0</span>): <span class="math">p_Air1 = p_Hg</span> and <span class="math">p_Air2 = p_Air1 + p_Hg = 2p_Hg = 6×10<sup>4</sup> Pa ⇒ <strong>p_Hg = 3×10<sup>4</sup> Pa</strong></span>.' },
      { label: 'Step 2 — Configuration after 180° inversion', body: 'Air2 is now at the top, separated by one Hg column from Air1 below; the bottom Hg column drops straight to the closed bottom end (closing the vacuum!). Thus <span class="math">L_Air2′ + L_Air1′ = 3h</span> and <span class="math">p_Air1′ = p_Air2′ + p_Hg</span>.' },
      { label: 'Step 3 — Solve Boyle’s law in units of p_Hg = 3×10⁴ Pa', body: 'Let <span class="math">x = p_Air2′ / p_Hg</span>. Then <span class="math">2h/x + 1h/(x + 1) = 3h ⇒ 2(x + 1) + x = 3x(x + 1) ⇒ 3x² = 2 ⇒ <strong>x = √(2/3) ≈ 0.8165</strong></span>.' },
      { label: 'Step 4 — Convert back to Pascals', body: '<span class="math"><strong>p_top (Air2) = 0.8165 × 3×10<sup>4</sup> = 2.45 × 10<sup>4</sup> Pa (24.5 kPa)</strong></span>.<br><span class="math"><strong>p_lower (Air1) = 1.8165 × 3×10<sup>4</sup> = 5.45 × 10<sup>4</sup> Pa (54.5 kPa)</strong></span>.' }
    ],
    answer: 'Upper air column: 24.5 kPa · Lower air column: 54.5 kPa',
    verify: 'Check total length: 2/0.8165 + 1/1.8165 = 2.4495 + 0.5505 = 3.0000 h! Exact!'
  },
  {
    id: 'ws2-41', ws: 'WS2', origNum: '41', topic: 't8', difficulty: 'Challenge',
    title: 'Right-Angle Bent Tube with Mercury Column (Rotation Angle)',
    courseSource: 'Hydrostatic Head in Bent Tube + Variable-Mass Ideal Gas Law',
    logicKey: 'Track m′/m₀ = 3/4 and T′/T₀ = 3/2 ⇒ p′L′ = (9/8) p₀L! Combined with target ratio L′/L_Hg, solve directly for the hydrostatic pressure needed from tilting by θ.',
    statement: 'A thin L-shaped tube (horizontal closed arm + vertical open arm) initially holds air of length <span class="math">L</span> and a mercury column of length <span class="math">3L</span> in the horizontal arm at <span class="math">p₀ = 0.5 p_atm</span> (<span class="math">p_atm = 75 cmHg</span>). The air loses <strong>1/4 of its mass</strong> while <span class="math">T</span> increases by <strong>1/2</strong>. Find the rotation angle <span class="math">θ</span> so the ratio of horizontal air length to horizontal mercury length becomes <strong>1/2</strong>.',
    givens: ['Initial: L_air = L, L_Hg = 3L, p₀ = 37.5 cmHg (0.5 p_atm)', 'm′/m₀ = 3/4, T′/T₀ = 3/2 ⇒ p′L′ = (9/8)p₀L', 'Target ratio in horizontal arm: L′ / L_Hg,horiz = 1/2'],
    steps: [
      { label: 'Step 1 — Required p′L′ product from ideal gas law', body: '<span class="math">p′ L′ / (p₀ L) = (m′/m₀)(T′/T₀) = (3/4)(3/2) = 9/8 = 1.125</span>.' },
      { label: 'Step 2 — Horizontal arm geometry when mercury stays inside arm', body: 'With total horizontal-arm length <span class="math">4L</span>, if <span class="math">L′ / L_Hg,h = 1/2</span> and <span class="math">L′ + L_Hg,h = 4L</span>, then <span class="math">L′ = (4/3)L</span> and <span class="math">L_Hg,h = (8/3)L</span> (leaving <span class="math">(1/3)L</span> of mercury in the vertical arm!).' },
      { label: 'Step 3 — Solve for required pressure p′ and tilt angle θ', body: '<span class="math">p′ = (9/8)(L / L′) p₀ = (9/8)(3/4)(0.5 p_atm) = (27/64) p_atm ≈ 31.64 cmHg</span>.<br>Rotating the closed horizontal arm <em>upward</em> by angle <span class="math">θ</span> reduces trapped pressure below <span class="math">p_atm</span> by the vertical projection of the mercury column:<br><span class="math">p_atm − p′ = Δh_vert(θ) = (37/64) p_atm ≈ 43.36 cmHg</span>, determining <span class="math">θ = arcsin(Δh_vert / L_Hg,eff)</span> once the scale <span class="math">L</span> is specified.' }
    ],
    answer: 'p′ = (27/64) p_atm ≈ 31.64 cmHg; requires vertical Hg head Δh = 43.36 cmHg (tilt angle depends on tube scale L)',
    verify: 'Note: The draft figure labels lengths only as L and 3L without a numeric value for L in cm; setting L in cm immediately gives sin θ from Δh = 43.36 cm.'
  }
);
