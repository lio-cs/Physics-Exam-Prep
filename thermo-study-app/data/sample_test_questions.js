// EP2 Thermodynamics Sample Midterm Questions (Q1–Q6)
// Unlocked inside the Sample Exam Prep tab once the 3 corresponding build-up worksheet problems are mastered.
window.SAMPLE_TEST_QUESTIONS = [
  {
    id: 'sample-q1',
    examNum: 'Q1',
    ws: 'Sample Test',
    origNum: 'Q1',
    topic: 't2',
    difficulty: 'Exam',
    title: 'Al Sphere & Cu Plate Hole Shrink-Fit + Density at 100 °C',
    courseSource: 'EP2_mockup_thermo.pdf Q1 & EP2_mockup_thermo_key.pdf',
    statement:
      'An aluminum sphere has a radius of <b>R₀ = 5 cm</b>. At room temperature (<b>T₀ = 20 °C</b>), it does not fit through a circular hole in a copper plate. If the plate is heated to <b>50 °C</b> (while the sphere remains at 20 °C), the sphere just barely passes through the hole.<br><br>' +
      '<b>(a)</b> What is the diameter of the hole at room temperature?<br>' +
      '<b>(b)</b> If the plate remains at 20 °C, to what temperature must the sphere be cooled in order to pass through the hole?<br>' +
      '<b>(c)</b> What is the density of aluminum at 100 °C, given that its density at room temperature is <b>ρ₂₀ = 2.7 g/cm³</b>?',
    givens: [
      'R₀ = 5 cm (D₀ = 10 cm)',
      'T₀ = 20 °C, T_plate = 50 °C',
      'α_Al = 2.4 × 10⁻⁵ K⁻¹',
      'α_Cu = 1.8 × 10⁻⁵ K⁻¹',
      'ρ₂₀(Al) = 2.7 g/cm³'
    ],
    logicKey:
      'A hole in a heated metal plate expands at the exact same linear rate α_Cu as a solid disk of copper. Match d(50 °C) = D₀ to find d₀, shrink the Al sphere to d₀ using α_Al, and use mass conservation ρ(T) = ρ₀ / (1 + 3αΔT) for volumetric density change.',
    steps: [
      {
        label: 'Step 1 — Part (a): Hole diameter d₀ at 20 °C',
        body:
          'Sphere diameter at 20 °C is D₀ = 2R₀ = 10 cm. Heating the copper plate by ΔT_Cu = 50 − 20 = 30 K expands the hole linearly:<br>' +
          'd(50 °C) = d₀(1 + α_Cu ΔT_Cu) = D₀ ⇒ 10 = d₀(1 + 1.8×10⁻⁵ × 30) = d₀(1.00054)<br>' +
          '<b>d₀ = 10 / 1.00054 = 9.994603 cm ≈ 9.9946 cm</b>.'
      },
      {
        label: 'Step 2 — Part (b): Required cooling temperature for the Al sphere',
        body:
          'Set the cooled aluminum sphere diameter equal to the 20 °C hole diameter d₀:<br>' +
          'D₀(1 + α_Al ΔT_Al) = d₀ ⇒ ΔT_Al = (d₀/D₀ − 1) / α_Al.<br>' +
          'Using exact d₀/D₀ = 1/1.00054: ΔT_Al = −0.00053971 / (2.4×10⁻⁵) = −22.49 °C ⇒ <b>T = 20 − 22.49 = −2.49 °C</b>.<br>' +
          '<i>(Using rounded d₀ = 9.9946 cm as in the handwritten key gives ΔT_Al = −22.5 °C ⇒ T = −2.5 °C.)</i>'
      },
      {
        label: 'Step 3 — Part (c): Density of aluminum at 100 °C',
        body:
          'Mass is conserved while volume expands with β_Al ≈ 3α_Al over ΔT = 100 − 20 = 80 K:<br>' +
          'ρ₁₀₀ = ρ₂₀ / (1 + 3α_Al ΔT) = 2.7 / [1 + 3(2.4×10⁻⁵)(80)] = 2.7 / 1.00576 = <b>2.6845 g/cm³</b>.'
      }
    ],
    answer: '(a) d₀ = 9.9946 cm &nbsp;·&nbsp; (b) T = −2.49 °C (≈ −2.5 °C) &nbsp;·&nbsp; (c) ρ₁₀₀ = 2.6845 g/cm³',
    verify:
      'Ratio check: |ΔT_Al| ≈ (α_Cu/α_Al)·ΔT_Cu = (1.8/2.4)×30 = 22.5 °C ✓. Exact cubic (1 + αΔT)³ = 1.005771 also gives 2.6845 g/cm³ ✓. Note: the handwritten key writes the exact formula in (c) but has a last-digit slip "2.6848" — true value is 2.6845 g/cm³.'
  },
  {
    id: 'sample-q2',
    examNum: 'Q2',
    ws: 'Sample Test',
    origNum: 'Q2',
    topic: 't4',
    difficulty: 'Exam',
    title: 'Melting 5 kg Ice (−10 °C) with 100 °C Steam + 80% Fuel Oil',
    courseSource: 'EP2_mockup_thermo.pdf Q2 & EP2_mockup_thermo_key.pdf',
    statement:
      'A mass of <b>m_ice = 5 kg</b> of ice at <b>−10 °C</b> is to be melted using steam at <b>100 °C</b>. At the end of the process, liquid water at <b>20 °C</b> is obtained.<br><br>' +
      '<b>(a)</b> How much steam is required?<br>' +
      '<b>(b)</b> How many kilograms of fuel oil would have to be burned with an efficiency of <b>η = 80%</b> to achieve the same result?',
    givens: [
      'm_ice = 5 kg, T_ice = −10 °C → 20 °C',
      'T_steam = 100 °C, η = 80%',
      'c_ice = 2.1 kJ/(kg·°C), c_w = 4.2 kJ/(kg·°C)',
      'L_melt = 334 kJ/kg, L_boil = 2250 kJ/kg',
      'L_burn = 40 MJ/kg = 40,000 kJ/kg'
    ],
    logicKey:
      'Split the cold side into 3 distinct stages (−10→0 °C ice warming, 0 °C melting, 0→20 °C water warming) and the hot steam into 2 stages (condense at 100 °C + cool condensate 100→20 °C). Equate Q_abs = Q_rel; for fuel oil, divide Q_useful by efficiency η before dividing by L_burn.',
    steps: [
      {
        label: 'Step 1 — 3-stage heat absorbed by the 5 kg ice (Q_abs)',
        body:
          '• Warm ice (−10 °C → 0 °C): Q₁ = 5 × 2.1 × 10 = 105 kJ<br>' +
          '• Melt ice at 0 °C: Q₂ = 5 × 334 = 1670 kJ<br>' +
          '• Warm melted water (0 °C → 20 °C): Q₃ = 5 × 4.2 × 20 = 420 kJ<br>' +
          'Total useful heat required: <b>Q_abs = 105 + 1670 + 420 = 2195 kJ</b>.'
      },
      {
        label: 'Step 2 — 2-stage heat released by steam & mass balance (Part a)',
        body:
          'Condensing m_steam at 100 °C and cooling the resulting water from 100 °C to 20 °C (ΔT = 80 °C) releases:<br>' +
          'Q_rel = m_steam · (L_boil + c_w · 80) = m_steam · (2250 + 336) = 2586 · m_steam kJ.<br>' +
          'Setting Q_rel = Q_abs: <b>m_steam = 2195 / 2586 = 0.8488 kg ≈ 0.85 kg</b>.'
      },
      {
        label: 'Step 3 — Equivalent fuel oil mass at η = 80% (Part b)',
        body:
          'Total combustion heat needed: Q_total = Q_abs / η = 2195 / 0.80 = <b>2743.75 kJ</b> (≈ 2744 kJ).<br>' +
          'Dividing by L_burn = 40,000 kJ/kg:<br>' +
          '<b>m_oil = 2743.75 / 40,000 = 0.06859 kg ≈ 0.069 kg (≈ 0.07 kg)</b>.'
      }
    ],
    answer: '(a) m_steam = 0.8488 kg ≈ 0.85 kg &nbsp;·&nbsp; (b) Q_total = 2743.75 kJ, m_oil = 0.0686 kg ≈ 0.07 kg',
    verify:
      'Forward check: 0.8488 × 2586 = 2195.0 kJ ✓; 0.06859 × 40,000 × 0.80 = 2195.0 kJ ✓. IMPORTANT KEY CATCH: the handwritten key writes the exact formula 2195/2586 but mistakenly boxes "0.89 kg" instead of 0.85 kg (while still using 2195 kJ cleanly in Part b).'
  },
  {
    id: 'sample-q3',
    examNum: 'Q3',
    ws: 'Sample Test',
    origNum: 'Q3',
    topic: 't7',
    difficulty: 'Exam',
    title: 'Sealed Jam Jar Isochoric Cooling & Lid Pressing Force',
    courseSource: 'EP2_mockup_thermo.pdf Q3 & EP2_mockup_thermo_key.pdf',
    statement:
      'Jam was poured into a jar at <b>T₀ = 80 °C</b>, and the lid was immediately sealed. A volume of <b>V = 20 cm³</b> of air remained between the jam and the lid. What net force presses the lid against the jar when thermal equilibrium is reached at <b>T_b = 20 °C</b>?',
    givens: [
      'T₀ = 80 °C (353 K)',
      'T_b = 20 °C (293 K)',
      'V = 20 cm³ (rigid/unused!)',
      'Lid area A = 15 cm² = 15 × 10⁻⁴ m²',
      'p₀ = 10⁵ Pa'
    ],
    logicKey:
      'A sealed rigid jar means n = const and V = const (isochoric cooling: p_b/T_b = p₀/T₀ in Kelvin). Notice V = 20 cm³ cancels out completely! The net downward suction force on the lid is F = (p₀ − p_b)·A.',
    steps: [
      {
        label: 'Step 1 — Identify process & convert temperatures to Kelvin',
        body:
          'When sealed at 80 °C, the trapped air starts at atmospheric pressure p₀ = 10⁵ Pa and cools isochorically (V = const).<br>' +
          'Using 273 K offset (matching key): T₀ = 80 + 273 = 353 K, T_b = 20 + 273 = 293 K.<br>' +
          '<i>(Exact 273.15 K gives 353.15 K and 293.15 K — same 3-sig-fig final answer.)</i>'
      },
      {
        label: 'Step 2 — Calculate final internal pressure p_b',
        body:
          'By Gay-Lussac’s isochoric law p_b / T_b = p₀ / T₀:<br>' +
          '<b>p_b = 10⁵ × (293 / 353) = 83,002.8 Pa ≈ 83,003 Pa</b>.<br>' +
          '<i>(With 273.15 K: p_b = 83,010.1 Pa.)</i>'
      },
      {
        label: 'Step 3 — Net force pressing the lid onto the jar',
        body:
          'Outside air pushes in with F₀ = p₀A; inside air pushes out with F_b = p_b A. Convert A = 15 cm² = 15 × 10⁻⁴ m²:<br>' +
          'F = (p₀ − p_b)A = (100,000 − 83,002.8) × 15 × 10⁻⁴ = 16,997.2 × 1.5 × 10⁻³ = <b>25.50 N ≈ 25.5 N</b>.'
      }
    ],
    answer: 'p_b = 83,003 Pa &nbsp;·&nbsp; F = 25.5 N',
    verify:
      'Closed-form check: F = p₀A(ΔT/T₀) = 10⁵ × 1.5×10⁻³ × (60/353) = 9000/353 = 25.496 N ✓. Limiting case: if T_b = T₀, ΔT = 0 ⇒ F = 0 ✓. Exact match with handwritten key.'
  },
  {
    id: 'sample-q4',
    examNum: 'Q4',
    ws: 'Sample Test',
    origNum: 'Q4',
    topic: 't5',
    difficulty: 'Exam',
    title: 'Rising CO₂ Lake Bubble: Surface Volume & Gas Mass',
    courseSource: 'EP2_mockup_thermo.pdf Q4 & EP2_mockup_thermo_key.pdf',
    statement:
      'A gas bubble of volume <b>V₁ = 10 cm³</b> starts rising from the bottom of a lake (<b>T₁ = 10 °C</b>, <b>p₁ = 290 kPa</b>) to the surface (<b>T₂ = 20 °C</b>, <b>p₂ = 100 kPa</b>).<br><br>' +
      '<b>(a)</b> What is the volume of the bubble when it reaches the surface?<br>' +
      '<b>(b)</b> If the bubble contains only carbon dioxide (<b>CO₂</b>), what is its mass?',
    givens: [
      'V₁ = 10 cm³ = 10 × 10⁻⁶ m³',
      'Bottom: T₁ = 10 °C (283 K), p₁ = 290 kPa',
      'Surface: T₂ = 20 °C (293 K), p₂ = 100 kPa',
      'M(CO₂) = 12 + 2(16) = 44 g/mol',
      'R = 8.314 J/(mol·K)'
    ],
    logicKey:
      'Fixed gas mass (n = const) lets you apply the combined gas law p₁V₁/T₁ = p₂V₂/T₂ directly in cm³ & kPa (with Kelvin T!) for Part (a). For Part (b), convert ALL quantities to SI (Pa, m³, K) inside m = M·pV / (RT) to get mass in grams.',
    steps: [
      {
        label: 'Step 1 — Part (a): Surface volume V₂ via combined gas law',
        body:
          'Convert to Kelvin: T₁ = 10 + 273 = 283 K, T₂ = 20 + 273 = 293 K.<br>' +
          'V₂ = V₁ · (p₁/p₂) · (T₂/T₁) = 10 cm³ × (290 / 100) × (293 / 283) = 29 × 1.03534 = <b>30.025 cm³ ≈ 30 cm³</b>.'
      },
      {
        label: 'Step 2 — Part (b): Molar mass of CO₂ and SI conversion',
        body:
          'M_CO₂ = 12 + 2 × 16 = 44 g/mol.<br>' +
          'Convert bottom state to SI: p₁ = 290 × 10³ Pa, V₁ = 10 × 10⁻⁶ m³, T₁ = 283 K.'
      },
      {
        label: 'Step 3 — Solve ideal gas law pV = (m/M)RT for mass m',
        body:
          'm = (M · p₁ · V₁) / (R · T₁) = (44 × 290×10³ × 10×10⁻⁶) / (8.314 × 283) = 127.6 / 2352.86 = <b>0.0542 g</b>.'
      }
    ],
    answer: '(a) V₂ = 30.02 cm³ ≈ 30 cm³ &nbsp;·&nbsp; (b) m = 0.0542 g',
    verify:
      'Cross-check from surface state (10⁵ Pa, 30.025×10⁻⁶ m³, 293 K): m = 44×3.0025 / (8.314×293) = 0.05423 g ✓. Molar-volume check at 20 °C, 100 kPa (~24.4 L/mol): (0.030/24.4)×44 ≈ 0.054 g ✓.'
  },
  {
    id: 'sample-q5',
    examNum: 'Q5',
    ws: 'Sample Test',
    origNum: 'Q5',
    topic: 't6',
    difficulty: 'Exam',
    title: 'Redrawing a 4-Stage p–V Cycle onto p–T & V–T Diagrams',
    courseSource: 'EP2_mockup_thermo.pdf Q5 & EP2_mockup_thermo_key.pdf',
    statement:
      'Redraw the 4-stage thermodynamic cycle shown on the given <b>p–V</b> diagram onto:<br>' +
      '• a <b>p–T diagram</b>, and<br>' +
      '• a <b>V–T diagram</b>.<br><br>' +
      '<i>Tip: Build your 4-state (p, V, T) table first, then draw origin-directed dashed guide rays for every isochor on p–T and every isobar on V–T!</i>',
    diagram: 'assets/sample_q5_prompt.svg',
    answerDiagram: 'assets/sample_q5_solution.svg',
    givens: [
      'State 1: (2p₀, V₀, T₀)',
      '1→2: Isobaric to 4V₀',
      '2→3: Isochoric to p₀',
      '3→4: Isobaric to 2V₀',
      '4→1: Isothermal along T₀'
    ],
    logicKey:
      'Use the Week 12 State-Table method: compute (p, V, T) for all 4 vertices from pV/T = const, then map each process. On V–T, isobars are straight rays through the origin with slope nR/p — so lower pressure p₀ (3→4) MUST be twice as steep as 2p₀ (1→2)!',
    steps: [
      {
        label: 'Step 1 — Complete the 4-state (p, V, T) table',
        body:
          'States 1 and 4 lie on isotherm T₀. Using pV/T = 2p₀V₀/T₀:<br>' +
          '• <b>State 1:</b> p = 2p₀, V = V₀, <b>T₁ = T₀</b><br>' +
          '• <b>State 2:</b> p = 2p₀, V = 4V₀ ⇒ <b>T₂ = 4T₀</b> (I.B., V×4 ⇒ T×4)<br>' +
          '• <b>State 3:</b> p = p₀, V = 4V₀ ⇒ <b>T₃ = 2T₀</b> (I.C., p÷2 ⇒ T÷2)<br>' +
          '• <b>State 4:</b> p = p₀, V = 2V₀ ⇒ <b>T₄ = T₀</b> (I.B., V÷2 ⇒ T÷2 — closes on isotherm T₀!)'
      },
      {
        label: 'Step 2 — Plot onto the p–T diagram',
        body:
          '• <b>1→2 (I.B. at 2p₀):</b> Horizontal line right from (T₀, 2p₀) to (4T₀, 2p₀).<br>' +
          '• <b>2→3 (I.C. at 4V₀):</b> Straight ray aimed at the origin from (4T₀, 2p₀) down to (2T₀, p₀).<br>' +
          '• <b>3→4 (I.B. at p₀):</b> Horizontal line left from (2T₀, p₀) to (T₀, p₀).<br>' +
          '• <b>4→1 (I.T. at T₀):</b> Vertical line up at T₀ from p₀ to 2p₀.'
      },
      {
        label: 'Step 3 — Plot onto the V–T diagram (check isobar slopes!)',
        body:
          '• <b>1→2 (I.B. at 2p₀):</b> Origin-directed ray from (T₀, V₀) to (4T₀, 4V₀), slope = V₀/T₀.<br>' +
          '• <b>2→3 (I.C. at 4V₀):</b> Horizontal line left from (4T₀, 4V₀) to (2T₀, 4V₀).<br>' +
          '• <b>3→4 (I.B. at p₀):</b> Origin-directed ray from (2T₀, 4V₀) to (T₀, 2V₀), slope = 2V₀/T₀ (<b>2× steeper</b> than 1→2!).<br>' +
          '• <b>4→1 (I.T. at T₀):</b> Vertical line down at T₀ from 2V₀ to V₀.'
      }
    ],
    answer: 'T₁ = T₄ = T₀, T₂ = 4T₀, T₃ = 2T₀ · Verified p–T and V–T plots shown below',
    verify:
      'Closure check: T₁ = T₀ → 4T₀ → 2T₀ → T₀ = T₄ ✓. Slope check on V–T: V = (nR/p)T ⇒ p₀ isobar (slope 2V₀/T₀) sits above and twice as steep as 2p₀ isobar (slope V₀/T₀) ✓.'
  },
  {
    id: 'sample-q6',
    examNum: 'Q6',
    ws: 'Sample Test',
    origNum: 'Q6',
    topic: 't9',
    difficulty: 'Exam',
    title: '3-Stage Cycle (f = 3): Thermal Efficiency η & Entropy Changes ΔS',
    courseSource: 'EP2_mockup_thermo.pdf Q6 (identical to WS3 Cycle f)',
    statement:
      'For the monatomic ideal gas cycle (<b>f = 3</b>, <b>n = const</b>) shown in the figure, where <b>p₁, V₁, T₁</b> are known:<br>' +
      '• <b>1→2:</b> straight line whose dashed extension intercepts the p-axis at <b>(0, ⅔p₁)</b>, ending at <b>V₂ = (3/2)V₁</b>.<br>' +
      '• <b>2→3:</b> isochoric cooling at <b>V = (3/2)V₁</b> down to <b>p₃ = (2/3)p₁</b>.<br>' +
      '• <b>3→1:</b> isothermal compression along <b>T₁</b>.<br><br>' +
      'Determine the <b>thermal efficiency η</b> of the cycle and the <b>entropy changes ΔS₂₃</b> and <b>ΔS₃₁</b>.',
    diagram: 'assets/sample_q6_prompt.svg',
    answerDiagram: 'assets/sample_q6_solution.svg',
    givens: [
      'f = 3 (C_V = 3/2 R, γ = 5/3)',
      'nRT₁ = p₁V₁',
      'State 1: (p₁, V₁, T₁)',
      'Line 1→2 p-intercept: (0, 2/3 p₁)',
      'V₂ = V₃ = (3/2)V₁'
    ],
    logicKey:
      'Write the linear equation p(V) = (2/3)p₁ + (p₁/3V₁)V to find p₂ = (7/6)p₁ and T₂ = (7/4)T₁. Normalize every ΔU, W, and Q in multiples of p₁V₁, sum ONLY Q > 0 legs for Q_in (only 1→2 here), compute η = W_net / Q_in, and integrate ΔS₂₃ (isochoric) and ΔS₃₁ (isothermal).',
    steps: [
      {
        label: 'Step 1 — Find all state parameters (p, V, T)',
        body:
          '• <b>State 1:</b> (p₁, V₁, T₁).<br>' +
          '• <b>State 3</b> (on isotherm T₁ at V₃ = 3/2 V₁): p₃ = p₁V₁/V₃ = <b>(2/3)p₁</b>, T₃ = <b>T₁</b>.<br>' +
          '• <b>State 2</b> (on line through (0, 2/3 p₁) and (V₁, p₁)): p(V) = (2/3)p₁ + (p₁/3V₁)V.<br>' +
          'At V₂ = (3/2)V₁: <b>p₂ = (2/3 + 1/2)p₁ = (7/6)p₁</b>, and <b>T₂ = T₁·(7/6)(3/2) = (7/4)T₁</b>.'
      },
      {
        label: 'Step 2 — Leg-by-leg ΔU, W, and Q in units of p₁V₁',
        body:
          '• <b>1→2 (linear):</b> ΔU₁₂ = (3/2)p₁V₁(7/4 − 1) = (9/8)p₁V₁ = (27/24)p₁V₁; W₁₂ = ½(p₁ + 7/6 p₁)(½V₁) = (13/24)p₁V₁ ⇒ <b>Q₁₂ = (40/24)p₁V₁ = (5/3)p₁V₁ > 0</b> (since dp > 0 and dV > 0 everywhere).<br>' +
          '• <b>2→3 (isochoric):</b> W₂₃ = 0; Q₂₃ = ΔU₂₃ = <b>−(9/8)p₁V₁ < 0</b>.<br>' +
          '• <b>3→1 (isothermal at T₁):</b> ΔU₃₁ = 0; Q₃₁ = W₃₁ = p₁V₁ ln(V₁ / 3/2 V₁) = <b>−p₁V₁ ln(3/2) < 0</b>.'
      },
      {
        label: 'Step 3 — Thermal efficiency η',
        body:
          'Only 1→2 absorbs heat: Q_in = (40/24)p₁V₁. Net work: W_net = [13/24 − ln(3/2)] p₁V₁.<br>' +
          '<b>η = W_net / Q_in = [13 − 24 ln(3/2)] / 40 ≈ 0.08172 = 8.17%</b>.'
      },
      {
        label: 'Step 4 — Entropy changes ΔS₂₃ and ΔS₃₁',
        body:
          '• <b>2→3 (isochoric):</b> ΔS₂₃ = (3/2)(p₁V₁/T₁) ln(T₃/T₂) = <b>(3/2)(p₁V₁/T₁) ln(4/7)</b> ≈ −0.8394 p₁V₁/T₁.<br>' +
          '• <b>3→1 (isothermal):</b> ΔS₃₁ = Q₃₁/T₁ = <b>(p₁V₁/T₁) ln(2/3)</b> ≈ −0.4055 p₁V₁/T₁.'
      }
    ],
    answer: 'η = [13 − 24 ln(3/2)] / 40 ≈ 8.17% &nbsp;·&nbsp; ΔS₂₃ = (3/2)(p₁V₁/T₁) ln(4/7) &nbsp;·&nbsp; ΔS₃₁ = (p₁V₁/T₁) ln(2/3)',
    verify:
      '1st Law: Q_net = (40/24 − 27/24 − ln 3/2)p₁V₁ = W_net ✓. Carnot bound: η_C = 1 − 4/7 = 42.9% > 8.17% ✓. Entropy closure: ΔS₁₂ + ΔS₂₃ + ΔS₃₁ = 0 ✓. Note: handwritten key truncates 0.0817 to 8.1%.'
  }
];
