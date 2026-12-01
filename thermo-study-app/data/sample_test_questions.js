// EP2 Thermodynamics Sample Midterm Questions (Q1–Q6) — Full Exam-Form Verified Solutions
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
      'R₀ = 5 cm ⇒ D₀ = 2R₀ = 10 cm',
      'T₀ = 20 °C, T_plate = 50 °C (ΔT_Cu = +30 K)',
      'α_Al = 2.4 × 10⁻⁵ K⁻¹',
      'α_Cu = 1.8 × 10⁻⁵ K⁻¹',
      'ρ₂₀(Al) = 2.7 g/cm³'
    ],
    logicKey:
      'A hole in a heated metal plate expands at the exact same linear rate α_Cu as a solid disk of copper. Match d(50 °C) = D₀ to find d₀, shrink the Al sphere to d₀ using α_Al, and use mass conservation ρ(T) = ρ₀ / (1 + 3αΔT) for volumetric density change.',
    steps: [
      {
        label: 'Step 1 — Given Data, Geometry & Governing Expansion Laws',
        body:
          'Write down every given quantity cleanly at the reference temperature <span class="math">T₀ = 20 °C</span>:<br>' +
          '<div class="ex-sub">• Aluminum sphere diameter at 20 °C: <span class="math">D₀ = 2 R₀ = 2(5 cm) = 10 cm</span><br>' +
          '• Copper plate heating interval: <span class="math">ΔT_Cu = 50 °C − 20 °C = +30 °C = +30 K</span><br>' +
          '• Linear expansion coefficients: <span class="math">α_Al = 2.4 × 10<sup>−5</sup> K<sup>−1</sup></span>, <span class="math">α_Cu = 1.8 × 10<sup>−5</sup> K<sup>−1</sup></span><br>' +
          '• Aluminum room-temperature density: <span class="math">ρ₂₀ = 2.7 g/cm³</span></div>' +
          '<strong>Key Physical Principle:</strong> Heating a copper plate expands a circular hole inside it at the exact same linear rate as a solid copper disk: <span class="math">d(T) = d₀(1 + α_Cu ΔT)</span>.'
      },
      {
        label: 'Step 2 — Part (a): Hole Diameter d₀ at Room Temperature (20 °C)',
        body:
          'At <span class="math">T = 50 °C</span>, the expanded copper hole just matches the 20 °C aluminum sphere diameter (<span class="math">d(50 °C) = D₀</span>). Isolate <span class="math">d₀</span> symbolically first:<br>' +
          '<div class="ex-eq">d₀ (1 + α_Cu ΔT_Cu) = D₀ &nbsp;⇒&nbsp; d₀ = D₀ / (1 + α_Cu ΔT_Cu)</div>' +
          'Substitute numerical values with units:<br>' +
          '<div class="ex-eq">1 + α_Cu ΔT_Cu = 1 + (1.8 × 10<sup>−5</sup> K<sup>−1</sup>)(30 K) = 1 + 0.00054 = 1.00054</div>' +
          '<div class="ex-eq">d₀ = (10 cm) / 1.00054 = 9.994603 cm ≈ <strong>9.9946 cm</strong></div>' +
          '<span class="ex-box">(a) d₀ = 9.9946 cm</span>' +
          '<div class="ex-note"><strong>Exam Precision Tip:</strong> Keep at least <strong>4 decimal places</strong> (<span class="math">9.9946 cm</span>)! Rounding to 10.0 cm wipes out the entire thermal clearance (<span class="math">0.0054 cm</span>) needed for Part (b).</div>'
      },
      {
        label: 'Step 3 — Part (b): Cooling Temperature for the Al Sphere (Plate at 20 °C)',
        body:
          'Now keep the copper hole fixed at <span class="math">d₀</span> and cool the aluminum sphere until its diameter shrinks to <span class="math">d₀</span>:<br>' +
          '<div class="ex-eq">D₀ (1 + α_Al ΔT_Al) = d₀ &nbsp;⇒&nbsp; ΔT_Al = (d₀ / D₀ − 1) / α_Al</div>' +
          'Substitute the unrounded ratio <span class="math">d₀ / D₀ = 1 / 1.00054</span>:<br>' +
          '<div class="ex-eq">ΔT_Al = (1 / 1.00054 − 1) / (2.4 × 10<sup>−5</sup> K<sup>−1</sup>) = (−0.00053971) / (2.4 × 10<sup>−5</sup>) = −22.488 °C</div>' +
          '<div class="ex-eq">T = T₀ + ΔT_Al = 20 °C − 22.488 °C = <strong>−2.49 °C</strong></div>' +
          '<div class="ex-sub"><i>Alternative using rounded d₀ = 9.9946 cm (as in handwritten key):</i> <span class="math">ΔT_Al = (9.9946 − 10) / (10 × 2.4×10<sup>−5</sup>) = −22.5 °C ⇒ T = 20 − 22.5 = −2.5 °C</span>.</div>' +
          '<span class="ex-box">(b) T = −2.49 °C (≈ −2.5 °C)</span>'
      },
      {
        label: 'Step 4 — Part (c): Density of Aluminum at 100 °C',
        body:
          'Mass is conserved (<span class="math">m = ρ₂₀ V₂₀ = ρ₁₀₀ V₁₀₀</span>) while volume expands isotropically (<span class="math">β_Al = 3α_Al</span>) over <span class="math">ΔT = 100 − 20 = 80 K</span>:<br>' +
          '<div class="ex-eq">ρ₁₀₀ = m / V₁₀₀ = ρ₂₀ / (1 + 3 α_Al ΔT)</div>' +
          'Compute denominator and divide:<br>' +
          '<div class="ex-eq">1 + 3 α_Al ΔT = 1 + 3(2.4 × 10<sup>−5</sup> K<sup>−1</sup>)(80 K) = 1 + 0.00576 = 1.00576</div>' +
          '<div class="ex-eq">ρ₁₀₀ = (2.7 g/cm³) / 1.00576 = 2.684537 g/cm³ ≈ <strong>2.6845 g/cm³</strong></div>' +
          '<span class="ex-box">(c) ρ₁₀₀ = 2.6845 g/cm³</span>' +
          '<div class="ex-note"><strong>Handwritten Key Check:</strong> The sample key writes the exact formula <span class="math">2.7 / (1 + 3·2.4×10<sup>−5</sup>·80)</span> but slips on the last digit (writing <code>2.6848</code>). True value is <strong>2.6845 g/cm³</strong> (confirmed by exact cubic <span class="math">2.7 / 1.00192³ = 2.68451</span>).</div>'
      }
    ],
    answer: '(a) d₀ = 9.9946 cm &nbsp;·&nbsp; (b) T = −2.49 °C (≈ −2.5 °C) &nbsp;·&nbsp; (c) ρ₁₀₀ = 2.6845 g/cm³',
    verify:
      'Ratio check on (b): |ΔT_Al| ≈ (α_Cu/α_Al)ΔT_Cu = (1.8/2.4)×30 = 22.5 °C ✓. Exact cubic check on (c): 2.7 / (1.00192)³ = 2.68451 g/cm³ ✓.'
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
      'm_ice = 5 kg: −10 °C → 0 °C (melt) → 20 °C',
      'T_steam = 100 °C → 20 °C water; η = 0.80',
      'c_ice = 2.1 kJ/(kg·°C), c_w = 4.2 kJ/(kg·°C)',
      'L_melt = 334 kJ/kg, L_boil = 2250 kJ/kg',
      'L_burn = 40 MJ/kg = 40,000 kJ/kg'
    ],
    logicKey:
      'Split the cold side into 3 distinct stages (−10→0 °C ice warming, 0 °C melting, 0→20 °C water warming) and the hot steam into 2 stages (condense at 100 °C + cool condensate 100→20 °C). Equate Q_abs = Q_rel; for fuel oil, divide Q_useful by efficiency η before dividing by L_burn.',
    steps: [
      {
        label: 'Step 1 — Given Constants in Unified kJ–kg Units & Phase Map',
        body:
          'Standardize all MJ values to <strong>kJ</strong> first so no factor-of-1000 error can happen:<br>' +
          '<div class="ex-sub">• <span class="math">m_ice = 5 kg</span>, <span class="math">T_i = −10 °C → T_f = 20 °C</span><br>' +
          '• <span class="math">c_ice = 2.1 kJ/(kg·°C)</span>, <span class="math">c_w = 4.2 kJ/(kg·°C)</span>, <span class="math">L_melt = 334 kJ/kg</span><br>' +
          '• <span class="math">L_boil = 2.25 MJ/kg = 2,250 kJ/kg</span>, <span class="math">L_burn = 40 MJ/kg = 40,000 kJ/kg</span>, <span class="math">η = 0.80</span></div>' +
          '<strong>Energy Conservation (Isolated Mixing):</strong> <span class="math">Q_absorbed (ice) = Q_released (steam)</span>.'
      },
      {
        label: 'Step 2 — 3-Stage Cold-Side Heat Absorbed (Q_abs)',
        body:
          'Compute each segment of the ice’s temperature–energy curve explicitly:<br>' +
          '1. Warm solid ice from <span class="math">−10 °C → 0 °C</span> (<span class="math">ΔT₁ = +10 °C</span>):<br>' +
          '<div class="ex-eq">Q₁ = m_ice c_ice ΔT₁ = (5 kg)(2.1 kJ/(kg·°C))(10 °C) = 105 kJ</div>' +
          '2. Melt ice at constant <span class="math">0 °C</span> (<span class="math">Q* = m L_melt</span>):<br>' +
          '<div class="ex-eq">Q₂ = m_ice L_melt = (5 kg)(334 kJ/kg) = 1,670 kJ</div>' +
          '3. Warm melted liquid water from <span class="math">0 °C → 20 °C</span> (<span class="math">ΔT₃ = +20 °C</span>):<br>' +
          '<div class="ex-eq">Q₃ = m_ice c_w ΔT₃ = (5 kg)(4.2 kJ/(kg·°C))(20 °C) = 420 kJ</div>' +
          'Total useful heat required:<br>' +
          '<div class="ex-eq">Q_abs = Q₁ + Q₂ + Q₃ = 105 + 1,670 + 420 = <strong>2,195 kJ</strong></div>'
      },
      {
        label: 'Step 3 — Part (a): 2-Stage Steam Heat Released & Required Steam Mass',
        body:
          'Unknown mass <span class="math">m_steam</span> of 100 °C steam releases heat in two stages: condensation at 100 °C, then cooling the condensed water from <span class="math">100 °C → 20 °C</span> (<span class="math">ΔT′ = 80 °C</span>):<br>' +
          '<div class="ex-eq">Q_rel = m_steam L_boil + m_steam c_w (100 − 20) = m_steam (2,250 + 4.2 × 80) = m_steam (2,250 + 336) = 2,586 m_steam kJ</div>' +
          'Set <span class="math">Q_rel = Q_abs</span> and solve for <span class="math">m_steam</span>:<br>' +
          '<div class="ex-eq">m_steam = Q_abs / (L_boil + c_w · 80) = (2,195 kJ) / (2,586 kJ/kg) = 0.84880 kg ≈ <strong>0.85 kg</strong></div>' +
          '<span class="ex-box">(a) m_steam = 0.8488 kg ≈ 0.85 kg</span>' +
          '<div class="ex-note"><strong>CRITICAL Handwritten Key Catch:</strong> The sample key sets up the exact same fraction <span class="math">2195 / 2586</span>, yet boxes <code>0.89 kg</code> by mistake! Forward check proves <span class="math">0.8488 × 2586 = 2195 kJ</span> (whereas <span class="math">0.89 × 2586 = 2302 kJ</span> — off by 107 kJ!).</div>'
      },
      {
        label: 'Step 4 — Part (b): Required Mass of Fuel Oil at η = 80%',
        body:
          'Only 80% of the oil’s combustion heat reaches the ice/water (<span class="math">Q_useful = Q_abs = 2,195 kJ</span>). Solve symbolically for <span class="math">Q_total</span> and <span class="math">m_oil</span>:<br>' +
          '<div class="ex-eq">η = Q_useful / Q_total &nbsp;⇒&nbsp; Q_total = Q_abs / η = (2,195 kJ) / 0.80 = <strong>2,743.75 kJ</strong> (≈ 2,744 kJ)</div>' +
          '<div class="ex-eq">m_oil = Q_total / L_burn = (2,743.75 kJ) / (40,000 kJ/kg) = 0.06859 kg ≈ <strong>0.069 kg (≈ 0.07 kg)</strong></div>' +
          '<span class="ex-box">(b) Q_total = 2,743.75 kJ &nbsp;·&nbsp; m_oil = 0.0686 kg (≈ 0.07 kg)</span>'
      }
    ],
    answer: '(a) m_steam = 0.8488 kg ≈ 0.85 kg &nbsp;·&nbsp; (b) Q_total = 2,743.75 kJ, m_oil = 0.0686 kg ≈ 0.07 kg',
    verify:
      'Forward check: 0.84880 × 2586 = 2195.0 kJ ✓; 0.068594 × 40,000 × 0.80 = 2195.0 kJ ✓. Note: the key’s Part (b) uses the correct 2195 kJ numerator to obtain 0.07 kg, confirming 0.89 kg in Part (a) was purely an arithmetic slip.'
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
      'T₀ = 80 °C (353 K), T_b = 20 °C (293 K)',
      'V = 20 cm³ (rigid sealed volume — cancels out!)',
      'Lid area A = 15 cm² = 15 × 10⁻⁴ m²',
      'Atmospheric pressure p₀ = 10⁵ Pa'
    ],
    logicKey:
      'A sealed rigid jar means n = const and V = const (isochoric cooling: p_b/T_b = p₀/T₀ in Kelvin). Notice V = 20 cm³ cancels out completely! The net downward suction force on the lid is F = (p₀ − p_b)·A.',
    steps: [
      {
        label: 'Step 1 — Given Data, SI/Kelvin Conversions & Process Identification',
        body:
          'Convert all temperatures to <strong>Kelvin</strong> and lid area to <strong>m²</strong> before computing:<br>' +
          '<div class="ex-sub">• Initial state (sealed immediately at atmospheric pressure): <span class="math">p₀ = 10<sup>5</sup> Pa</span>, <span class="math">T₀ = 80 + 273 = 353 K</span> <i>(exact: 353.15 K)</i><br>' +
          '• Final state (room temperature): <span class="math">T_b = 20 + 273 = 293 K</span> <i>(exact: 293.15 K)</i><br>' +
          '• Lid cross-sectional area: <span class="math">A = 15 cm² = 15 × 10<sup>−4</sup> m² = 1.5 × 10<sup>−3</sup> m²</span><br>' +
          '• Air volume <span class="math">V = 20 cm³ = const</span> (rigid glass jar, sealed lid ⇒ <span class="math">n = const, V = const</span>)</div>' +
          '<strong>Process Type:</strong> <strong>Isochoric cooling (I.C.)</strong>. Notice <span class="math">V = 20 cm³</span> is intentionally extra data — it cancels out of Gay-Lussac’s law!'
      },
      {
        label: 'Step 2 — Internal Pressure p_b at Thermal Equilibrium (Gay-Lussac’s Law)',
        body:
          'Apply the isochoric gas law symbolically first:<br>' +
          '<div class="ex-eq">p₀ / T₀ = p_b / T_b &nbsp;⇒&nbsp; p_b = p₀ · (T_b / T₀)</div>' +
          'Substitute Kelvin temperatures (using 273 K offset to match the sample key):<br>' +
          '<div class="ex-eq">p_b = (10<sup>5</sup> Pa) × (293 K / 353 K) = 83,002.8 Pa ≈ <strong>83,003 Pa</strong></div>' +
          '<div class="ex-sub"><i>(Using exact 273.15 K gives <span class="math">p_b = 10<sup>5</sup> × (293.15/353.15) = 83,010.1 Pa</span> — same 3-sig-fig final force.)</i></div>'
      },
      {
        label: 'Step 3 — Free-Body Force Balance on the Lid & Final Boxed Answer',
        body:
          'External atmospheric air pushes <em>downward</em> on the lid with <span class="math">F₀ = p₀ A</span>, while the cooler trapped air inside pushes <em>upward</em> with <span class="math">F_b = p_b A</span>. The net force pressing the lid onto the jar rim is:<br>' +
          '<div class="ex-eq">F_net = F₀ − F_b = (p₀ − p_b) A = p₀ A (1 − T_b / T₀)</div>' +
          'Substitute with strict SI units (<span class="math">Pa · m² = (N/m²)·m² = N</span>):<br>' +
          '<div class="ex-eq">F_net = (100,000 Pa − 83,002.8 Pa) × (1.5 × 10<sup>−3</sup> m²) = (16,997.2 Pa)(1.5 × 10<sup>−3</sup> m²) = <strong>25.496 N ≈ 25.5 N</strong></div>' +
          '<span class="ex-box">p_b = 83,003 Pa &nbsp;·&nbsp; F_net = 25.5 N</span>' +
          '<div class="ex-note"><strong>Two Classic Exam Traps Avoided:</strong> (1) Using <span class="math">20/80</span> in °C gives a wildly wrong <span class="math">p_b = 25 kPa</span>; (2) Remember <span class="math">1 cm² = 10<sup>−4</sup> m²</span> (NOT <span class="math">10<sup>−2</sup> m²</span>)!</div>'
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
      'Bottom (1): V₁ = 10 cm³ = 10 × 10⁻⁶ m³, T₁ = 283 K, p₁ = 290 kPa',
      'Surface (2): T₂ = 293 K, p₂ = 100 kPa',
      'M(CO₂) = 12 + 2(16) = 44 g/mol',
      'R = 8.314 J/(mol·K)'
    ],
    logicKey:
      'Fixed gas mass (n = const) lets you apply the combined gas law p₁V₁/T₁ = p₂V₂/T₂ directly in cm³ & kPa (with Kelvin T!) for Part (a). For Part (b), convert ALL quantities to SI (Pa, m³, K) inside m = M·pV / (RT) to get mass in grams.',
    steps: [
      {
        label: 'Step 1 — Given Data, Kelvin & SI Conversions',
        body:
          'Assume no gas dissolves into the lake water (<span class="math">n = const</span>). List both states clearly:<br>' +
          '<div class="ex-sub">• <strong>State 1 (Lake Bottom):</strong> <span class="math">V₁ = 10 cm³ = 10 × 10<sup>−6</sup> m³</span>, <span class="math">p₁ = 290 kPa = 2.90 × 10<sup>5</sup> Pa</span>, <span class="math">T₁ = 10 + 273 = 283 K</span> <i>(283.15 K)</i><br>' +
          '• <strong>State 2 (Surface):</strong> <span class="math">p₂ = 100 kPa = 1.00 × 10<sup>5</sup> Pa</span>, <span class="math">T₂ = 20 + 273 = 293 K</span> <i>(293.15 K)</i><br>' +
          '• <strong>Gas constants:</strong> <span class="math">M(CO₂) = 12 + 2(16) = 44 g/mol</span>, <span class="math">R = 8.314 J/(mol·K)</span></div>'
      },
      {
        label: 'Step 2 — Part (a): Bubble Volume V₂ at the Surface',
        body:
          'Apply the combined gas law symbolically and isolate <span class="math">V₂</span>:<br>' +
          '<div class="ex-eq">p₁ V₁ / T₁ = p₂ V₂ / T₂ &nbsp;⇒&nbsp; V₂ = V₁ · (p₁ / p₂) · (T₂ / T₁)</div>' +
          'Because <span class="math">p₁ / p₂</span> is a ratio (kPa cancels) and <span class="math">V₁</span> is in <span class="math">cm³</span>, <span class="math">V₂</span> comes out directly in <span class="math">cm³</span>:<br>' +
          '<div class="ex-eq">V₂ = (10 cm³) × (290 kPa / 100 kPa) × (293 K / 283 K) = 29 × 1.03534 cm³ = <strong>30.025 cm³ ≈ 30 cm³</strong></div>' +
          '<span class="ex-box">(a) V₂ = 30.02 cm³ (≈ 30 cm³)</span>' +
          '<div class="ex-note"><strong>Physical Check:</strong> Pressure drops almost 3× (290→100 kPa) while Kelvin temperature rises slightly (+3.5%), so the bubble must expand to just over 3× its initial volume (~30 cm³)!</div>'
      },
      {
        label: 'Step 3 — Part (b): Mass of CO₂ in the Bubble (Strict SI Pipeline)',
        body:
          'Write the ideal gas law and rearrange symbolically for mass <span class="math">m</span> (using the exact given bottom state 1 to avoid any rounding error from Part a):<br>' +
          '<div class="ex-eq">p₁ V₁ = (m / M) R T₁ &nbsp;⇒&nbsp; m = (M · p₁ · V₁) / (R · T₁)</div>' +
          'Substitute strictly in SI (<span class="math">Pa, m³, K</span>) while keeping <span class="math">M</span> in <span class="math">g/mol</span> so <span class="math">m</span> emerges directly in grams:<br>' +
          '<div class="ex-eq">m = [(44 g/mol)(290 × 10<sup>3</sup> Pa)(10 × 10<sup>−6</sup> m³)] / [(8.314 J/(mol·K))(283 K)]</div>' +
          '<div class="ex-eq">m = (127.6 g·J/mol) / (2,352.86 J/mol) = <strong>0.05423 g ≈ 0.0542 g</strong></div>' +
          '<span class="ex-box">(b) m = 0.0542 g (54.2 mg)</span>' +
          '<div class="ex-note"><strong>Exam Power-of-10 Check:</strong> <span class="math">290×10³ × 10×10⁻⁶ = 2.90 J</span> (about 3 Joules of <span class="math">pV</span>). Always check the exponents <span class="math">10³ × 10⁻⁶ = 10⁻³</span>!</div>'
      }
    ],
    answer: '(a) V₂ = 30.02 cm³ ≈ 30 cm³ &nbsp;·&nbsp; (b) m = 0.0542 g',
    verify:
      'Conservation cross-check from surface state (10⁵ Pa, 30.025×10⁻⁶ m³, 293 K): m = 44×3.0025 / (8.314×293) = 0.05423 g ✓. Matches handwritten key identically.'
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
      '<i>Exam Method: Build your 4-state (p, V, T) table first, label every axis tick, and draw origin-directed dashed guide rays for every isochor on p–T and every isobar on V–T!</i>',
    diagram: 'assets/sample_q5_prompt.svg',
    answerDiagram: 'assets/sample_q5_solution.svg',
    givens: [
      'State 1: (2p₀, V₀, T₀)',
      '1→2: Isobaric (2p₀) to 4V₀',
      '2→3: Isochoric (4V₀) down to p₀',
      '3→4: Isobaric (p₀) back to 2V₀',
      '4→1: Isothermal along T₀'
    ],
    logicKey:
      'Use the Week 12 State-Table method: compute (p, V, T) for all 4 vertices from pV/T = const, then map each process. On V–T, isobars are straight rays through the origin with slope nR/p — so lower pressure p₀ (3→4) MUST be twice as steep as 2p₀ (1→2)!',
    steps: [
      {
        label: 'Step 1 — Week 12 State Table: Compute (p, V, T) at All 4 Vertices',
        body:
          'States 1 and 4 both lie on the labeled isotherm <span class="math">T₀</span>. From State 1, the constant ideal-gas invariant is <span class="math">pV / T = 2p₀V₀ / T₀</span>. Step clockwise around all four vertices:<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>p</th><th>V</th><th>T = T₀ · (pV / 2p₀V₀)</th><th>Verification (pV/T)</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>2p₀</td><td>V₀</td><td><strong>T₁ = T₀</strong></td><td>2p₀V₀ / T₀ ✓</td></tr>' +
          '<tr><td><strong>2</strong></td><td>2p₀</td><td>4V₀</td><td>T₂ = T₁(4V₀/V₀) = <strong>4T₀</strong></td><td>8p₀V₀ / 4T₀ = 2p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>3</strong></td><td>p₀</td><td>4V₀</td><td>T₃ = T₂(p₀/2p₀) = <strong>2T₀</strong></td><td>4p₀V₀ / 2T₀ = 2p₀V₀/T₀ ✓</td></tr>' +
          '<tr><td><strong>4</strong></td><td>p₀</td><td>2V₀</td><td>T₄ = T₃(2V₀/4V₀) = <strong>T₀</strong></td><td>2p₀V₀ / T₀ ✓ (closes on T₀!)</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Branch Mapping Table (p–T and V–T Geometry Rules)',
        body:
          'Translate each thermodynamic process into its exact geometric shape on both target planes:<br>' +
          '<table class="ex-tbl"><thead><tr><th>Leg</th><th>Process Type</th><th>On p–T Diagram</th><th>On V–T Diagram</th></tr></thead><tbody>' +
          '<tr><td><strong>1→2</strong></td><td><strong>I.B.</strong> (p = 2p₀)</td><td>Horizontal right: (T₀, 2p₀) → (4T₀, 2p₀)</td><td><strong>Origin-ray</strong> up-right: (T₀, V₀) → (4T₀, 4V₀), slope V₀/T₀</td></tr>' +
          '<tr><td><strong>2→3</strong></td><td><strong>I.C.</strong> (V = 4V₀)</td><td><strong>Origin-ray</strong> down-left: (4T₀, 2p₀) → (2T₀, p₀)</td><td>Horizontal left: (4T₀, 4V₀) → (2T₀, 4V₀)</td></tr>' +
          '<tr><td><strong>3→4</strong></td><td><strong>I.B.</strong> (p = p₀)</td><td>Horizontal left: (2T₀, p₀) → (T₀, p₀)</td><td><strong>Origin-ray</strong> down-left: (2T₀, 4V₀) → (T₀, 2V₀), slope 2V₀/T₀</td></tr>' +
          '<tr><td><strong>4→1</strong></td><td><strong>I.T.</strong> (T = T₀)</td><td>Vertical up at T₀: p₀ → 2p₀</td><td>Vertical down at T₀: 2V₀ → V₀</td></tr></tbody></table>'
      },
      {
        label: 'Step 3 — Exam Drawing Checklist & Slope-Ordering Verification',
        body:
          'Before finalizing your sketch on the exam paper, verify these <strong>4 grader-checked details</strong>:<br>' +
          '<div class="ex-sub">1. <strong>Axis ticks labeled:</strong> <span class="math">T₀, 2T₀, 4T₀</span> on both horizontal <span class="math">T</span> axes; <span class="math">p₀, 2p₀</span> on <span class="math">p–T</span>; <span class="math">V₀, 2V₀, 4V₀</span> on <span class="math">V–T</span>.<br>' +
          '2. <strong>Dashed origin extensions drawn:</strong> Extend <span class="math">2 → 3</span> dashed to <span class="math">(0, 0)</span> on <span class="math">p–T</span>; extend BOTH <span class="math">1 → 2</span> and <span class="math">3 → 4</span> dashed to <span class="math">(0, 0)</span> on <span class="math">V–T</span>.<br>' +
          '3. <strong>Isobar slope order on V–T:</strong> Because <span class="math">V = (nR/p)T</span>, lower pressure <span class="math">p₀</span> (leg <span class="math">3→4</span>, slope <span class="math">2V₀/T₀</span>) MUST sit <strong>above and 2× steeper</strong> than <span class="math">2p₀</span> (leg <span class="math">1→2</span>, slope <span class="math">V₀/T₀</span>)!<br>' +
          '4. <strong>Cycle arrows & vertex numbers (1, 2, 3, 4):</strong> Clockwise on <span class="math">p–V</span> and <span class="math">p–T</span>, counter-clockwise on <span class="math">V–T</span>.</div>' +
          '<span class="ex-box">T₁ = T₄ = T₀ · T₂ = 4T₀ · T₃ = 2T₀ (See verified 3-panel plot below)</span>'
      }
    ],
    answer: 'T₁ = T₄ = T₀, T₂ = 4T₀, T₃ = 2T₀ · Verified p–T and V–T plots shown below',
    verify:
      'Closure check: T₁ = T₀ → 4T₀ → 2T₀ → T₀ = T₄ ✓. Slope check on V–T: p₀ isobar (slope 2V₀/T₀) sits above and twice as steep as 2p₀ isobar (slope V₀/T₀) ✓.'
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
      'f = 3 ⇒ C_V = (3/2)R, C_p = (5/2)R, γ = 5/3',
      'nRT₁ = p₁V₁ ⇒ nR = p₁V₁/T₁',
      'State 1: (p₁, V₁, T₁)',
      'Line 1→2 p-intercept: (0, 2/3 p₁)',
      'V₂ = V₃ = (3/2)V₁'
    ],
    logicKey:
      'Write the linear equation p(V) = (2/3)p₁ + (p₁/3V₁)V to find p₂ = (7/6)p₁ and T₂ = (7/4)T₁. Normalize every ΔU, W, and Q in multiples of p₁V₁, sum ONLY Q > 0 legs for Q_in (only 1→2 here), compute η = W_net / Q_in, and integrate ΔS₂₃ (isochoric) and ΔS₃₁ (isothermal).',
    steps: [
      {
        label: 'Step 1 — Derive State 2 & State 3 Parameters (Complete State Table)',
        body:
          'First find the equation of straight line <span class="math">1 → 2</span> passing through <span class="math">(0, ⅔p₁)</span> and <span class="math">(V₁, p₁)</span>:<br>' +
          '<div class="ex-eq">slope = (p₁ − ⅔p₁) / (V₁ − 0) = p₁ / (3V₁) &nbsp;⇒&nbsp; p(V) = (2/3)p₁ + (p₁ / 3V₁) V</div>' +
          'Evaluate at <span class="math">V₂ = (3/2)V₁</span>:<br>' +
          '<div class="ex-eq">p₂ = (2/3)p₁ + (p₁ / 3V₁)(3/2 V₁) = (2/3 + 1/2) p₁ = <strong>(7/6) p₁</strong></div>' +
          '<div class="ex-eq">T₂ = T₁ · (p₂ V₂) / (p₁ V₁) = T₁ (7/6)(3/2) = <strong>(7/4) T₁</strong></div>' +
          'State 3 lies on isotherm <span class="math">T₁</span> at <span class="math">V₃ = (3/2)V₁</span> ⇒ <span class="math">p₃ = p₁V₁ / V₃ = (2/3)p₁</span>.<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>p</th><th>V</th><th>T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>p₁</td><td>V₁</td><td>T₁</td></tr>' +
          '<tr><td><strong>2</strong></td><td>(7/6)p₁</td><td>(3/2)V₁</td><td>(7/4)T₁</td></tr>' +
          '<tr><td><strong>3</strong></td><td>(2/3)p₁</td><td>(3/2)V₁</td><td>T₁</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Leg-by-Leg Energy Ledger (ΔU, W, Q) in Multiples of p₁V₁',
        body:
          'Use <span class="math">nR = p₁V₁/T₁</span> and <span class="math">n C_V = (3/2) p₁V₁/T₁</span>:<br>' +
          '• <strong>1 → 2 (Slanted linear expansion; dp > 0 and dV > 0 everywhere ⇒ δQ > 0 on entire leg):</strong><br>' +
          '<div class="ex-eq">ΔU₁₂ = (3/2) p₁V₁ (7/4 − 1) = (3/2)(3/4) p₁V₁ = (9/8) p₁V₁ = (27/24) p₁V₁</div>' +
          '<div class="ex-eq">W₁₂ = ½ (p₁ + p₂)(V₂ − V₁) = ½ (1 + 7/6)(1/2) p₁V₁ = (13/24) p₁V₁</div>' +
          '<div class="ex-eq">Q₁₂ = ΔU₁₂ + W₁₂ = (27/24 + 13/24) p₁V₁ = (40/24) p₁V₁ = <strong>(5/3) p₁V₁ &gt; 0</strong></div>' +
          '• <strong>2 → 3 (Isochoric cooling):</strong><br>' +
          '<div class="ex-eq">W₂₃ = 0, &nbsp;&nbsp; Q₂₃ = ΔU₂₃ = (3/2) p₁V₁ (1 − 7/4) = −(9/8) p₁V₁ &lt; 0 &nbsp;(rejected)</div>' +
          '• <strong>3 → 1 (Isothermal compression at T₁):</strong><br>' +
          '<div class="ex-eq">ΔU₃₁ = 0, &nbsp;&nbsp; Q₃₁ = W₃₁ = ∫ (p₁V₁/V) dV = p₁V₁ ln(V₁ / (3/2)V₁) = <strong>−p₁V₁ ln(3/2) &lt; 0</strong> &nbsp;(rejected)</div>'
      },
      {
        label: 'Step 3 — Thermal Efficiency η = W_net / Q_in',
        body:
          'Only branch <span class="math">1 → 2</span> absorbs heat, so <span class="math">Q_in = Q₁₂ = (40/24) p₁V₁</span>. Net work per cycle is:<br>' +
          '<div class="ex-eq">W_net = W₁₂ + W₂₃ + W₃₁ = [ 13/24 − ln(3/2) ] p₁V₁ ≈ 0.13620 p₁V₁</div>' +
          'Divide <span class="math">W_net</span> by <span class="math">Q_in</span> (multiply numerator and denominator by 24):<br>' +
          '<div class="ex-eq">η = [ 13/24 − ln(3/2) ] / (40/24) = <strong>[ 13 − 24 ln(3/2) ] / 40 ≈ 0.08172 = 8.17%</strong></div>' +
          '<span class="ex-box">η = [13 − 24 ln(3/2)] / 40 ≈ 8.17%</span>' +
          '<div class="ex-note"><strong>Handwritten Key Check:</strong> Exact symbolic match! Numerically, <span class="math">0.08172</span> rounds to <strong>8.17%</strong> (the handwritten key truncates to <code>8.1%</code>). Also verify <span class="math">0 &lt; η (8.17%) &lt; η_Carnot = 1 − 4/7 = 42.9%</span> ✓.</div>'
      },
      {
        label: 'Step 4 — Entropy Changes ΔS₂₃ and ΔS₃₁ (with Sign & Closure Check)',
        body:
          'Compute the two requested reversible entropy integrals explicitly:<br>' +
          '1. <strong>Process 2 → 3 (Isochoric cooling, δQ = n C_V dT):</strong><br>' +
          '<div class="ex-eq">ΔS₂₃ = ∫<sub>T₂</sub><sup>T₃</sup> (n C_V / T) dT = (3/2)(p₁V₁/T₁) ln(T₃ / T₂) = <strong>(3/2)(p₁V₁/T₁) ln(4/7) ≈ −0.8394 p₁V₁/T₁</strong></div>' +
          '2. <strong>Process 3 → 1 (Isothermal compression at T₁):</strong><br>' +
          '<div class="ex-eq">ΔS₃₁ = Q₃₁ / T₁ = [p₁V₁ ln(V₁ / V₃)] / T₁ = <strong>(p₁V₁/T₁) ln(2/3) ≈ −0.4055 p₁V₁/T₁</strong></div>' +
          '<span class="ex-box">ΔS₂₃ = (3/2)(p₁V₁/T₁) ln(4/7) &nbsp;·&nbsp; ΔS₃₁ = (p₁V₁/T₁) ln(2/3)</span>' +
          '<div class="ex-sub"><strong>Closure verification (bonus check):</strong> <span class="math">ΔS₁₂ = (p₁V₁/T₁)[(3/2)ln(7/4) + ln(3/2)] ≈ +1.2449 p₁V₁/T₁</span> ⇒ <span class="math">ΔS₁₂ + ΔS₂₃ + ΔS₃₁ = +1.2449 − 0.8394 − 0.4055 = 0.0000</span> ✓.</div>'
      }
    ],
    answer: 'η = [13 − 24 ln(3/2)] / 40 ≈ 8.17% &nbsp;·&nbsp; ΔS₂₃ = (3/2)(p₁V₁/T₁) ln(4/7) &nbsp;·&nbsp; ΔS₃₁ = (p₁V₁/T₁) ln(2/3)',
    verify:
      '1st Law: Q_net = (40/24 − 27/24 − ln 3/2)p₁V₁ = W_net ✓. Carnot bound: η_C = 1 − 4/7 = 42.9% > 8.17% ✓. Entropy closure: ΔS₁₂ + ΔS₂₃ + ΔS₃₁ = 0 ✓.'
  }
];
