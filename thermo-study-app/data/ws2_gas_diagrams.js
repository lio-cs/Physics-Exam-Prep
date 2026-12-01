// Worksheet 2 — Topics t5 (Ideal Gas, Mixing & Connected Vessels: 17 Qs) & t6 (Diagrams: 8 Qs) = 25 problems
window.ALL_QUESTIONS.push(
  // ================= TOPIC 5: IDEAL GAS LAW, MIXING & CONNECTED VESSELS =================
  {
    id: 'ws2-1', ws: 'WS2', origNum: '1', topic: 't5', difficulty: 'Core',
    title: 'Temperature of 2 g of Nitrogen Gas',
    courseSource: 'Week 12.pdf (Ideal Gas Equation pV = (m/M)RT)',
    logicKey: 'Nitrogen gas is diatomic N₂ (M = 28 g/mol). Convert V to m³ and p to Pa, then solve T = pVM/(mR).',
    statement: 'What is the temperature of <strong>2 g of nitrogen</strong> (N₂) if its volume is <strong>820 cm³</strong> and its pressure is <strong>202.6 kPa</strong>?',
    givens: ['m = 2 g, M(N₂) = 28 g/mol', 'V = 820 cm³ = 8.20 × 10⁻⁴ m³', 'p = 202.6 kPa = 2.026 × 10⁵ Pa', 'R = 8.314 J/(mol·K)'],
    steps: [
      {
        label: 'Step 1 — Given Data & Mandatory SI Unit Conversions',
        body:
          'When using <span class="math">R = 8.314 J/(mol·K)</span> inside the ideal gas law, EVERY quantity must be converted to strict SI (Pa, m³, mol, K):<br>' +
          '<div class="ex-sub">• Mass of nitrogen gas: <span class="math">m = 2 g</span><br>' +
          '• Molar mass of <strong>diatomic</strong> nitrogen (<span class="math">N₂</span>): <span class="math">M = 2 × 14 = 28 g/mol</span> (note: <span class="math">m/M</span> works in <span class="math">g / (g/mol) = mol</span> directly!)<br>' +
          '• Volume: <span class="math">V = 820 cm³ = 820 × 10<sup>−6</sup> m³ = 8.20 × 10<sup>−4</sup> m³</span><br>' +
          '• Pressure: <span class="math">p = 202.6 kPa = 202.6 × 10<sup>3</sup> Pa = 2.026 × 10<sup>5</sup> Pa</span><br>' +
          '• Universal gas constant: <span class="math">R = 8.314 J/(mol·K)</span></div>' +
          '<div class="ex-note"><strong>Exam Trap #1 & #2:</strong> (1) Nitrogen gas is <strong>N₂</strong> (<span class="math">28 g/mol</span>), NOT atomic N (<span class="math">14 g/mol</span>). (2) Remember <span class="math">1 cm³ = 10<sup>−6</sup> m³</span> (NOT <span class="math">10<sup>−2</sup></span> or <span class="math">10<sup>−3</sup></span>!).</div>'
      },
      {
        label: 'Step 2 — Governing Equation & Symbolic Rearrangement',
        body:
          'Write the ideal gas equation of state and isolate <span class="math">T</span> symbolically before substituting numbers:<br>' +
          '<div class="ex-eq">p V = n R T = (m / M) R T &nbsp;⇒&nbsp; T = (p · V · M) / (m · R)</div>'
      },
      {
        label: 'Step 3 — Step-by-Step Numerical Substitution & Unit Verification',
        body:
          '1. Compute number of moles <span class="math">n = m / M</span>:<br>' +
          '<div class="ex-eq">n = (2 g) / (28 g/mol) = 1/14 mol = 0.071429 mol</div>' +
          '2. Compute numerator <span class="math">p V</span> (units: <span class="math">Pa · m³ = (N/m²)·m³ = N·m = J</span>):<br>' +
          '<div class="ex-eq">p V = (2.026 × 10<sup>5</sup> Pa)(8.20 × 10<sup>−4</sup> m³) = 166.132 J</div>' +
          '3. Compute denominator <span class="math">n R</span> (units: <span class="math">mol · J/(mol·K) = J/K</span>) and divide:<br>' +
          '<div class="ex-eq">T = (166.132 J) / [(0.071429 mol)(8.314 J/(mol·K))] = 166.132 / 0.59386 K = <strong>279.75 K</strong></div>' +
          'Convert to Celsius as a bonus check: <span class="math">t = 279.75 − 273.15 = <strong>6.6 °C</strong></span>.<br>' +
          '<span class="ex-box">T = 279.8 K (6.6 °C)</span>'
      }
    ],
    answer: 'T = 279.8 K (6.6 °C)',
    verify: 'Check with 2 atm ≈ 202.6 kPa: 1/14 mol at STP occupies 22.4/14 = 1.60 L; at 2 atm it occupies ~0.80 L (800 cm³). Since V = 820 cm³ is slightly larger, T should be slightly above 273 K → 280 K!'
  },
  {
    id: 'ws2-2', ws: 'WS2', origNum: '2', topic: 't5', difficulty: 'Core',
    title: 'Density of Carbon Dioxide at 20 °C and 100 kPa',
    courseSource: 'Sample Midterm Q4 (M_CO2 = 44 g/mol) & Ideal Gas Density Law',
    logicKey: 'Rewrite pV = (m/M)RT as ρ = m/V = pM/(RT) using M in kg/mol (0.044 kg/mol).',
    statement: 'What is the density of <strong>carbon dioxide</strong> (CO₂) at a temperature of <strong>20 °C</strong> and a pressure of <strong>100 kPa</strong>?',
    givens: ['M(CO₂) = 12 + 2×16 = 44 g/mol = 0.044 kg/mol', 'T = 20 + 273.15 = 293.15 K', 'p = 100 kPa = 10⁵ Pa'],
    steps: [
      {
        label: 'Step 1 — Given Data, Molar Mass of CO₂ & SI Conversions',
        body:
          'Convert all parameters to consistent SI units (kg/mol, Pa, K):<br>' +
          '<div class="ex-sub">• Molar mass of carbon dioxide (<span class="math">CO₂</span>): <span class="math">M = 12 + 2(16) = 44 g/mol = <strong>0.044 kg/mol</strong></span><br>' +
          '• Pressure: <span class="math">p = 100 kPa = 1.00 × 10<sup>5</sup> Pa</span><br>' +
          '• Absolute temperature: <span class="math">T = 20 °C + 273.15 = 293.15 K</span> <i>(293 K with 273 offset)</i><br>' +
          '• Universal gas constant: <span class="math">R = 8.314 J/(mol·K)</span></div>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Because <span class="math">R</span> is in Joules (<span class="math">kg·m²/s²</span>), you MUST convert <span class="math">M = 44 g/mol</span> to <span class="math">0.044 kg/mol</span> to obtain density directly in <span class="math">kg/m³</span>! (If you leave <span class="math">M = 44 g/mol</span>, the result comes out in <span class="math">g/m³</span>, i.e., 1000× larger.)</div>'
      },
      {
        label: 'Step 2 — Derive the Ideal-Gas Density Equation Symbolically',
        body:
          'Start from the ideal gas law and divide both sides by volume <span class="math">V</span> to form density <span class="math">ρ = m / V</span>:<br>' +
          '<div class="ex-eq">p V = (m / M) R T &nbsp;⇒&nbsp; p M = (m / V) R T = ρ R T &nbsp;⇒&nbsp; <strong>ρ = (p · M) / (R · T)</strong></div>'
      },
      {
        label: 'Step 3 — Numerical Substitution with Unit Cancellation',
        body:
          'Substitute SI values:<br>' +
          '<div class="ex-eq">ρ = [(1.00 × 10<sup>5</sup> Pa)(0.044 kg/mol)] / [(8.314 J/(mol·K))(293.15 K)]</div>' +
          '<div class="ex-eq">ρ = (4,400 Pa·kg/mol) / (2,437.25 J/mol) = <strong>1.8053 kg/m³ ≈ 1.805 kg/m³</strong></div>' +
          'Unit check: <span class="math">(Pa·kg/mol)/(J/mol) = (N/m² · kg)/(N·m) = kg/m³</span> (and <span class="math">1.805 kg/m³ = 1.805 g/dm³ = 1.805 g/L</span>).<br>' +
          '<span class="ex-box">ρ = 1.805 kg/m³ (1.81 g/L)</span>'
      }
    ],
    answer: 'ρ = 1.805 kg/m³ (1.81 g/L)',
    verify: 'CO₂ (M = 44) is ~1.52× denser than air (M ≈ 29, ρ ≈ 1.19 kg/m³): 1.52 × 1.19 = 1.81 kg/m³!'
  },
  {
    id: 'ws2-3', ws: 'WS2', origNum: '3', topic: 't5', difficulty: 'Core',
    title: 'Identifying a Gas from Its Density (Molar Mass)',
    courseSource: 'Ideal Gas Density Law M = ρRT / p',
    logicKey: 'Convert ρ from g/cm³ to kg/m³ (×1000), convert T to Kelvin, and solve M = ρRT/p.',
    statement: 'Determine the <strong>molar mass</strong> of a gas whose density is <span class="math">3.4 × 10<sup>−4</sup> g/cm³</span> at a temperature of <strong>10 °C</strong> and a pressure of <span class="math">2 × 10<sup>5</sup> Pa</span>.',
    givens: ['ρ = 3.4 × 10⁻⁴ g/cm³ = 0.34 kg/m³', 'T = 10 + 273.15 = 283.15 K', 'p = 2 × 10⁵ Pa'],
    steps: [
      { label: 'Step 1 — Convert density to SI', body: '<span class="math">1 g/cm³ = 1000 kg/m³ ⇒ ρ = 0.34 kg/m³</span>.' },
      { label: 'Step 2 — Solve M = ρRT / p', body: '<span class="math">M = (0.34 × 8.314 × 283.15) / (2 × 10<sup>5</sup>) = 800.4 / 200,000 = 0.004002 kg/mol = <strong>4.00 g/mol</strong></span> (Helium!).' }
    ],
    answer: 'M = 4.00 g/mol (Helium, He)',
    verify: 'Exact integer molar mass M = 4 g/mol confirms helium!'
  },
  {
    id: 'ws2-4', ws: 'WS2', origNum: '4', topic: 't5', difficulty: 'Core',
    title: 'Three-Stage Process: Finding Final Pressure Directly',
    courseSource: 'Week 12.pdf (State Function pV/T = const)',
    logicKey: 'Because n is constant and pV/T is a STATE FUNCTION, intermediate volume V₂ cancels completely — compare initial and final states directly!',
    statement: 'A gas at <strong>400 K</strong>, <span class="math">10<sup>5</sup> Pa</span>, and <strong>2 dm³</strong> is first compressed isothermally to volume <span class="math">V₂</span>, then cooled to <strong>200 K</strong> at constant pressure, and finally expanded isothermally at 200 K until its volume reaches <strong>1 dm³</strong>. Determine the final pressure.',
    givens: ['Initial: T₁ = 400 K, p₁ = 10⁵ Pa, V₁ = 2 dm³', 'Final: T_f = 200 K, V_f = 1 dm³', 'n = const'],
    steps: [
      {
        label: 'Step 1 — Identify Initial State, Final State & Fixed-Mass Condition',
        body:
          'List the initial (state 1) and final (state 4) parameters explicitly:<br>' +
          '<div class="ex-sub">• Initial state 1: <span class="math">T₁ = 400 K</span>, <span class="math">p₁ = 10<sup>5</sup> Pa</span>, <span class="math">V₁ = 2 dm³</span><br>' +
          '• Final state 4: <span class="math">T_f = 200 K</span>, <span class="math">V_f = 1 dm³</span>, <span class="math">p_f = ?</span><br>' +
          '• Fixed gas amount: <span class="math">n = const</span> throughout all three stages.</div>' +
          '<strong>Key Physical Principle (State Function):</strong> For a closed ideal gas (<span class="math">n = const</span>), the quantity <span class="math">pV / T = nR</span> depends <em>only</em> on the state, NOT on the path taken or any unknown intermediate volume <span class="math">V₂</span>!'
      },
      {
        label: 'Step 2 — Governing Equation & Symbolic Formula for p_f',
        body:
          'Equate the combined gas law directly between the initial and final states:<br>' +
          '<div class="ex-eq">p₁ V₁ / T₁ = p_f V_f / T_f &nbsp;⇒&nbsp; p_f = p₁ · (V₁ / V_f) · (T_f / T₁)</div>' +
          '<div class="ex-note"><strong>Why cm³ / dm³ don’t need converting here:</strong> Because <span class="math">V₁ / V_f</span> is a pure ratio, <span class="math">dm³</span> cancels cleanly — as long as BOTH volumes use the same unit and BOTH temperatures are in <strong>Kelvin</strong>!</div>'
      },
      {
        label: 'Step 3 — Numerical Substitution & Intermediate-Path Verification',
        body:
          'Substitute the initial and final values:<br>' +
          '<div class="ex-eq">p_f = (10<sup>5</sup> Pa) × (2 dm³ / 1 dm³) × (200 K / 400 K) = 10<sup>5</sup> Pa × 2 × (1/2) = <strong>10<sup>5</sup> Pa</strong></div>' +
          '<span class="ex-box">p_f = 10⁵ Pa (100 kPa)</span>' +
          '<div class="ex-sub"><strong>Leg-by-leg algebra proof that V₂ cancels:</strong><br>' +
          '• 1→2 (I.T. at 400 K): <span class="math">p₂ = p₁(2/V₂)</span><br>' +
          '• 2→3 (I.B. cooling 400→200 K): <span class="math">V₃ = V₂(200/400) = V₂/2</span>, <span class="math">p₃ = p₂</span><br>' +
          '• 3→4 (I.T. at 200 K to 1 dm³): <span class="math">p_f = p₃(V₃/1) = p₁(2/V₂)(V₂/2) = p₁ = 10<sup>5</sup> Pa</span> ✓</div>'
      }
    ],
    answer: 'p_final = 10⁵ Pa (100 kPa)',
    verify: 'Step-by-step check: p₂ = 10⁵(2/V₂); cooling at const p halves V to V₃ = V₂/2; final isotherm gives p_f = p₂(V₃/1) = 10⁵(2/V₂)(V₂/2) = 10⁵ Pa. V₂ cancels!'
  },
  {
    id: 'ws2-5', ws: 'WS2', origNum: '5', topic: 't5', difficulty: 'Core',
    title: 'Density of Helium at Standard Conditions (STP)',
    courseSource: 'Ideal Gas Density Law at STP (0 °C, 101.325 kPa)',
    logicKey: 'At STP (T₀ = 273.15 K, p₀ = 101.325 kPa), 1 mol occupies V_m = 22.414 dm³, so ρ = M / V_m = p₀M/(RT₀).',
    statement: 'Determine the density of <strong>helium</strong> (He, <span class="math">M = 4 g/mol</span>) at standard conditions (<strong>0 °C</strong>, <strong>101.325 kPa</strong>).',
    givens: ['M(He) = 4.00 g/mol = 0.004 kg/mol', 'T₀ = 273.15 K', 'p₀ = 101,325 Pa'],
    steps: [
      { label: 'Step 1 — Apply ρ = p₀M / (RT₀)', body: '<span class="math">ρ = (101,325 × 0.004) / (8.314 × 273.15) = 405.3 / 2271.0 = <strong>0.1785 kg/m³</strong></span> (0.1785 g/L).' }
    ],
    answer: 'ρ_He = 0.1785 kg/m³',
    verify: 'Shortcut check: 4 g / 22.414 L = 0.1785 g/L = 0.1785 kg/m³!'
  },
  {
    id: 'ws2-6', ws: 'WS2', origNum: '6', topic: 't5', difficulty: 'Standard',
    title: 'Proof: Deriving Boyle’s Law from the Two Gay-Lussac Laws',
    courseSource: 'Week 12.pdf (Gas Law Relationships)',
    logicKey: 'Connect two states at the same temperature (p₁, V₁, T) and (p₂, V₂, T) via an intermediate state (p₂, V₁, T′) using one isochoric leg and one isobaric leg.',
    statement: 'Prove that <strong>Boyle’s law</strong> (<span class="math">p₁V₁ = p₂V₂</span> at constant <span class="math">T</span>) can be derived from the <strong>two Gay-Lussac laws</strong> (isobaric <span class="math">V/T = const</span> and isochoric <span class="math">p/T = const</span>).',
    givens: ['Start: (p₁, V₁, T)', 'End: (p₂, V₂, T)', 'Laws: p/T = const (at const V) and V/T = const (at const p)'],
    steps: [
      { label: 'Step 1 — Choose an auxiliary intermediate state (p₂, V₁, T′)', body: 'Move from <span class="math">(p₁, V₁, T)</span> to <span class="math">(p₂, V₁, T′)</span> at constant volume <span class="math">V₁</span> (2nd Gay-Lussac / isochoric law):<br><span class="math">p₁ / T = p₂ / T′ ⇒ T′ = T (p₂ / p₁)</span>.' },
      { label: 'Step 2 — Move from intermediate state to final state at constant pressure', body: 'Move from <span class="math">(p₂, V₁, T′)</span> to <span class="math">(p₂, V₂, T)</span> at constant pressure <span class="math">p₂</span> (1st Gay-Lussac / isobaric law):<br><span class="math">V₁ / T′ = V₂ / T</span>.' },
      { label: 'Step 3 — Eliminate T′', body: 'Substitute <span class="math">T′ = T(p₂/p₁)</span> into Step 2:<br><span class="math">V₁ / [T(p₂/p₁)] = V₂ / T ⇒ p₁V₁ / (p₂ T) = V₂ / T ⇒ <strong>p₁V₁ = p₂V₂</strong></span>. Q.E.D.' }
    ],
    answer: 'Proven via intermediate state (p₂, V₁, T′): p₁V₁ = p₂V₂',
    verify: 'Works identically if you take the isobaric step first to (p₁, V₂, T″) and then the isochoric step!'
  },
  {
    id: 'ws2-9', ws: 'WS2', origNum: '9', topic: 't5', difficulty: 'Core',
    title: 'Releasing Gas from a Closed Vessel at Constant Temperature',
    courseSource: 'Ideal Gas Law with Variable Mass (p ∝ m at const V, T)',
    logicKey: 'At constant V and T, pressure is directly proportional to remaining mass: m₂/m₁ = p₂/p₁.',
    statement: 'A closed vessel contains <strong>10 kg</strong> of an ideal gas at a pressure of <span class="math">10<sup>5</sup> Pa</span>. What mass of gas must be released at constant temperature to reduce the pressure to <span class="math">2.5 × 10<sup>4</sup> Pa</span>?',
    givens: ['m₁ = 10 kg, p₁ = 10⁵ Pa', 'p₂ = 2.5 × 10⁴ Pa', 'V, T = const'],
    steps: [
      { label: 'Step 1 — Remaining mass fraction', body: 'From <span class="math">pV = (m/M)RT</span> at constant <span class="math">V, T</span>: <span class="math">m₂ = m₁ (p₂/p₁) = 10 × (2.5×10<sup>4</sup> / 10<sup>5</sup>) = 2.5 kg</span> remaining.' },
      { label: 'Step 2 — Released mass', body: '<span class="math">Δm = m₁ − m₂ = 10 − 2.5 = <strong>7.5 kg</strong></span>.' }
    ],
    answer: 'Δm = 7.5 kg released',
    verify: 'Reducing pressure to ¼ leaves ¼ of the mass (2.5 kg), so ¾ (7.5 kg) must be released!'
  },
  {
    id: 'ws2-10', ws: 'WS2', origNum: '10', topic: 't5', difficulty: 'Core',
    title: 'Original Gas Density from Pressure Drop After Mass Removal',
    courseSource: 'Ideal Gas Law with Variable Mass (Δp / p₁ = Δm / m₁)',
    logicKey: 'At constant V and T, fractional pressure drop equals fractional mass removed: (p₁ − p₂)/p₁ = Δm/m₁.',
    statement: 'A vessel of volume <strong>2 dm³</strong> contains an ideal gas at a pressure of <strong>96 kPa</strong>. If <strong>2 g</strong> of gas is removed at constant temperature, the pressure drops to <strong>6 kPa</strong>. Determine the <strong>original density</strong> of the gas.',
    givens: ['V = 2 dm³ = 2 × 10⁻³ m³', 'p₁ = 96 kPa → p₂ = 6 kPa', 'Δm = 2 g removed'],
    steps: [
      { label: 'Step 1 — Find original mass m₁', body: '<span class="math">(p₁ − p₂) / p₁ = Δm / m₁ ⇒ (96 − 6) / 96 = 2 g / m₁</span><br><span class="math">m₁ = 2 × (96 / 90) = 2.1333 g</span>.' },
      { label: 'Step 2 — Compute original density ρ₁ = m₁ / V', body: '<span class="math">ρ₁ = 2.1333 g / 2 dm³ = <strong>1.067 g/dm³ = 1.067 kg/m³</strong></span>.' }
    ],
    answer: 'ρ₁ = 1.067 kg/m³ (1.067 g/dm³)',
    verify: 'Check remaining mass: 2.1333 − 2.000 = 0.1333 g, and 0.1333/2.1333 = 1/16 = 6/96. Exact!'
  },
  {
    id: 'ws2-11', ws: 'WS2', origNum: '11', topic: 't5', difficulty: 'Core',
    title: 'Gas Cylinder Pressure After Mass Release & Cooling',
    courseSource: 'Ideal Gas Law Ratio p₂/p₁ = (m₂/m₁)(T₂/T₁)',
    logicKey: 'In a rigid cylinder (V = const), p ∝ m·T (using Kelvin temperatures!). Releasing 25% leaves m₂/m₁ = 0.75.',
    statement: 'A gas cylinder contains an ideal gas at <strong>4053 kPa</strong> and <strong>27 °C</strong>. What will be the pressure if <strong>25% of the gas mass is released</strong> and the temperature decreases to <strong>7 °C</strong>?',
    givens: ['p₁ = 4053 kPa', 'T₁ = 27 °C = 300 K (300.15 K)', 'T₂ = 7 °C = 280 K (280.15 K)', 'm₂ / m₁ = 0.75'],
    steps: [
      { label: 'Step 1 — Pressure scaling law at constant V', body: '<span class="math">p₂ = p₁ · (m₂ / m₁) · (T₂ / T₁)</span>.' },
      { label: 'Step 2 — Substitute values', body: '<span class="math">p₂ = 4053 × 0.75 × (280 / 300) = <strong>2,837.1 kPa</strong></span> (2,837.2 kPa with 273.15 K).' }
    ],
    answer: 'p₂ = 2,837 kPa (≈ 2.84 MPa)',
    verify: 'Note 4053 kPa = 40 atm, and 40 × 0.75 × (280/300) = 28 atm = 2837.1 kPa — exact textbook clean numbers!'
  },
  {
    id: 'ws2-12', ws: 'WS2', origNum: '12', topic: 't5', difficulty: 'Standard',
    title: 'Oxygen Cylinder: Mass Release & Reheating to Restore Pressure',
    courseSource: 'Ideal Gas Law pV = (m/M)RT (O₂: M = 32 g/mol)',
    logicKey: 'Compute initial O₂ mass m₀ via ideal gas law, subtract 0.86 kg for part (a), then scale T₂/T₁ = m₀/m_rem to restore original pressure in part (b).',
    statement: 'A <strong>20 dm³</strong> cylinder contains oxygen (O₂) at <strong>10,132.5 kPa</strong> and <strong>0 °C</strong>. A mass of <strong>0.86 kg</strong> of oxygen is released.<br><strong>a)</strong> What is the new pressure at 0 °C?<br><strong>b)</strong> To what temperature must the remaining oxygen be heated so its pressure returns to 10,132.5 kPa?',
    givens: ['V = 20 dm³ = 0.020 m³', 'p₁ = 10,132.5 kPa (= 100 atm)', 'T₁ = 273.15 K, M(O₂) = 0.032 kg/mol', 'Δm = 0.86 kg'],
    steps: [
      { label: 'Step 1 — Initial mass of O₂ in the cylinder', body: '<span class="math">m₀ = p₁ V M / (R T₁) = (10.1325×10<sup>6</sup> × 0.020 × 0.032) / (8.314 × 273.15) = <strong>2.8555 kg</strong></span>.' },
      { label: 'Step 2 — Part (a): Remaining mass and pressure at 0 °C', body: '<span class="math">m_rem = 2.8555 − 0.86 = 1.9955 kg</span>.<br><span class="math">p_a = p₁ (m_rem / m₀) = 10,132.5 × (1.9955 / 2.8555) = <strong>7,081 kPa</strong></span> (≈ 69.9 atm).' },
      { label: 'Step 3 — Part (b): Temperature to restore original pressure', body: 'At constant <span class="math">p</span> and <span class="math">V</span>, <span class="math">m·T = const</span>, so:<br><span class="math">T_b = T₁ (m₀ / m_rem) = 273.15 × (2.8555 / 1.9955) = <strong>390.9 K = 117.7 °C</strong></span>.' }
    ],
    answer: 'a) p = 7,081 kPa · b) T = 390.9 K (117.7 °C)',
    verify: 'Cross-check: 100 atm of O₂ in 20 L = 2000 L at STP ≈ 89.2 mol × 32 g/mol = 2.855 kg. Spot on!'
  },
  {
    id: 'ws2-17', ws: 'WS2', origNum: '17', topic: 't5', difficulty: 'Core',
    title: 'Mixing Two Vessels at Equal Temperature',
    courseSource: 'Mole Conservation Across Connected Vessels',
    logicKey: 'At constant T, total moles n₁ + n₂ = n_f gives the volume-weighted average pressure: p_f = (p₁V₁ + p₂V₂) / (V₁ + V₂).',
    statement: 'One vessel of volume <strong>3 dm³</strong> contains gas at <span class="math">2 × 10<sup>5</sup> Pa</span>; a second vessel of <strong>5 dm³</strong> contains the same gas at <span class="math">10<sup>5</sup> Pa</span> and the same temperature. What is the common pressure after opening the connecting valve?',
    givens: ['V₁ = 3 dm³, p₁ = 2 × 10⁵ Pa', 'V₂ = 5 dm³, p₂ = 10⁵ Pa', 'T = const'],
    steps: [
      { label: 'Step 1 — Conservation of moles at constant T', body: '<span class="math">n₁ + n₂ = n_f ⇒ p₁V₁ + p₂V₂ = p_f(V₁ + V₂)</span>.' },
      { label: 'Step 2 — Solve for common pressure p_f', body: '<span class="math">p_f = (2×10<sup>5</sup>×3 + 10<sup>5</sup>×5) / (3 + 5) = 11×10<sup>5</sup> / 8 = <strong>1.375 × 10⁵ Pa (137.5 kPa)</strong></span>.' }
    ],
    answer: 'p_f = 1.375 × 10⁵ Pa (137.5 kPa)',
    verify: 'Sanity check: 1.375×10⁵ lies between 1×10⁵ and 2×10⁵, closer to 1×10⁵ because the 5 dm³ vessel is larger!'
  },
  {
    id: 'ws2-18', ws: 'WS2', origNum: '18', topic: 't5', difficulty: 'Core',
    title: 'Mixing Two Equal-Volume Vessels at Different Temperatures',
    courseSource: 'Mole Conservation n_tot = n₁ + n₂',
    logicKey: 'Sum initial moles p₁V/(RT₁) + p₂V/(RT₂) and equate to final moles p(2V)/(RT); volume V and R cancel immediately!',
    statement: 'Two containers of <strong>equal volume</strong> are connected by a thin tube with a valve. Initially one holds gas at <span class="math">(p₁, T₁)</span> and the other holds the same gas at <span class="math">(p₂, T₂)</span>. Determine the final pressure <span class="math">p</span> after opening the valve if the final common temperature is <span class="math">T</span>.',
    givens: ['V₁ = V₂ = V', 'Initial: (p₁, T₁) and (p₂, T₂)', 'Final common temp: T'],
    steps: [
      { label: 'Step 1 — Conservation of total moles', body: '<span class="math">p₁V / (RT₁) + p₂V / (RT₂) = p(2V) / (RT)</span>.' },
      { label: 'Step 2 — Cancel V/R and isolate p', body: '<span class="math">2p / T = p₁/T₁ + p₂/T₂ ⇒ <strong>p = (T / 2) · (p₁/T₁ + p₂/T₂)</strong></span>.' }
    ],
    answer: 'p = (T / 2) · (p₁/T₁ + p₂/T₂)',
    verify: 'Limiting check: if T₁ = T₂ = T, reduces to p = (p₁ + p₂)/2 (simple average of equal volumes!).'
  },
  {
    id: 'ws2-19', ws: 'WS2', origNum: '19', topic: 't5', difficulty: 'Standard',
    title: 'Connected Vessels Maintained at Different Temperatures',
    courseSource: 'Connected Vessels at Equal Pressure (m ∝ V / T)',
    logicKey: 'Because the vessels stay connected, p₁ = p₂ = p! Therefore m₁/m₂ = (V₁/T₁) / (V₂/T₂).',
    statement: 'Two containers of volumes <span class="math">V₁ = 7 dm³</span> and <span class="math">V₂ = 12 dm³</span> are connected by a thin tube. Initially both are at <strong>0 °C</strong>. Container 1 is kept at <strong>0 °C</strong> throughout. To what temperature must container 2 be heated so that <strong>one-third of the total gas mass</strong> is in container 2?',
    givens: ['V₁ = 7 dm³, T₁ = 0 °C = 273.15 K (fixed)', 'V₂ = 12 dm³', 'Target: m₂ = (1/3)m_tot → m₁/m₂ = 2'],
    steps: [
      { label: 'Step 1 — Express mass ratio at equal pressure', body: 'With equal final pressure <span class="math">p</span>: <span class="math">m₁ = p V₁ M / (RT₁)</span> and <span class="math">m₂ = p V₂ M / (RT₂)</span>, so <span class="math">m₁ / m₂ = (V₁/T₁) / (V₂/T₂) = (V₁ T₂) / (V₂ T₁)</span>.' },
      { label: 'Step 2 — Apply m₁ / m₂ = 2 (since m₂ = ⅓ and m₁ = ⅔)', body: '<span class="math">(7 · T₂) / (12 · 273.15) = 2 ⇒ T₂ = 2 × 273.15 × (12 / 7) = <strong>936.5 K = 663.4 °C</strong></span> (or 936 K = 663 °C using 273 K).' }
    ],
    answer: 'T₂ = 936.5 K (663.4 °C)  [or 936 K = 663 °C using 273 K]',
    verify: 'Check: initially V₂ holds 12/19 = 63% of the mass; heating it strongly drives gas into the cold 7 dm³ tank until V₂ holds only 33.3%!'
  },
  {
    id: 'ws2-42', ws: 'WS2', origNum: '42', topic: 't5', difficulty: 'Standard',
    title: 'Connected 3:1 Vessels at 0 °C and 15 °C',
    courseSource: 'Mole Conservation in Differentially Heated Connected Vessels',
    logicKey: 'Equal final pressure gives m_L/m_S = (V_L/T_L)/(V_S/T_S); total mole conservation gives final pressure p.',
    statement: 'Two vessels are connected by a thin tube; one has volume <strong>3× larger</strong> than the other. Initially both contain air at <strong>15 °C</strong> and <strong>101.3 kPa</strong>. Then the larger vessel is brought to <strong>0 °C</strong> while the smaller stays at <strong>15 °C</strong>.<br><strong>a)</strong> How many times greater is the air mass in the larger vessel than in the smaller?<br><strong>b)</strong> What is the final air pressure?',
    givens: ['V_L = 3V, V_S = V', 'Initial: T₀ = 288.15 K, p₀ = 101.3 kPa', 'Final: T_L = 273.15 K, T_S = 288.15 K'],
    steps: [
      { label: 'Step 1 — Part (a): Final mass ratio m_L / m_S', body: 'At equal final pressure <span class="math">p</span>: <span class="math">m_L / m_S = (V_L / T_L) / (V_S / T_S) = 3 × (288.15 / 273.15) = <strong>3.165</strong></span>.' },
      { label: 'Step 2 — Part (b): Final pressure via mole conservation', body: '<span class="math">p₀(4V)/T₀ = p(3V/T_L + V/T_S)</span>.<br><span class="math">p = 101.3 × (4 / 288.15) / (3/273.15 + 1/288.15) = <strong>97.29 kPa</strong></span>.' }
    ],
    answer: 'a) 3.165 times greater · b) p = 97.3 kPa',
    verify: 'Cooling the larger vessel lowers overall pressure from 101.3 kPa to 97.3 kPa and pulls slightly more air into the larger vessel (ratio increases from 3.00 to 3.165)!'
  },
  {
    id: 'ws2-43', ws: 'WS2', origNum: '43', topic: 't5', difficulty: 'Core',
    title: 'Two Sealed Oxygen Vessels Placed in Ice & Steam Baths',
    courseSource: 'Conservation of Mass + Ideal Gas Law (Closed Stopcock)',
    logicKey: 'Because the stopcock is CLOSED before heating/cooling and the vessels are rigid and sealed, NO oxygen enters or leaves — mass equals the initial mass!',
    statement: 'A rigid <strong>200 cm³</strong> vessel is connected via a stopcock to a <strong>100 cm³</strong> vessel. At <strong>27 °C</strong>, the system contains oxygen at <strong>101.3 kPa</strong>. The stopcock is then <strong>closed</strong>; the smaller vessel is placed in <strong>0 °C</strong> ice and the larger in <strong>100 °C</strong> steam. Determine the mass of oxygen remaining in the system.',
    givens: ['V_tot = 200 + 100 = 300 cm³ = 3 × 10⁻⁴ m³', 'T₀ = 27 °C = 300.15 K, p₀ = 101.3 kPa', 'M(O₂) = 32 g/mol = 0.032 kg/mol'],
    steps: [
      { label: 'Step 1 — Conservation of mass', body: 'Closing the stopcock isolates each rigid vessel from the other (and both are sealed from the outside). Changing temperatures changes their pressures, NOT the total mass of oxygen!' },
      { label: 'Step 2 — Compute total mass from initial state', body: '<span class="math">m = p₀ V_tot M / (R T₀) = (101,300 × 3×10<sup>−4</sup> × 0.032) / (8.314 × 300.15) = <strong>3.897 × 10<sup>−4</sup> kg = 0.390 g</strong></span>.' }
    ],
    answer: 'm = 0.390 g (mass is conserved; final pressures become 92.2 kPa in 100 cm³ and 125.9 kPa in 200 cm³)',
    verify: 'Bonus check on separate final pressures: p_small = 101.3(273.15/300.15) = 92.2 kPa; p_large = 101.3(373.15/300.15) = 125.9 kPa.'
  },
  {
    id: 'ws2-44', ws: 'WS2', origNum: '44', topic: 't5', difficulty: 'Standard',
    title: 'One-Way Pressure Valve Between Two Heated Tanks',
    courseSource: 'One-Way Valve Logic + Isochoric Heating (Draft Typo Flagged)',
    logicKey: 'A one-way valve only opens when p_small > p_large. Track whether flow can occur when the smaller tank starts evacuated vs. pressurized!',
    statement: 'Two tanks of volumes <strong>50 dm³</strong> and <strong>15 dm³</strong> are connected by a one-way valve allowing flow <strong>only from the smaller tank to the larger tank</strong>. <em>(Draft text contains a garbled line: “larger tank initially 117.2 kPa, smaller 17 °C, larger 101.3 kPa, smaller evacuated”.)</em> Determine the pressure in the smaller tank when both are heated from 17 °C to <strong>162 °C</strong>.',
    givens: ['V_L = 50 dm³, V_S = 15 dm³', 'T₁ = 17 °C = 290.15 K → T₂ = 162 °C = 435.15 K (T₂/T₁ = 1.50)', 'One-way valve: flow S → L only'],
    steps: [
      { label: 'Step 1 — Temperature ratio', body: '<span class="math">T₂ / T₁ = 435.15 / 290.15 = <strong>1.500</strong></span> (absolute temperature increases by exactly 50%!).' },
      { label: 'Step 2 — Case A (as literally stated: smaller tank evacuated)', body: 'If the smaller tank is initially evacuated (<span class="math">p_S = 0</span>) and the valve allows flow ONLY from S → L, gas cannot enter from the larger tank, so <span class="math">p_S</span> remains <strong>0 Pa</strong>!' },
      { label: 'Step 3 — Case B (original textbook setup: valve cracks at Δp or initially p_S = 117.2 kPa, p_L = 101.3 kPa)', body: 'In the original Hungarian textbook problem, if the smaller tank starts at <span class="math">117.2 kPa</span> and larger at <span class="math">101.3 kPa</span> (with a valve opening only when <span class="math">p_S > p_L</span> or cracking at a threshold): equalizing at 17 °C gives <span class="math">p_eq = (50×101.3 + 15×117.2)/65 = 104.97 kPa</span>, and heating to 162 °C (×1.50) gives <span class="math">p = <strong>157.5 kPa</strong></span> (or if the smaller tank alone started at 101.3 kPa and expanded into evacuated 50 dm³, <span class="math">p = 101.3 × (15/65) × 1.5 = 35.1 kPa</span>).' }
    ],
    answer: '0 Pa if smaller tank is evacuated (one-way S→L blocks entry) · 157.5 kPa if S starts at 117.2 kPa & L at 101.3 kPa (draft text garbled)',
    verify: 'Notice how T₁ = 290 K and T₂ = 435 K give an exact 3:2 temperature ratio (1.500), confirming the intended temperatures!'
  },
  {
    id: 'ws2-45', ws: 'WS2', origNum: '45', topic: 't5', difficulty: 'Core',
    title: 'Three Connected Equal Vessels at T₀, 3T₀, and 6T₀',
    courseSource: 'Mole Conservation Across Three Connected Vessels',
    logicKey: 'Sum moles across all 3 equal vessels before and after: 3(p₀V/RT₀) = pV/R · (1/T₀ + 1/3T₀ + 1/6T₀).',
    statement: 'Three vessels of <strong>equal volume</strong> are connected by thin thermally insulated tubes and filled with an ideal gas at temperature <span class="math">T₀</span> (pressure <span class="math">p₀</span>). How does the pressure change if one vessel is heated to <span class="math">3T₀</span>, another to <span class="math">6T₀</span>, and the third remains at <span class="math">T₀</span>?',
    givens: ['V₁ = V₂ = V₃ = V', 'Initial: all at T₀, p₀', 'Final: T₁ = 3T₀, T₂ = 6T₀, T₃ = T₀'],
    steps: [
      { label: 'Step 1 — Conservation of total moles', body: '<span class="math">3 (p₀V / T₀) = pV (1/3T₀ + 1/6T₀ + 1/T₀)</span>.' },
      { label: 'Step 2 — Sum the temperature reciprocals', body: '<span class="math">1/3 + 1/6 + 1 = 2/6 + 1/6 + 6/6 = 9/6 = 3/2</span>.' },
      { label: 'Step 3 — Solve for final pressure p', body: '<span class="math">3 p₀ = p (3/2) ⇒ <strong>p = 2 p₀</strong></span> (pressure doubles!).' }
    ],
    answer: 'p = 2 p₀ (pressure increases by a factor of 2)',
    verify: 'Notice the harmonic-mean behavior: even though average T is (1+3+6)/3 = 3.33 T₀, gas piles up in the cold T₀ vessel so pressure only doubles to 2 p₀!'
  },
  // ================= TOPIC 6: THERMODYNAMIC DIAGRAMS & PROCESS CONVERSIONS =================
  {
    id: 'ws2-13', ws: 'WS2', origNum: '13', topic: 't6', difficulty: 'Core',
    title: 'Isochoric p–T Plots for Equal Masses in Different Volumes',
    courseSource: 'Week 12.pdf (Isochore Slope Rule on p–T)',
    logicKey: 'On a p–T diagram, an isochore is a ray from the origin p = (nR/V)T; the SMALLER volume has the STEEPER slope!',
    statement: 'Two rigid containers of different volumes (<span class="math">V₁ < V₂</span>) contain <strong>equal masses of the same gas</strong>. Plot and compare the pressure as a function of temperature <span class="math">p(T)</span> for both containers.',
    givens: ['Equal mass m and same gas → equal moles n', 'Rigid volumes V₁ < V₂'],
    steps: [
      {
        label: 'Step 1 — Given Conditions & Governing Equation for an Isochore',
        body:
          'List what is shared vs. what differs between the two rigid containers:<br>' +
          '<div class="ex-sub">• Equal mass (<span class="math">m₁ = m₂ = m</span>) of the same gas (<span class="math">M₁ = M₂ = M</span>) ⇒ equal moles <span class="math">n₁ = n₂ = n</span>.<br>' +
          '• Rigid containers (<span class="math">V = const</span> for each): <span class="math">V₁ < V₂</span>.</div>' +
          'Solve the ideal gas law <span class="math">pV = nRT</span> explicitly for <span class="math">p</span> as a function of absolute temperature <span class="math">T</span> (in Kelvin):<br>' +
          '<div class="ex-eq">p(T) = (n R / V) · T = k · T, &nbsp;&nbsp; where slope k = n R / V = const</div>'
      },
      {
        label: 'Step 2 — Shape of the Graph & Absolute-Zero Origin Rule',
        body:
          'Because <span class="math">p</span> is directly proportional to Kelvin temperature <span class="math">T</span> (Gay-Lussac’s isochoric law), each container’s <span class="math">p(T)</span> curve is a <strong>straight ray starting from the origin <span class="math">(T = 0 K, p = 0 Pa)</span></strong>.<br>' +
          '<div class="ex-note"><strong>Exam Drawing Convention:</strong> Draw a <em>dashed</em> segment near the origin <span class="math">(0, 0)</span> (real gases liquefy before 0 K) and a <em>solid</em> straight line in the ideal-gas region!</div>'
      },
      {
        label: 'Step 3 — Compare Slopes of V₁ and V₂ (Isochore Ray-Fan Rule)',
        body:
          'Compare the slopes <span class="math">k₁ = nR / V₁</span> and <span class="math">k₂ = nR / V₂</span>:<br>' +
          '<div class="ex-eq">V₁ < V₂ &nbsp;⇒&nbsp; 1 / V₁ > 1 / V₂ &nbsp;⇒&nbsp; k₁ > k₂ &nbsp;⇒&nbsp; p₁(T) > p₂(T) at every T > 0</div>' +
          'Therefore, on the <span class="math">p–T</span> plane, the smaller container (<span class="math">V₁</span>) is the <strong>steeper, upper ray</strong>, while the larger container (<span class="math">V₂</span>) is the <strong>shallower, lower ray</strong>.<br>' +
          '<span class="ex-box">Two straight origin-rays on p–T: V₁ (smaller) lies ABOVE V₂ (larger), slope k = nR/V</span>'
      }
    ],
    answer: 'Two straight rays from origin (0 K, 0 Pa); smaller volume V₁ has the steeper slope (p ∝ T/V).',
    verify: 'Check at any fixed T: smaller volume compresses the same mass to higher pressure, so line 1 must be higher!'
  },
  {
    id: 'ws2-14', ws: 'WS2', origNum: '14', topic: 't6', difficulty: 'Core',
    title: 'Comparing Molar Masses from Two p–V Isotherms',
    courseSource: 'Week 12.pdf p. 2 (Exact Worked Example #14)',
    logicKey: 'Write pV = (m/M)RT: for equal m and T, the higher hyperbola has LARGER pV, hence SMALLER molar mass M!',
    statement: 'The figure shows the isotherms of two ideal gases having the <strong>same mass and temperature</strong>, but different chemical compositions (curve 2 lies above curve 1). Determine which gas has the <strong>larger molar mass</strong>.',
    diagram: 'assets/ws2_14.svg',
    givens: ['m₁ = m₂ = m, T₁ = T₂ = T', 'At the same V, p₂ > p₁'],
    steps: [
      { label: 'Step 1 — Write pV for each gas', body: '<span class="math">p₁V = (m/M₁)RT</span> and <span class="math">p₂V = (m/M₂)RT</span>.' },
      { label: 'Step 2 — Compare at the same volume V', body: 'From the graph, curve 2 sits higher than curve 1, so <span class="math">p₂ > p₁</span> at any fixed <span class="math">V</span>:<br><span class="math">(m/M₂)RT > (m/M₁)RT ⇒ 1/M₂ > 1/M₁ ⇒ <strong>M₁ > M₂</strong></span>.' }
    ],
    answer: 'Gas 1 (lower isotherm) has the larger molar mass (M₁ > M₂).',
    verify: 'Exact match with Week 12.pdf p. 2! Intuition: lighter molecules (smaller M) mean MORE moles per kilogram, producing higher pressure.'
  },
  {
    id: 'ws2-20', ws: 'WS2', origNum: '20', topic: 't6', difficulty: 'Standard',
    title: 'Sketching V–T and p–T Cycles onto the p–V Diagram',
    courseSource: 'Week 12.pdf pp. 3–5 (Exact Worked Examples #20a & #20b)',
    logicKey: 'Use the Week 12 State-Table Method: build a (p, V, T) table for states 1, 2, 3, identify I.B./I.C./I.T. legs, and plot on p–V (isotherms become hyperbolas!).',
    statement: 'The two figures show closed ideal-gas cycles on <strong>V–T</strong> (left) and <strong>p–T</strong> (right) diagrams. Sketch the corresponding processes on a <strong>p–V diagram</strong>.',
    diagram: 'assets/ws2_20.svg',
    givens: ['Left (V–T): 1(T₀,V₀) → 2(2T₀,2V₀) → 3(T₀,2V₀) → 1', 'Right (p–T): 1(T₀,p₀) → 2(3T₀,3p₀) → 3(3T₀,p₀) → 1'],
    steps: [
      {
        label: 'Step 1 — Left Cycle (V–T): Identify Branches & Build the Week 12 State Table',
        body:
          'Assign reference state 1 as <span class="math">(p₀, V₀, T₀)</span>. Read each branch directly off the <span class="math">V–T</span> graph using <span class="math">pV/T = p₀V₀/T₀</span>:<br>' +
          '<div class="ex-sub">• <strong>1 → 2</strong>: Straight ray passing through origin <span class="math">(0, 0)</span> ⇒ <strong>Isobaric (I.B.)</strong> at <span class="math">p = p₀</span>; <span class="math">T: T₀ → 2T₀</span> and <span class="math">V: V₀ → 2V₀</span>.<br>' +
          '• <strong>2 → 3</strong>: Horizontal line at <span class="math">V = 2V₀</span> ⇒ <strong>Isochoric (I.C.)</strong> cooling (<span class="math">T: 2T₀ → T₀</span>), so <span class="math">p</span> halves: <span class="math">p₃ = p₀ / 2</span>.<br>' +
          '• <strong>3 → 1</strong>: Vertical line at <span class="math">T = T₀</span> ⇒ <strong>Isothermal (I.T.)</strong> compression (<span class="math">V: 2V₀ → V₀</span>), so <span class="math">p</span> doubles back to <span class="math">p₀</span>.</div>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>p</th><th>V</th><th>T</th><th>Check pV/T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>p₀</td><td>V₀</td><td>T₀</td><td>p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>2</strong></td><td>p₀</td><td>2V₀</td><td>2T₀</td><td>p₀(2V₀)/(2T₀) ✓</td></tr>' +
          '<tr><td><strong>3</strong></td><td>p₀/2</td><td>2V₀</td><td>T₀</td><td>(p₀/2)(2V₀)/T₀ ✓</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Left Cycle Mapped onto the p–V Diagram',
        body:
          'Plot vertices <span class="math">1(V₀, p₀)</span>, <span class="math">2(2V₀, p₀)</span>, <span class="math">3(2V₀, p₀/2)</span> and connect with exact process shapes:<br>' +
          '<div class="ex-sub">• <strong>1 → 2 (I.B.):</strong> Horizontal line moving <em>right</em> at <span class="math">p = p₀</span> from <span class="math">V₀</span> to <span class="math">2V₀</span>.<br>' +
          '• <strong>2 → 3 (I.C.):</strong> Vertical line moving <em>down</em> at <span class="math">V = 2V₀</span> from <span class="math">p₀</span> to <span class="math">p₀/2</span>.<br>' +
          '• <strong>3 → 1 (I.T. at T₀):</strong> Concave-up <strong>hyperbola</strong> (<span class="math">pV = p₀V₀</span>) curving <em>up-left</em> from <span class="math">(2V₀, p₀/2)</span> back to <span class="math">(V₀, p₀)</span>.</div>' +
          '<span class="ex-box">Left on p–V: Horizontal right (I.B.) → Vertical down (I.C.) → Hyperbola up-left (I.T.)</span>'
      },
      {
        label: 'Step 3 — Right Cycle (p–T): Identify Branches & Build the Week 12 State Table',
        body:
          'Assign reference state 1 as <span class="math">(p₀, V₀, T₀)</span> and step clockwise around the <span class="math">p–T</span> triangle:<br>' +
          '<div class="ex-sub">• <strong>1 → 2</strong>: Straight ray aimed at origin <span class="math">(0, 0)</span> ⇒ <strong>Isochoric (I.C.)</strong> at <span class="math">V = V₀</span>; <span class="math">T</span> and <span class="math">p</span> both triple (<span class="math">3T₀, 3p₀</span>).<br>' +
          '• <strong>2 → 3</strong>: Vertical line at <span class="math">T = 3T₀</span> ⇒ <strong>Isothermal (I.T.)</strong> expansion (<span class="math">p: 3p₀ → p₀</span>), so <span class="math">V</span> triples to <span class="math">3V₀</span>.<br>' +
          '• <strong>3 → 1</strong>: Horizontal line at <span class="math">p = p₀</span> ⇒ <strong>Isobaric (I.B.)</strong> cooling (<span class="math">T: 3T₀ → T₀</span>), so <span class="math">V</span> contracts back to <span class="math">V₀</span>.</div>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>p</th><th>V</th><th>T</th><th>Check pV/T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>p₀</td><td>V₀</td><td>T₀</td><td>p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>2</strong></td><td>3p₀</td><td>V₀</td><td>3T₀</td><td>(3p₀)V₀/(3T₀) ✓</td></tr>' +
          '<tr><td><strong>3</strong></td><td>p₀</td><td>3V₀</td><td>3T₀</td><td>p₀(3V₀)/(3T₀) ✓</td></tr></tbody></table>'
      },
      {
        label: 'Step 4 — Right Cycle Mapped onto the p–V Diagram',
        body:
          'Plot vertices <span class="math">1(V₀, p₀)</span>, <span class="math">2(V₀, 3p₀)</span>, <span class="math">3(3V₀, p₀)</span> with arrows:<br>' +
          '<div class="ex-sub">• <strong>1 → 2 (I.C.):</strong> Vertical line moving <em>up</em> at <span class="math">V = V₀</span> from <span class="math">p₀</span> to <span class="math">3p₀</span>.<br>' +
          '• <strong>2 → 3 (I.T. at 3T₀):</strong> Concave-up <strong>hyperbola</strong> (<span class="math">pV = 3p₀V₀</span>) curving <em>down-right</em> from <span class="math">(V₀, 3p₀)</span> to <span class="math">(3V₀, p₀)</span>.<br>' +
          '• <strong>3 → 1 (I.B.):</strong> Horizontal line moving <em>left</em> at <span class="math">p = p₀</span> from <span class="math">3V₀</span> back to <span class="math">V₀</span>.</div>' +
          '<span class="ex-box">Right on p–V: Vertical up (I.C.) → Hyperbola down-right (I.T.) → Horizontal left (I.B.)</span>' +
          '<div class="ex-note"><strong>Exam Grader Rule:</strong> Always label EVERY axis tick (<span class="math">p₀, 3p₀, V₀, 3V₀</span>), vertex number (1, 2, 3), and direction arrow — unlabeled curves lose half the points!</div>'
      }
    ],
    answer: 'Left: horizontal right (I.B.), vertical down (I.C.), hyperbola up-left (I.T.) · Right: vertical up (I.C.), hyperbola down-right (I.T.), horizontal left (I.B.)',
    verify: 'Matches Week 12.pdf pp. 3–5! Every vertex satisfies pV/T = p₀V₀/T₀.'
  },
  {
    id: 'ws2-21', ws: 'WS2', origNum: '21', topic: 't6', difficulty: 'Standard',
    title: 'Four-State V–T Process Mapped to p–V and p–T',
    courseSource: 'Week 12.pdf p. 6 (Exact Worked Example #21)',
    logicKey: 'Read grid ratios on V–T: 1→2 is vertical (I.T., V triples), 2→3 is horizontal (I.C., T triples), 3→4 is vertical (I.T., V triples again).',
    statement: 'The V–T diagram shows a 4-state process <span class="math">1 → 2 → 3 → 4</span> where states 1 & 3 lie on one origin-ray and states 2 & 4 lie on a steeper origin-ray (3× slope). Sketch the corresponding processes on <strong>p–V</strong> and <strong>p–T</strong> diagrams.',
    givens: ['1→2: I.T. (T₁ = T₀, V: V₀ → 3V₀)', '2→3: I.C. (V = 3V₀, T: T₀ → 3T₀)', '3→4: I.T. (T = 3T₀, V: 3V₀ → 9V₀)'],
    steps: [
      {
        label: 'Step 1 — Decode the Two Origin-Rays & Build the 4-State Table',
        body:
          'On a <span class="math">V–T</span> diagram, any straight ray from the origin is an <strong>isobar</strong> with slope <span class="math">V/T = nR/p</span>. Because the upper ray (states 2 & 4) has <strong>3× the slope</strong> of the lower ray (states 1 & 3), its pressure is <strong>3× smaller</strong>:<br>' +
          '<div class="ex-eq">p₂ = p₄ = p₀ &nbsp;&nbsp;and&nbsp;&nbsp; p₁ = p₃ = 3 p₀</div>' +
          'Step through each branch using <span class="math">pV/T = 3p₀V₀/T₀ = const</span>:<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>Process Leading Here</th><th>p</th><th>V</th><th>T</th><th>Check pV/T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>Starting state</td><td>3p₀</td><td>V₀</td><td>T₀</td><td>3p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>2</strong></td><td>1→2: I.T. (T₀), V triples</td><td>p₀</td><td>3V₀</td><td>T₀</td><td>3p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>3</strong></td><td>2→3: I.C. (3V₀), T triples</td><td>3p₀</td><td>3V₀</td><td>3T₀</td><td>3p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>4</strong></td><td>3→4: I.T. (3T₀), V triples</td><td>p₀</td><td>9V₀</td><td>3T₀</td><td>3p₀V₀/T₀ ✓</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Plot All 3 Branches onto the p–V Diagram',
        body:
          'Mark pressure ticks <span class="math">p₀, 3p₀</span> on the vertical axis and volume ticks <span class="math">V₀, 3V₀, 9V₀</span> on the horizontal axis:<br>' +
          '<div class="ex-sub">• <strong>1 → 2 (I.T. at T₀):</strong> Downward-right <strong>hyperbola</strong> (<span class="math">pV = 3p₀V₀</span>) from <span class="math">(V₀, 3p₀)</span> to <span class="math">(3V₀, p₀)</span>.<br>' +
          '• <strong>2 → 3 (I.C. at 3V₀):</strong> Vertical line straight <em>up</em> at <span class="math">V = 3V₀</span> from <span class="math">p₀</span> to <span class="math">3p₀</span>.<br>' +
          '• <strong>3 → 4 (I.T. at 3T₀):</strong> Higher downward-right <strong>hyperbola</strong> (<span class="math">pV = 9p₀V₀</span>) from <span class="math">(3V₀, 3p₀)</span> to <span class="math">(9V₀, p₀)</span>.</div>' +
          '<span class="ex-box">p–V shape: Hyperbola (1→2) → Vertical up (2→3) → Higher hyperbola (3→4)</span>'
      },
      {
        label: 'Step 3 — Plot All 3 Branches onto the p–T Diagram',
        body:
          'Mark temperature ticks <span class="math">T₀, 3T₀</span> on the horizontal axis and pressure ticks <span class="math">p₀, 3p₀</span> on the vertical axis:<br>' +
          '<div class="ex-sub">• <strong>1 → 2 (I.T. at T₀):</strong> Vertical line straight <em>down</em> at <span class="math">T = T₀</span> from <span class="math">3p₀</span> to <span class="math">p₀</span>.<br>' +
          '• <strong>2 → 3 (I.C. at 3V₀):</strong> Straight slanted line <strong>aimed directly at the origin (0, 0)</strong> from <span class="math">(T₀, p₀)</span> up-right to <span class="math">(3T₀, 3p₀)</span> — draw a dashed guide line to the origin!<br>' +
          '• <strong>3 → 4 (I.T. at 3T₀):</strong> Vertical line straight <em>down</em> at <span class="math">T = 3T₀</span> from <span class="math">3p₀</span> to <span class="math">p₀</span>.</div>' +
          '<span class="ex-box">p–T shape: Clean “N”-shaped zigzag — down at T₀, origin-ray up-right, down at 3T₀</span>' +
          '<div class="ex-note"><strong>Exam Grader Tip:</strong> Always draw the <em>dashed</em> extension from <span class="math">(T₀, p₀)</span> back to <span class="math">(0, 0)</span> on <span class="math">p–T</span> to prove visually that leg <span class="math">2 → 3</span> is truly isochoric!</div>'
      }
    ],
    answer: 'States: 1(3p₀,V₀,T₀) → 2(p₀,3V₀,T₀) → 3(3p₀,3V₀,3T₀) → 4(p₀,9V₀,3T₀)',
    verify: 'Exact match with Week 12.pdf p. 6! Check pV/T = 3p₀V₀/T₀ at all 4 states.'
  },
  {
    id: 'ws2-22', ws: 'WS2', origNum: '22', topic: 't6', difficulty: 'Standard',
    title: 'Collinear Origin-Ray on p–V: Finding T₃ = T₂²/T₁',
    courseSource: 'Week 12.pdf (Gas Law Scaling on p–V Diagrams)',
    logicKey: 'Since states 1 and 3 lie on the same straight ray from the origin on p–V, p₃/V₃ = p₁/V₁; combined with p₃ = p₂ and V₂ = V₁, this forces T₃ = T₂²/T₁!',
    statement: 'On a p–V diagram, an ideal gas goes from state 1 (<span class="math">T₁</span>) vertically up (isochoric) to state 2 (<span class="math">T₂</span>), then horizontally right (isobaric) to state 3, which lies on the straight line from the origin through state 1.<br><strong>a)</strong> Determine <span class="math">T₃</span>.<br><strong>b)</strong> Represent the processes on a <strong>p–T diagram</strong>.',
    givens: ['1→2: isochoric (V₂ = V₁)', '2→3: isobaric (p₃ = p₂)', 'Origin, 1, 3 collinear on p–V ⇒ p₃/V₃ = p₁/V₁'],
    steps: [
      { label: 'Step 1 — Part (a): Pressure ratio from 1→2', body: 'Isochoric heating <span class="math">1 → 2</span> gives <span class="math">p₂ / p₁ = T₂ / T₁</span>.' },
      { label: 'Step 2 — Volume ratio from collinearity on p–V', body: 'Since <span class="math">p₃ / V₃ = p₁ / V₁</span> and <span class="math">p₃ = p₂</span>, we get <span class="math">V₃ / V₁ = p₂ / p₁ = T₂ / T₁</span>.' },
      { label: 'Step 3 — Temperature T₃ from isobar 2→3', body: 'Along isobar <span class="math">2 → 3</span>: <span class="math">T₃ / T₂ = V₃ / V₂ = V₃ / V₁ = T₂ / T₁ ⇒ <strong>T₃ = T₂² / T₁</strong></span>.' },
      { label: 'Step 4 — Part (b): Sketch on p–T diagram', body: '1→2: straight ray aimed at the origin from <span class="math">(T₁, p₁)</span> to <span class="math">(T₂, p₂)</span>; 2→3: horizontal line right at <span class="math">p₂</span> from <span class="math">T₂</span> to <span class="math">T₂²/T₁</span>. (If closed back along <span class="math">p = cV</span>, since <span class="math">p² = cnRT</span>, 3→1 is a concave-down parabola <span class="math">p ∝ √T</span>.)' }
    ],
    answer: 'a) T₃ = T₂² / T₁ · b) p–T: origin-ray 1→2, horizontal right 2→3 (parabola p ∝ √T if closed 3→1)',
    verify: 'Numerical test: if T₁ = 300 K, T₂ = 600 K (p doubles), then V doubles on ray → T₃ = 1200 K = 600²/300. Exact!'
  },
  {
    id: 'ws2-23', ws: 'WS2', origNum: '23', topic: 't6', difficulty: 'Core',
    title: 'Maximum & Minimum Pressure on a Circular V–T Process',
    courseSource: 'Week 12.pdf p. 7 (Exact Worked Example #23 — Isobar Ray-Fan Method)',
    logicKey: 'On a V–T diagram, isobars are rays from the origin with slope V/T = nR/p. Draw the two rays from the origin tangent to the circle!',
    statement: 'A given amount of ideal gas undergoes a process represented by a <strong>circle</strong> on a <strong>V–T diagram</strong>. Determine at which point the gas pressure is <strong>greatest</strong> and at which point it is <strong>smallest</strong>.',
    diagram: 'assets/ws2_23.svg',
    givens: ['Closed circle in first quadrant of V–T plane', 'p = nR / (V/T) = nR / slope'],
    steps: [
      {
        label: 'Step 1 — Express Pressure Using the Isobar Ray-Fan Equation on V–T',
        body:
          'Write the ideal gas law <span class="math">pV = nRT</span> in slope–intercept form on the <span class="math">V–T</span> plane (vertical axis <span class="math">V</span>, horizontal axis <span class="math">T</span>):<br>' +
          '<div class="ex-eq">V = (n R / p) · T = m · T, &nbsp;&nbsp; where ray slope m = V / T = n R / p</div>' +
          'Solve explicitly for pressure <span class="math">p</span> in terms of the geometric slope <span class="math">m = tan θ</span> of a straight ray drawn from the origin <span class="math">(0, 0)</span> to any state <span class="math">(T, V)</span> on the circle:<br>' +
          '<div class="ex-eq">p = n R / (V / T) = n R / tan θ</div>' +
          '<strong>Key Inverse Rule:</strong> Larger ray angle <span class="math">θ</span> (steeper ray) ⇒ <em>smaller</em> pressure <span class="math">p</span>. Smaller ray angle <span class="math">θ</span> (shallower ray) ⇒ <em>larger</em> pressure <span class="math">p</span>!'
      },
      {
        label: 'Step 2 — Geometric Construction: Draw the Two Tangent Rays from the Origin',
        body:
          'Sweep a ruler pivoted at the origin <span class="math">(0, 0)</span> across the circular process:<br>' +
          '<div class="ex-sub">• <strong>Steepest ray touching the circle</strong> (largest <span class="math">tan θ = V/T</span>): tangent to the <strong>upper-left</strong> rim of the circle ⇒ <strong>minimum pressure <span class="math">p_min</span></strong>.<br>' +
          '• <strong>Shallowest ray touching the circle</strong> (smallest <span class="math">tan θ = V/T</span>): tangent to the <strong>lower-right</strong> rim of the circle ⇒ <strong>maximum pressure <span class="math">p_max</span></strong>.</div>' +
          '<span class="ex-box">p_max = lower-right origin-tangent &nbsp;·&nbsp; p_min = upper-left origin-tangent</span>' +
          '<div class="ex-note"><strong>Classic Exam Trap (and why this trains Sample Test Q5!):</strong> Do NOT pick the bottom-most point (<span class="math">V_min</span>) or right-most point (<span class="math">T_max</span>) — pressure depends on the <em>ratio</em> <span class="math">T/V</span>, which is extremized strictly at the two tangent rays from <span class="math">(0, 0)</span>! This exact slope rule tells you why <span class="math">p₀</span> sits steeper than <span class="math">2p₀</span> on Sample Test Q5’s <span class="math">V–T</span> plot.</div>'
      }
    ],
    answer: 'p_max at the lower-right tangent ray from the origin · p_min at the upper-left tangent ray',
    verify: 'Exact match with Week 12.pdf p. 7! Common exam trap: p_max is NOT at the very bottom or far right of the circle — it is strictly at the tangent point of the ray from (0, 0)!'
  },
  {
    id: 'ws2-24', ws: 'WS2', origNum: '24', topic: 't6', difficulty: 'Standard',
    title: 'Four-State Ray & Isochore Cycle on p–V (T₀ → 3T₀ → 9T₀ → 27T₀)',
    courseSource: 'Week 12.pdf (Geometric Scaling on p–V Diagrams)',
    logicKey: 'Track ratios using the two origin-rays on p–V: states 2 and 4 share pressure 3p₁, while 3 and 4 share volume 3V₁, producing a clean geometric progression ×3!',
    statement: 'On a p–V diagram, an ideal gas has state 1 at <span class="math">T₀</span> and state 2 (directly above 1, isochoric) at <span class="math">3T₀</span>. State 4 lies at the same pressure as state 2 on the origin-ray through state 1; state 3 lies directly above state 4 on the origin-ray through state 2.<br><strong>a)</strong> Find <span class="math">T₃</span> and <span class="math">T₄</span>.<br><strong>b)</strong> Represent the processes on a <strong>p–T diagram</strong>.',
    givens: ['1:(V₁, p₁, T₀)', '2:(V₁, 3p₁, 3T₀)', '4: p₄ = p₂ on ray O–1', '3: V₃ = V₄ on ray O–2'],
    steps: [
      { label: 'Step 1 — State 2 from isochoric 1→2', body: '<span class="math">T₂ = 3T₀</span> at <span class="math">V₂ = V₁ ⇒ p₂ = 3p₁</span>.' },
      { label: 'Step 2 — State 4 on origin-ray through 1', body: 'Along ray O–1, <span class="math">p/V = p₁/V₁</span>. Since <span class="math">p₄ = p₂ = 3p₁</span>, we get <span class="math">V₄ = 3V₁</span>. Therefore:<br><span class="math">T₄ = T₀ (p₄V₄)/(p₁V₁) = T₀ (3)(3) = <strong>9T₀</strong></span>.' },
      { label: 'Step 3 — State 3 on origin-ray through 2', body: 'Along ray O–2, <span class="math">p/V = 3p₁/V₁</span>. At <span class="math">V₃ = V₄ = 3V₁</span>, we get <span class="math">p₃ = 9p₁</span>. Therefore:<br><span class="math">T₃ = T₀ (p₃V₃)/(p₁V₁) = T₀ (9)(3) = <strong>27T₀</strong></span>.' },
      { label: 'Step 4 — Part (b): Map onto p–T diagram', body: '• 1→2 (isochoric <span class="math">V₁</span>): straight ray from origin <span class="math">(T₀, p₁) → (3T₀, 3p₁)</span>.<br>• 3→4 (isochoric <span class="math">3V₁</span>): shallower straight ray from origin <span class="math">(27T₀, 9p₁) → (9T₀, 3p₁)</span>.<br>• 2→3 and 4→1 (rays <span class="math">p = cV</span>): curved parabolas <span class="math">p ∝ √T</span> connecting the vertices.' }
    ],
    answer: 'a) T₄ = 9T₀, T₃ = 27T₀ · b) Two origin-rays (isochores 1–2 and 3–4) joined by p ∝ √T parabolic curves',
    verify: 'Check ideal gas product pV/T: State 1: 1·1/1 = 1; State 2: 3·1/3 = 1; State 4: 3·3/9 = 1; State 3: 9·3/27 = 1!'
  },
  {
    id: 'ws2-25', ws: 'WS2', origNum: '25', topic: 't6', difficulty: 'Standard',
    title: 'Deriving p(V) for a Non-Isobaric Linear V–T Process',
    courseSource: 'Week 12.pdf p. 8 (Worked Example #25 — Algebra Slip Corrected!)',
    logicKey: 'Because the line from (T₀, 2V₀) to (6T₀, 6V₀) does NOT pass through the origin, pressure changes! Express T(V) from the line equation and plug into p = (m/M)RT/V.',
    statement: 'An ideal gas of mass <span class="math">m</span> and molar mass <span class="math">M</span> undergoes a straight-line process on a <strong>V–T diagram</strong> from state 1 <span class="math">(T₀, 2V₀)</span> to state 2 <span class="math">(6T₀, 6V₀)</span>.<br><strong>a)</strong> Determine pressure as a function of volume <span class="math">p(V)</span>.<br><strong>b)</strong> Represent the process on a <strong>p–V diagram</strong>.',
    diagram: 'assets/ws2_25.svg',
    givens: ['State 1: (T₀, 2V₀)', 'State 2: (6T₀, 6V₀)', 'n = m / M'],
    steps: [
      { label: 'Step 1 — Write linear equation V(T) and invert to T(V)', body: 'Slope <span class="math">a = (6V₀ − 2V₀) / (6T₀ − T₀) = 4V₀ / (5T₀)</span>.<br>Line equation: <span class="math">V − 2V₀ = (4V₀/5T₀)(T − T₀) ⇒ V = (4V₀/5T₀)T + (6/5)V₀</span>.<br>Solving for <span class="math">T(V)</span>: <span class="math">T(V) = (5T₀ / 4V₀)V − (3/2)T₀</span>.' },
      { label: 'Step 2 — Part (a): Substitute T(V) into p = (m/M)RT / V', body: '<span class="math"><strong>p(V) = (mRT₀ / M) · [ 5/(4V₀) − 3/(2V) ]</strong></span>.<br>Equivalently, in terms of initial pressure <span class="math">p₁ = mRT₀ / (2MV₀)</span>: <span class="math"><strong>p(V) = (5/2)p₁ − 3 p₁V₀ / V</strong></span>.' },
      { label: 'Step 3 — Part (b): Sketch on p–V diagram', body: 'Evaluate endpoints: at <span class="math">V = 2V₀</span>, <span class="math">p = p₁</span>; at <span class="math">V = 6V₀</span>, <span class="math">p = (5/2 − 1/2)p₁ = 2p₁</span>. Since <span class="math">dp/dV = +3p₁V₀/V² > 0</span> and <span class="math">d²p/dV² < 0</span>, it is a <strong>rising concave-down hyperbola</strong> from <span class="math">(2V₀, p₁)</span> to <span class="math">(6V₀, 2p₁)</span>.' }
    ],
    answer: 'a) p(V) = (mRT₀/M)[5/(4V₀) − 3/(2V)] = (5/2)p₁ − 3p₁V₀/V · b) Rising concave-down curve (2V₀, p₁) → (6V₀, 2p₁)',
    verify: 'Note on Week 12.pdf p. 8: The handwritten class notes accidentally left an extra V₀ in the denominator during substitution. Checking endpoints proves our formula gives exact p(2V₀) = p₁ and p(6V₀) = 2p₁!'
  }
);
