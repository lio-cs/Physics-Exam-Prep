// Worksheet 1 — Section 2: Phase Change & Calorimetry (Questions 794–813, 20 problems)
// Grouped into Topic t3 (Heat Transfer, Power & Energy Conversion) and Topic t4 (Calorimetry, Mixtures & Phase Transitions)
window.ALL_QUESTIONS.push(
  // ================= TOPIC 3: HEAT TRANSFER, POWER & ENERGY CONVERSION =================
  {
    id: 'ws1-794', ws: 'WS1', origNum: '794', topic: 't3', difficulty: 'Core',
    title: 'Steam-Heating Radiator Daily Heat Output',
    courseSource: 'Week 9.pdf (Worked Example #794) & Nov 3 Board Photos (152010 & 152358)',
    logicKey: 'Two cooling stages on the T–E curve: condensation at 100 °C (Q* = L_c m) + liquid cooling 100 → 60 °C (Q = c_w m ΔT). Multiply by 24 h!',
    statement: 'A steam-heating radiator receives <strong>2 kg of water vapor per hour</strong> at <strong>100 °C</strong> and discharges liquid water at <strong>60 °C</strong>. Given <span class="math">L_c = 2250 kJ/kg</span> (and course standard <span class="math">c_w = 4.2 kJ/(kg·°C)</span>), determine how much heat the radiator transfers to the room in <strong>one day</strong>.',
    givens: ['ṁ = 2 kg/h → m = 48 kg/day', 'T₁ = 100 °C (steam) → T₂ = 60 °C (water)', 'L_c = 2250 kJ/kg', 'c_w = 4.2 kJ/(kg·°C)'],
    steps: [
      { label: 'Step 1 — Total steam mass in one day', body: '<span class="math">m = 2 kg/h × 24 h = 48 kg</span>.' },
      { label: 'Step 2 — Condensation latent heat (Q*) + water cooling (Q)', body: '<span class="math">Q* = L_c m = 2250 × 48 = 108,000 kJ</span>.<br><span class="math">Q = c_w m ΔT = 4.2 × 48 × (100 − 60) = 8,064 kJ</span>.' },
      { label: 'Step 3 — Total heat transferred', body: '<span class="math">ΣQ = Q* + Q = 108,000 + 8,064 = <strong>116,064 kJ (116.1 MJ)</strong></span>.' }
    ],
    answer: 'ΣQ = 116,064 kJ (116.1 MJ per day)',
    verify: 'Exact match with Week 9.pdf p. 3 and Nov 3 chalkboard photo (152358.jpg): 116,064 kJ. Notice 93% of heating comes from latent condensation!'
  },
  {
    id: 'ws1-795', ws: 'WS1', origNum: '795', topic: 't3', difficulty: 'Standard',
    title: 'Human Heart Power Output & Daily Fat Metabolism',
    courseSource: 'lecture_note_cor.pdf Sec 3.7 (Work & Power) · Nov 3 Board (WS1 #795)',
    logicKey: 'Pumping work per beat is W_beat = Δp·ΔV; average power is P = W_beat·f; metabolic fuel divides daily mechanical work by efficiency η = 0.30.',
    statement: 'During each heartbeat, the heart pumps <strong>70 cm³</strong> of blood into the circulatory system against an average pressure difference of <strong>16 kPa</strong>. The average pulse rate is <strong>72 min⁻¹</strong>.<br><strong>a)</strong> Determine the average power output of the heart.<br><strong>b)</strong> How much fat must be metabolized per day to provide this work at <strong>30% efficiency</strong>? (1 kg of fat releases <strong>40 MJ</strong>.)',
    givens: ['ΔV = 70 cm³ = 70 × 10⁻⁶ m³', 'Δp = 16 kPa = 1.6 × 10⁴ Pa', 'f = 72/60 = 1.2 s⁻¹', 'η = 0.30, L_fat = 40 MJ/kg'],
    steps: [
      { label: 'Step 1 — Part (a): Mechanical power output', body: 'Work per beat: <span class="math">W₁ = Δp · ΔV = 1.6×10<sup>4</sup> × 70×10<sup>−6</sup> = 1.12 J</span>.<br>At <span class="math">f = 72/60 = 1.2 beats/s</span>: <span class="math">P = 1.12 × 1.2 = <strong>1.344 W</strong></span>.' },
      { label: 'Step 2 — Total mechanical energy per day', body: '<span class="math">E_useful = P · t_day = 1.344 W × 86,400 s = 116,121.6 J ≈ 116.1 kJ</span>.' },
      { label: 'Step 3 — Part (b): Fat mass needed at 30% efficiency', body: '<span class="math">E_chem = E_useful / η = 116,121.6 / 0.30 = 387,072 J</span>.<br><span class="math">m_fat = E_chem / L_fat = 387,072 / (40 × 10<sup>6</sup>) = 0.00968 kg = <strong>9.68 g/day</strong></span>.' }
    ],
    answer: 'a) P = 1.344 W · b) m_fat = 9.68 g/day',
    verify: 'Units check: Pa · m³ · s⁻¹ = (N/m²)·m³·s⁻¹ = J/s = W. About 9.7 g of fat (~87 kcal/day) is physiologically spot-on for resting heart work!'
  },
  {
    id: 'ws1-796', ws: 'WS1', origNum: '796', topic: 't3', difficulty: 'Core',
    title: 'Diesel Locomotive Hourly Fuel Consumption',
    courseSource: 'Power, Efficiency & Heating Value',
    logicKey: 'Hourly useful energy is P·(3600 s); total chemical energy required is E_useful / η; divide by diesel heating value L_burn.',
    statement: 'A locomotive operates with an average useful power output of <strong>1.5 × 10⁶ W</strong>. How much diesel fuel does it consume per hour if the combustion of 1 kg of diesel releases <strong>4.7 × 10⁷ J</strong> and the locomotive utilizes <strong>15%</strong> of this energy?',
    givens: ['P_useful = 1.5 × 10⁶ W', 't = 1 h = 3600 s', 'L_diesel = 4.7 × 10⁷ J/kg', 'η = 0.15'],
    steps: [
      {
        label: 'Step 1 — Given Data & SI Unit Conversions',
        body:
          'Write every given parameter in consistent SI units (W = J/s, s, J/kg, dimensionless efficiency):<br>' +
          '<div class="ex-sub">• Useful mechanical power output: <span class="math">P_useful = 1.5 × 10<sup>6</sup> W = 1.5 × 10<sup>6</sup> J/s</span><br>' +
          '• Operating duration: <span class="math">t = 1 h = 3600 s</span><br>' +
          '• Heating value (calorific value) of diesel: <span class="math">L_burn = 4.7 × 10<sup>7</sup> J/kg</span><br>' +
          '• Thermal-to-mechanical efficiency: <span class="math">η = 15% = 0.15</span></div>'
      },
      {
        label: 'Step 2 — Governing Equations & Symbolic Formula for Fuel Mass m',
        body:
          'Link power, efficiency, and combustion heat symbolically before plugging in numbers:<br>' +
          '<div class="ex-eq">W_useful = P_useful · t &nbsp;&nbsp;and&nbsp;&nbsp; η = W_useful / Q_fuel &nbsp;⇒&nbsp; Q_fuel = W_useful / η</div>' +
          'Combustion of mass <span class="math">m</span> of diesel releases total heat <span class="math">Q_fuel = m · L_burn</span>. Solving for <span class="math">m</span>:<br>' +
          '<div class="ex-eq">m = Q_fuel / L_burn = (P_useful · t) / (η · L_burn)</div>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Always <strong>divide</strong> useful energy by <span class="math">η</span> (never multiply!). Because efficiency is only 15%, the engine must burn <em>more</em> fuel (<span class="math">1/0.15 ≈ 6.67×</span> more chemical energy) than the useful work output.</div>'
      },
      {
        label: 'Step 3 — Step-by-Step Numerical Substitution with Units',
        body:
          '1. Useful mechanical work delivered in 1 hour:<br>' +
          '<div class="ex-eq">W_useful = (1.5 × 10<sup>6</sup> J/s)(3600 s) = 5.40 × 10<sup>9</sup> J = 5.40 GJ</div>' +
          '2. Total chemical heat required from burning diesel:<br>' +
          '<div class="ex-eq">Q_fuel = (5.40 × 10<sup>9</sup> J) / 0.15 = 3.60 × 10<sup>10</sup> J = 36.0 GJ</div>' +
          '3. Required diesel mass per hour:<br>' +
          '<div class="ex-eq">m = (3.60 × 10<sup>10</sup> J) / (4.7 × 10<sup>7</sup> J/kg) = 765.96 kg ≈ <strong>766 kg</strong></div>' +
          '<span class="ex-box">m = 766 kg/h</span>'
      }
    ],
    answer: 'm = 766 kg/h',
    verify: 'Check forward: 766 kg × 4.7×10⁷ J/kg × 0.15 / 3600 s = 1.50 MW.'
  },
  {
    id: 'ws1-797', ws: 'WS1', origNum: '797', topic: 't3', difficulty: 'Standard',
    title: 'Boiling Away Water in an Aluminum Pot on a Hotplate',
    courseSource: 'Nov 3 Board Photos (Worked Setup #797, 152355 & 152657)',
    logicKey: 'Useful power is 0.80 × 600 W = 480 W. Total heat = warming water + warming Al pot (15 → 100 °C) + boiling all 2 kg of water (m·L_v).',
    statement: 'A <strong>600 W</strong> electric hotplate is used to heat <strong>2 dm³ of water</strong> at <strong>15 °C</strong> in an aluminum pot of mass <strong>0.5 kg</strong>. The hotplate loses <strong>20%</strong> of its heat output to the surroundings. Given <span class="math">c_Al = 900 J/(kg·K)</span> (and course values <span class="math">c_w = 4200 J/(kg·K)</span>, <span class="math">L_v = 2.25 × 10<sup>6</sup> J/kg</span>), how long does it take for <strong>all the water to boil away</strong>?',
    givens: ['P_in = 600 W, η = 80% → P_useful = 480 W', 'm_w = 2 kg (2 dm³), m_Al = 0.5 kg', 'ΔT = 100 − 15 = 85 °C', 'c_Al = 900, c_w = 4200 J/(kg·K), L_v = 2.25 MJ/kg'],
    steps: [
      { label: 'Step 1 — Heat to reach 100 °C (water + pot)', body: '<span class="math">Q_warm = (m_w c_w + m_Al c_Al)ΔT = (2×4200 + 0.5×900) × 85 = 8850 × 85 = 752,250 J = 752.25 kJ</span>.' },
      { label: 'Step 2 — Latent heat to vaporize all 2 kg of water', body: '<span class="math">Q* = m_w L_v = 2 × 2,250,000 = 4,500,000 J = 4,500 kJ</span>.<br>Total heat: <span class="math">Q_total = 752.25 + 4500 = 5,252.25 kJ</span>.' },
      { label: 'Step 3 — Time using useful power (480 W)', body: '<span class="math">t = Q_total / (0.80 P) = 5,252,250 / 480 = <strong>10,942 s ≈ 182.4 min ≈ 3 h 2 min</strong></span>.' }
    ],
    answer: 't = 10,942 s ≈ 182.4 min (3.04 hours)',
    verify: 'Matches exact constants written on Nov 3 board photo (152657.jpg). Boiling away takes ~6× more energy than heating from 15 °C to 100 °C!'
  },
  {
    id: 'ws1-798', ws: 'WS1', origNum: '798', topic: 't3', difficulty: 'Core',
    title: 'Lifting a 10 kg Mass with the Energy of One Match',
    courseSource: 'Mechanical–Thermal Energy Equivalence (mgh = m_match L_burn)',
    logicKey: 'Equate gravitational potential energy mgh to combustion heat m_match · q.',
    statement: 'To what height could a body of mass <strong>10 kg</strong> be lifted using an amount of mechanical energy equal to the heat released by burning a match? The mass of the match is <strong>0.1 g</strong> and its heating value is <strong>14,580 J/g</strong>.',
    givens: ['M = 10 kg', 'm_match = 0.1 g', 'q = 14,580 J/g', 'g = 9.81 m/s²'],
    steps: [
      { label: 'Step 1 — Heat released by the match', body: '<span class="math">Q = 0.1 g × 14,580 J/g = 1,458 J</span>.' },
      { label: 'Step 2 — Equate to gravitational potential energy Mgh', body: '<span class="math">h = Q / (Mg) = 1458 / (10 × 9.81) = <strong>14.86 m</strong></span> (or 14.58 m if using <span class="math">g = 10 m/s²</span>).' }
    ],
    answer: 'h = 14.86 m (14.58 m with g = 10 m/s²)',
    verify: 'Remarkable intuition: a single tiny 0.1 g match stores enough chemical energy to lift 10 kg nearly 5 stories high!'
  },
  {
    id: 'ws1-799', ws: 'WS1', origNum: '799', topic: 't3', difficulty: 'Core',
    title: 'Evaporative Cooling in Local Anesthesia',
    courseSource: 'Week 9.pdf (Latent Heat Q* = Lm = c m ΔT)',
    logicKey: 'Heat absorbed by evaporating spray equals heat lost by cooling body tissue: m_spray L_v = m_tissue c_tissue ΔT.',
    statement: 'For local anesthesia, <strong>16 g</strong> of a liquid with a latent heat of vaporization of <strong>389.4 × 10³ J/kg</strong> is sprayed onto a <strong>100 g</strong> part of the body. Assuming evaporation heat comes entirely from the tissue (<span class="math">c = 3475 J/(kg·K)</span>), by how many degrees does the tissue temperature decrease?',
    givens: ['m_liq = 0.016 kg, L_v = 389.4 × 10³ J/kg', 'm_tissue = 0.100 kg, c = 3475 J/(kg·K)'],
    steps: [
      { label: 'Step 1 — Heat required for evaporation', body: '<span class="math">Q* = m_liq L_v = 0.016 × 389,400 = 6,230.4 J</span>.' },
      { label: 'Step 2 — Solve for tissue temperature drop ΔT', body: '<span class="math">ΔT = Q* / (m_tissue c) = 6230.4 / (0.100 × 3475) = <strong>17.93 °C</strong></span>.' }
    ],
    answer: 'ΔT = 17.93 °C (≈ 17.9 °C cooling)',
    verify: 'Check: dropping skin from ~36 °C by ~18 °C brings it near ~18 °C (ethyl chloride cryo-anesthesia!).'
  },
  {
    id: 'ws1-800', ws: 'WS1', origNum: '800', topic: 't3', difficulty: 'Core',
    title: 'Snowball Impact Velocity to Melt Completely',
    courseSource: 'lecture_note_cor.pdf Sec 3.9 (Inelastic Dissipation) + Phase Change',
    logicKey: 'All kinetic energy ½mv² converts into latent heat of fusion mL_f — mass m cancels! v = √(2L_f).',
    statement: 'What velocity must a snowball at <strong>0 °C</strong> have when thrown against a wall at <strong>0 °C</strong> in order to melt completely upon impact? (Assume all kinetic energy converts into internal energy of the snowball; <span class="math">L_f = 334 kJ/kg</span>.)',
    givens: ['T = 0 °C (already at melting point)', 'L_f = 3.34 × 10⁵ J/kg'],
    steps: [
      { label: 'Step 1 — Equate kinetic energy to melting heat', body: '<span class="math">½ m v² = m L_f</span> (mass <span class="math">m</span> cancels out!).' },
      { label: 'Step 2 — Solve for velocity v', body: '<span class="math">v = √(2 L_f) = √(2 × 3.34 × 10<sup>5</sup>) = √(668,000) = <strong>817.3 m/s</strong></span> (~Mach 2.4!).' }
    ],
    answer: 'v = 817 m/s (independent of snowball mass)',
    verify: 'Check units: √(J/kg) = √((kg·m²/s²)/kg) = m/s. Shows how huge latent heat of fusion is compared to everyday kinetic energy!'
  },
  {
    id: 'ws1-801', ws: 'WS1', origNum: '801', topic: 't3', difficulty: 'Standard',
    title: 'Continuous Flow Water Heater Fired by Fuel Oil',
    courseSource: 'Mass Flow Rate ṁ = ρAv + Thermal Power Balance',
    logicKey: 'Compute water mass flow rate ṁ_w = ρ(πd²/4)v and useful heating power P_use = η ṁ_oil L_burn; then ΔT = P_use / (ṁ_w c_w).',
    statement: 'Water flows through a pipe of diameter <strong>20 mm</strong> at a speed of <strong>2 m/s</strong>. It is heated continuously by burning <strong>5 kg/h</strong> of fuel oil (heating value <strong>40,000 kJ/kg</strong>, efficiency <strong>80%</strong>). Given <span class="math">c_w = 4187 J/(kg·K)</span>, by how many degrees is the water heated?',
    givens: ['d = 0.02 m (r = 0.01 m), v = 2 m/s', 'ṁ_oil = 5/3600 kg/s, L = 40 MJ/kg, η = 0.80', 'c_w = 4187 J/(kg·K), ρ_w = 1000 kg/m³'],
    steps: [
      { label: 'Step 1 — Water mass flow rate ṁ_w', body: '<span class="math">A = π r² = π (0.01 m)² = 3.1416 × 10<sup>−4</sup> m²</span>.<br><span class="math">ṁ_w = ρ A v = 1000 × 3.1416×10<sup>−4</sup> × 2 = 0.6283 kg/s</span>.' },
      { label: 'Step 2 — Useful thermal power from oil burner', body: '<span class="math">P_use = η · ṁ_oil · L_burn = 0.80 × (5/3600) × 40×10<sup>6</sup> = 44,444.4 W</span> (44.44 kW).' },
      { label: 'Step 3 — Water temperature rise ΔT', body: '<span class="math">ΔT = P_use / (ṁ_w c_w) = 44,444.4 / (0.6283 × 4187) = <strong>16.89 °C</strong></span>.' }
    ],
    answer: 'ΔT = 16.9 °C',
    verify: 'Check power balance: 0.6283 kg/s × 4187 J/(kg·K) × 16.89 K = 44.44 kW. Matches!'
  },
  {
    id: 'ws1-802', ws: 'WS1', origNum: '802', topic: 't3', difficulty: 'Standard',
    title: 'Electric Heater Melting & Warming 0.5 L of Ice',
    courseSource: 'Week 9.pdf (Heating Curve) + Electric Power Efficiency',
    logicKey: 'First find the mass of 0.5 L of ice (m = ρ_ice V ≈ 0.4585 kg; note 0.5 kg simplified), then compute Q = m(L_f + c_w ΔT) and η = Q / (Pt).',
    statement: 'A <strong>0.5 L</strong> container filled with ice at <strong>0 °C</strong> is heated to <strong>60 °C</strong> using a <strong>600 W</strong> electric heater.<br><strong>a)</strong> How much energy is required?<br><strong>b)</strong> If the heating process takes <strong>15 minutes</strong>, what is the efficiency of the heater?',
    givens: ['V_ice = 0.5 L (ρ_ice = 0.917 kg/L → m = 0.4585 kg)', '0 °C ice → 60 °C water', 'P = 600 W, t = 15 min = 900 s'],
    steps: [
      { label: 'Step 1 — Mass of ice in 0.5 L', body: 'Using <span class="math">ρ_ice = 917 kg/m³</span>: <span class="math">m = 0.917 × 0.5 = 0.4585 kg</span>. *(If a simplified course problem treats 0.5 L ice as 0.5 kg, see note below.)*' },
      { label: 'Step 2 — Part (a): Required thermal energy', body: '<span class="math">Q = m(L_f + c_w ΔT) = m(334 + 4.2 × 60) = m × 586 kJ/kg</span>.<br>For <span class="math">m = 0.4585 kg</span>: <span class="math">Q = <strong>268.7 kJ</strong></span> (for <span class="math">m = 0.5 kg</span>: <span class="math">293.0 kJ</span>).' },
      { label: 'Step 3 — Part (b): Heater efficiency', body: 'Electrical input energy: <span class="math">E_in = P · t = 600 × 900 = 540,000 J = 540 kJ</span>.<br><span class="math">η = Q / E_in = 268.7 / 540 = <strong>49.8%</strong></span> (or <strong>54.3%</strong> if <span class="math">m = 0.5 kg</span>).' }
    ],
    answer: 'a) Q = 268.7 kJ (293 kJ if m = 0.5 kg) · b) η = 49.8% (54.3% if m = 0.5 kg)',
    verify: 'Both answers are shown because some intro classes use ρ_ice = 917 kg/m³ (exact) while others approximate 0.5 L ≈ 0.5 kg.'
  },
  // ================= TOPIC 4: CALORIMETRY, MIXTURES & PHASE TRANSITIONS =================
  {
    id: 'ws1-803', ws: 'WS1', origNum: '803', topic: 't4', difficulty: 'Core',
    title: 'Ice–Water Mixture Just Melted by Boiling Water',
    courseSource: 'Week 9.pdf & Sample Midterm Q2 (Calorimetry Balance)',
    logicKey: 'Because final temperature is 0 °C, all heat released by cooling 40 g of 100 °C water goes strictly into melting ice at 0 °C (original 0 °C water stays at 0 °C!).',
    statement: 'A calorimeter contains <strong>200 g</strong> of an ice–water mixture (at 0 °C). If <strong>40 g of water at 100 °C</strong> is poured into the calorimeter, the final equilibrium temperature becomes <strong>0 °C</strong>. Neglecting the calorimeter’s heat capacity, what was the original mass of ice in the mixture (assuming all ice just melted)?',
    givens: ['m_hot = 0.040 kg at 100 °C → 0 °C', 'L_f = 334 kJ/kg', 'c_w = 4.2 kJ/(kg·°C)'],
    steps: [
      { label: 'Step 1 — Heat released by hot water cooling to 0 °C', body: '<span class="math">Q_rel = m_hot c_w (100 − 0) = 0.040 × 4200 × 100 = 16,800 J = 16.8 kJ</span>.' },
      { label: 'Step 2 — Mass of ice melted by this heat', body: '<span class="math">m_ice L_f = Q_rel ⇒ m_ice = 16,800 / 334,000 = <strong>0.0503 kg = 50.3 g</strong></span>.' }
    ],
    answer: 'm_ice = 50.3 g (exact if all ice just melts; or ≥ 50.3 g if unmelted ice remains)',
    verify: 'Note: 50.3 g < 200 g total mixture, so the result is physically consistent. Notice the initial 0 °C liquid water absorbs zero heat because T_final = 0 °C!'
  },
  {
    id: 'ws1-804', ws: 'WS1', origNum: '804', topic: 't4', difficulty: 'Standard',
    title: 'Fast Warm Iron Sphere Striking a Block of Ice',
    courseSource: 'Mechanical Kinetic Energy + Thermal Cooling → Latent Melting',
    logicKey: 'Maximum melted ice occurs when BOTH kinetic energy (½mv²) AND thermal energy (mc_Fe ΔT cooling from 30 °C to 0 °C) go into melting ice.',
    statement: 'An iron sphere of mass <strong>1.2 kg</strong> and temperature <strong>30 °C</strong> strikes a block of ice at <strong>0 °C</strong> with a speed of <strong>150 m/s</strong>. Given <span class="math">L_f = 3.4 × 10<sup>5</sup> J/kg</span> and <span class="math">c_Fe = 460 J/(kg·K)</span>, what is the <strong>maximum mass of ice</strong> that can melt?',
    givens: ['m = 1.2 kg, v = 150 m/s, T = 30 °C', 'c_Fe = 460 J/(kg·K)', 'L_f = 3.4 × 10⁵ J/kg'],
    steps: [
      { label: 'Step 1 — Kinetic energy dissipated on impact', body: '<span class="math">E_k = ½ m v² = ½ (1.2)(150)² = 13,500 J</span>.' },
      { label: 'Step 2 — Thermal energy released cooling iron 30 °C → 0 °C', body: '<span class="math">Q_Fe = m c_Fe (30 − 0) = 1.2 × 460 × 30 = 16,560 J</span>.' },
      { label: 'Step 3 — Total energy available to melt ice', body: '<span class="math">E_total = 13,500 + 16,560 = 30,060 J</span>.<br><span class="math">m_ice = E_total / L_f = 30,060 / (3.4 × 10<sup>5</sup>) = <strong>0.0884 kg = 88.4 g</strong></span>.' }
    ],
    answer: 'm_ice = 88.4 g (0.0884 kg)',
    verify: 'Both kinetic (13.5 kJ) and thermal (16.6 kJ) terms are comparable in size — forgetting either would cut the answer nearly in half!'
  },
  {
    id: 'ws1-805', ws: 'WS1', origNum: '805', topic: 't4', difficulty: 'Core',
    title: 'Red-Hot Metal Ball Dropped into Calorimeter Water',
    courseSource: 'Calorimetry Balance (Draft Worksheet Incomplete Givens Flagged)',
    logicKey: 'Heat gained by water = heat lost by metal ball: m_w c_w ΔT_w = m_b c_b (T_b − T_f). Solve symbolically when material/T_b are omitted!',
    statement: 'A calorimeter with negligible heat capacity contains <strong>0.25 kg of water at 15 °C</strong>. A red-hot metal ball is dropped into the water, causing the water temperature to rise by <strong>5 °C</strong> (to 20 °C). Determine the mass of the metal ball.',
    givens: ['m_w = 0.25 kg, T_w = 15 °C → T_f = 20 °C (ΔT_w = 5 °C)', 'Missing in draft PDF: ball material (c_b) & initial temp (T_b)'],
    steps: [
      { label: 'Step 1 — Heat absorbed by the water', body: '<span class="math">Q_w = m_w c_w ΔT_w = 0.25 × 4200 × 5 = <strong>5,250 J</strong></span>.' },
      { label: 'Step 2 — Symbolic formula for ball mass', body: 'Equating <span class="math">m_b c_b (T_b − T_f) = Q_w</span> gives:<br><span class="math"><strong>m_b = m_w c_w ΔT_w / [c_b(T_b − 20 °C)] = 5250 / [c_b(T_b − 20)]</strong></span>.' },
      { label: 'Step 3 — Illustrative example (red-hot iron)', body: 'In the original textbook, “red-hot iron” uses <span class="math">c_Fe = 460 J/(kg·K)</span> and <span class="math">T_b ≈ 700–800 °C</span>: at <span class="math">T_b = 700 °C</span>, <span class="math">m_b = 5250 / (460 × 680) ≈ 16.8 g</span>; at <span class="math">T_b = 800 °C</span>, <span class="math">m_b ≈ 14.6 g</span>.' }
    ],
    answer: 'm_b = 5250 / [c_b(T_b − 20 °C)] kg  (≈ 14.6–16.8 g for red-hot iron at 700–800 °C)',
    verify: 'Draft-worksheet catch! The problem text omits c_b and T_b, so the exact symbolic formula is the rigorous answer, with standard red-hot iron numbers shown for reference.'
  },
  {
    id: 'ws1-806', ws: 'WS1', origNum: '806', topic: 't4', difficulty: 'Standard',
    title: 'Mass Percentage of Ice & Steam Yielding 100 °C Water',
    courseSource: 'Two-Component Phase-Change Balance',
    logicKey: 'Ice must melt AND warm to 100 °C; steam only condenses at 100 °C. Equate m_i(L_f + c_w·100) = m_s L_v to get the exact mass ratio.',
    statement: 'A mixture of ice at <strong>0 °C</strong> and steam at <strong>100 °C</strong> produces liquid water at <strong>100 °C</strong>. Given <span class="math">L_f = 334 kJ/kg</span> and <span class="math">L_v = 2256 kJ/kg</span> (with <span class="math">c_w = 4.2 kJ/(kg·°C)</span>), what percentage of the original mixture was ice and what percentage was steam?',
    givens: ['Ice: 0 °C → water 100 °C', 'Steam: 100 °C → water 100 °C', 'L_f = 334, L_v = 2256 kJ/kg, c_w = 4.2 kJ/(kg·°C)'],
    steps: [
      { label: 'Step 1 — Energy per kg of ice vs. steam', body: 'Each kg of ice absorbs <span class="math">q_ice = L_f + c_w(100) = 334 + 420 = 754 kJ/kg</span>.<br>Each kg of steam releases <span class="math">q_steam = L_v = 2256 kJ/kg</span>.' },
      { label: 'Step 2 — Mass ratio m_ice / m_steam', body: '<span class="math">m_ice (754) = m_steam (2256) ⇒ m_ice / m_steam = 2256 / 754 = 2.992</span> (~3 : 1).' },
      { label: 'Step 3 — Convert ratio to percentages', body: '<span class="math">% ice = 2.992 / (1 + 2.992) = <strong>74.95% (≈ 75%)</strong></span>.<br><span class="math">% steam = 1 / 3.992 = <strong>25.05% (≈ 25%)</strong></span>.' }
    ],
    answer: '74.95% ice (≈ 75%) · 25.05% steam (≈ 25%)',
    verify: 'Check with 100 kg total: 74.95 × 754 = 56,512 kJ absorbed vs. 25.05 × 2256 = 56,513 kJ released!'
  },
  {
    id: 'ws1-807', ws: 'WS1', origNum: '807', topic: 't4', difficulty: 'Standard',
    title: 'Steam Needed to Heat an Ice–Water Mixture to 60 °C',
    courseSource: 'Sample Midterm Q2 Method (EP2_mockup_thermo_key.pdf)',
    logicKey: 'Remember BOTH the melted ice (20 kg) AND the original 0 °C water (15 kg) — 35 kg total — must warm from 0 °C to 60 °C!',
    statement: 'A mixture consisting of <strong>20 kg of ice at 0 °C</strong> and <strong>15 kg of water at 0 °C</strong> is heated by adding steam at <strong>100 °C</strong>. How much steam must be added to obtain a final temperature of <strong>60 °C</strong>? Given <span class="math">c_w = 4200 J/(kg·K)</span>, <span class="math">L_f = 3.34×10<sup>5</sup> J/kg</span>, <span class="math">L_v = 2.25×10<sup>6</sup> J/kg</span>.',
    givens: ['m_ice = 20 kg (0 °C), m_w = 15 kg (0 °C)', 'T_final = 60 °C', 'Steam at 100 °C → water at 60 °C'],
    steps: [
      {
        label: 'Step 1 — Given Data, Unit Standardization & Phase-Path Map',
        body:
          'Convert all constants to consistent <strong>kJ and kg</strong> units (cleanest for calorimetry exams):<br>' +
          '<div class="ex-sub">• Cold side: <span class="math">m_ice = 20 kg</span> at <span class="math">0 °C</span> + <span class="math">m_w0 = 15 kg</span> liquid water at <span class="math">0 °C</span> → final water at <span class="math">T_f = 60 °C</span><br>' +
          '• Hot side: unknown mass <span class="math">m_steam</span> of steam at <span class="math">100 °C</span> → condenses at <span class="math">100 °C</span> → cools to <span class="math">T_f = 60 °C</span><br>' +
          '• Constants: <span class="math">c_w = 4.2 kJ/(kg·°C)</span>, <span class="math">L_f = 334 kJ/kg</span>, <span class="math">L_v = 2250 kJ/kg</span></div>' +
          '<strong>Calorimetry Principle (Isolated System):</strong> <span class="math">Q_absorbed (cold) = Q_released (hot)</span>.'
      },
      {
        label: 'Step 2 — Cold-Side Energy Ledger (Q_abs)',
        body:
          'Track every component warming to <span class="math">T_f = 60 °C</span>:<br>' +
          '1. Melt the 20 kg of 0 °C ice into 0 °C liquid water (<span class="math">Q* = m_ice L_f</span>):<br>' +
          '<div class="ex-eq">Q₁ = (20 kg)(334 kJ/kg) = 6,680 kJ</div>' +
          '2. Warm <strong>ALL</strong> 0 °C liquid water — both melted ice AND original water (<span class="math">m_cold = 20 + 15 = 35 kg</span>) — from <span class="math">0 °C → 60 °C</span>:<br>' +
          '<div class="ex-eq">Q₂ = (m_ice + m_w0) c_w (T_f − 0) = (35 kg)(4.2 kJ/(kg·°C))(60 °C) = 8,820 kJ</div>' +
          'Sum for total heat absorbed:<br>' +
          '<div class="ex-eq">Q_abs = Q₁ + Q₂ = 6,680 + 8,820 = <strong>15,500 kJ</strong></div>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Do NOT forget to include the 15 kg of original 0 °C water in <span class="math">Q₂</span>! It doesn’t need melting heat, but it <em>does</em> warm from 0 °C to 60 °C.</div>'
      },
      {
        label: 'Step 3 — Hot-Side Energy Ledger (Q_rel) & Steam Mass Balance',
        body:
          'Each kilogram of 100 °C steam releases heat in <strong>two stages</strong>:<br>' +
          '1. Condensation at 100 °C: <span class="math">Q*_cond = m_steam L_v = 2250 m_steam kJ</span><br>' +
          '2. Cooling the hot condensate from <span class="math">100 °C → 60 °C</span> (<span class="math">ΔT_cond = 40 °C</span>): <span class="math">Q_cool = m_steam c_w (100 − 60) = 168 m_steam kJ</span><br>' +
          '<div class="ex-eq">Q_rel = m_steam (L_v + c_w ΔT_cond) = m_steam (2250 + 4.2 × 40) = 2,418 m_steam kJ</div>' +
          'Equate <span class="math">Q_rel = Q_abs</span> and solve for <span class="math">m_steam</span>:<br>' +
          '<div class="ex-eq">m_steam = Q_abs / (L_v + c_w ΔT_cond) = (15,500 kJ) / (2,418 kJ/kg) = <strong>6.410 kg</strong></div>' +
          '<span class="ex-box">m_steam = 6.41 kg</span>'
      }
    ],
    answer: 'm_steam = 6.41 kg',
    verify: 'Check forward: 6.4103 × 2418 = 15,500 kJ. Matches Sample Midterm Q2 logic identically.'
  },
  {
    id: 'ws1-808', ws: 'WS1', origNum: '808', topic: 't4', difficulty: 'Standard',
    title: '20 kg Ice (−10 °C) Mixed with 100 kg Boiling Water',
    courseSource: 'Milestone Energy-Budget Method',
    logicKey: 'Always test whether the hot water has enough energy to melt all the ice FIRST; if Q_avail > Q_melt, all 120 kg ends up as liquid water at T_f > 0 °C.',
    statement: 'Into <strong>20 kg of ice at −10 °C</strong>, <strong>100 kg of water at 100 °C</strong> is introduced.<br><strong>a)</strong> What will be the final equilibrium temperature?<br><strong>b)</strong> How much liquid water remains after equilibrium is established?',
    givens: ['m_ice = 20 kg at −10 °C (c_i = 2.1, L_f = 334 kJ/kg)', 'm_w = 100 kg at 100 °C (c_w = 4.2 kJ/(kg·°C))'],
    steps: [
      {
        label: 'Step 1 — Given Data & Why You Must Run a 0 °C Milestone Check First',
        body:
          'List all given values in consistent <strong>kJ and kg</strong> units:<br>' +
          '<div class="ex-sub">• Cold side (ice): <span class="math">m_i = 20 kg</span>, <span class="math">T_i = −10 °C</span>, <span class="math">c_i = 2.1 kJ/(kg·°C)</span>, <span class="math">L_f = 334 kJ/kg</span><br>' +
          '• Hot side (boiling water): <span class="math">m_w = 100 kg</span>, <span class="math">T_w = 100 °C</span>, <span class="math">c_w = 4.2 kJ/(kg·°C)</span></div>' +
          '<div class="ex-note"><strong>Exam Method (Milestone Check):</strong> When mixing ice and hot water, <em>never</em> blindly assume <span class="math">T_f > 0 °C</span>! First compare the energy required to melt all ice against the maximum energy the hot water can give while cooling to 0 °C.</div>'
      },
      {
        label: 'Step 2 — Milestone Energy Check at 0 °C',
        body:
          '1. Heat required to warm 20 kg ice from <span class="math">−10 °C → 0 °C</span> and melt it completely at <span class="math">0 °C</span>:<br>' +
          '<div class="ex-eq">Q_1 = m_i c_i (0 − (−10)) = (20)(2.1)(10) = 420 kJ</div>' +
          '<div class="ex-eq">Q_2 = m_i L_f = (20)(334) = 6,680 kJ</div>' +
          '<div class="ex-eq">Q_melt,tot = Q_1 + Q_2 = 420 + 6,680 = <strong>7,100 kJ</strong></div>' +
          '2. Maximum heat available if all 100 kg of hot water cools from <span class="math">100 °C → 0 °C</span>:<br>' +
          '<div class="ex-eq">Q_avail = m_w c_w (100 − 0) = (100)(4.2)(100) = <strong>42,000 kJ</strong></div>' +
          'Since <span class="math">Q_avail (42,000 kJ) > Q_melt,tot (7,100 kJ)</span>, <strong>all 20 kg of ice melts completely</strong> and the final equilibrium temperature lies strictly in <span class="math">0 °C < T_f < 100 °C</span>.'
      },
      {
        label: 'Step 3 — Part (a): Energy Balance & Final Equilibrium Temperature T_f',
        body:
          'Write the full heat balance <span class="math">Q_abs = Q_rel</span> including the 3rd cold stage (warming the 20 kg of melted water from <span class="math">0 °C → T_f</span>):<br>' +
          '<div class="ex-eq">Q_melt,tot + m_i c_w (T_f − 0) = m_w c_w (100 − T_f)</div>' +
          'Substitute numbers and group <span class="math">T_f</span> terms:<br>' +
          '<div class="ex-eq">7,100 + (20)(4.2) T_f = (100)(4.2)(100 − T_f)</div>' +
          '<div class="ex-eq">7,100 + 84 T_f = 42,000 − 420 T_f &nbsp;⇒&nbsp; (84 + 420) T_f = 42,000 − 7,100</div>' +
          '<div class="ex-eq">504 T_f = 34,900 &nbsp;⇒&nbsp; T_f = 34,900 / 504 = <strong>69.246 °C ≈ 69.25 °C</strong></div>' +
          '<span class="ex-box">(a) T_f = 69.25 °C</span>'
      },
      {
        label: 'Step 4 — Part (b): Final Mass of Liquid Water',
        body:
          'Because the milestone check proved all 20 kg of ice melted and no water boiled (<span class="math">T_f = 69.25 °C < 100 °C</span>), total liquid water is simply the sum of both masses:<br>' +
          '<div class="ex-eq">m_liquid = m_w + m_i = 100 kg + 20 kg = <strong>120 kg</strong></div>' +
          '<span class="ex-box">(b) m_liquid = 120 kg (0 kg ice remaining)</span>'
      }
    ],
    answer: 'a) T_f = 69.25 °C · b) 120 kg of liquid water (no ice remains)',
    verify: 'Check balance: Ice absorbs 7100 + 84(69.25) = 12,917 kJ; hot water releases 420(30.75) = 12,915 kJ. Exact!'
  },
  {
    id: 'ws1-809', ws: 'WS1', origNum: '809', topic: 't4', difficulty: 'Challenge',
    title: '1 kg Ice (−10 °C) Mixed with 1 kg Superheated Steam (120 °C)',
    courseSource: 'Milestone Energy-Budget Method (Multi-Phase Equilibrium)',
    logicKey: 'Compare the heat needed to bring ice all the way to 100 °C water against the heat released by cooling steam to 100 °C + condensing it — stops halfway through condensation!',
    statement: 'Into <strong>1 kg of ice at −10 °C</strong>, <strong>1 kg of steam at 120 °C</strong> is released. Given <span class="math">c_i = 2090</span>, <span class="math">c_w = 4200</span>, <span class="math">c_s = 1840 J/(kg·K)</span>, <span class="math">L_f = 3.34×10<sup>5</sup> J/kg</span>, and <span class="math">L_v = 2.25×10<sup>6</sup> J/kg</span>, what will be the <strong>final state</strong> of the system?',
    givens: ['1 kg ice at −10 °C', '1 kg steam at 120 °C', 'c_i = 2090, c_w = 4200, c_s = 1840 J/(kg·K)', 'L_f = 334 kJ/kg, L_v = 2250 kJ/kg'],
    steps: [
      { label: 'Step 1 — Energy needed to bring 1 kg ice to 100 °C liquid water', body: '<span class="math">Q_cold = 1×(2.09×10 + 334 + 4.2×100) = 20.9 + 334 + 420 = <strong>774.9 kJ</strong></span>.' },
      { label: 'Step 2 — Energy available from cooling steam 120 °C → 100 °C', body: '<span class="math">Q_cool_steam = 1 × 1.84 × 20 = 36.8 kJ</span>. That is not enough (<span class="math">36.8 < 774.9 kJ</span>), so steam must condense at 100 °C.' },
      { label: 'Step 3 — Check how much steam condenses', body: 'Remaining heat deficit: <span class="math">774.9 − 36.8 = 738.1 kJ</span>. Since full condensation releases <span class="math">2250 kJ > 738.1 kJ</span>, only part of the steam condenses:<br><span class="math">m_cond = 738.1 / 2250 = <strong>0.328 kg</strong></span>.' },
      { label: 'Step 4 — Final equilibrium composition at 100 °C', body: 'Liquid water: <span class="math">1 + 0.328 = <strong>1.328 kg</strong></span>; remaining steam: <span class="math">1 − 0.328 = <strong>0.672 kg</strong></span>, both at <strong>100 °C</strong>.' }
    ],
    answer: 'Water–steam mixture at 100 °C: 1.328 kg liquid water + 0.672 kg steam',
    verify: 'Total mass conserved: 1.328 + 0.672 = 2.000 kg. Energy check: 36.8 + 0.328×2250 = 774.8 kJ = Q_cold!'
  },
  {
    id: 'ws1-810', ws: 'WS1', origNum: '810', topic: 't4', difficulty: 'Standard',
    title: 'Adiabatic Freezing of Supercooled Water at −10 °C',
    courseSource: 'Phase-Change Self-Warming (Calorimetry)',
    logicKey: 'When crystallization starts in isolated supercooled water, freezing releases latent heat m_ice L_f which warms the entire 1 kg system from −10 °C up to 0 °C!',
    statement: '<strong>1 kg of liquid water</strong> is supercooled to <strong>−10 °C</strong>. Given <span class="math">c_i = 2095 J/(kg·°C)</span>, <span class="math">L_f = 3.34×10<sup>5</sup> J/kg</span>, and <span class="math">c_w = 4180 J/(kg·°C)</span>, how much ice freezes once crystallization starts?',
    givens: ['m = 1 kg supercooled water at −10 °C', 'c_w = 4180 J/(kg·°C)', 'L_f = 3.34 × 10⁵ J/kg'],
    steps: [
      { label: 'Step 1 — Identify the equilibrium temperature', body: 'Because the system is isolated and freezing releases heat, the temperature rises until it hits the freezing point <strong>0 °C</strong> (where liquid and ice coexist), stopping further freezing.' },
      { label: 'Step 2 — Write the internal heat balance', body: 'Thinking of a 2-step equivalent path (warm 1 kg water from −10 °C to 0 °C, then freeze <span class="math">m_ice</span> at 0 °C):<br><span class="math">m_ice L_f = m c_w (0 − (−10)) = 1 × 4180 × 10 = 41,800 J</span>.' },
      { label: 'Step 3 — Solve for frozen mass', body: '<span class="math">m_ice = 41,800 / 334,000 = <strong>0.125 kg (125 g)</strong></span>.' }
    ],
    answer: 'm_ice = 0.125 kg (125 g freezes; 875 g remains liquid water at 0 °C)',
    verify: 'Note why c_i wasn’t needed in the standard thermodynamic path: enthalpy is a state function, so warming liquid to 0 °C then freezing m_ice gives the exact adiabatic final state!'
  },
  {
    id: 'ws1-811', ws: 'WS1', origNum: '811', topic: 't4', difficulty: 'Standard',
    title: 'Insulated Boiling Vessel: Remaining Water Fraction & Power',
    courseSource: 'Constant-Power Heating Ratio + Vaporization Rate',
    logicKey: 'At constant heater power P, heat delivered is proportional to time: Q₁/Q₂ = t₁/t₂ = 60/40 = 3/2. Heater power during boiling is simply P = ṁ_evap L_v.',
    statement: 'Water initially at <strong>19 °C</strong> is heated in a thermally insulated vessel. It reaches the boiling point (100 °C) after <strong>60%</strong> of the total heating time; during the remaining <strong>40%</strong>, the water completely evaporates. Given <span class="math">L_v = 2.25×10<sup>6</sup> J/kg</span> and <span class="math">c_w = 4200 J/(kg·°C)</span>:<br><strong>a)</strong> What percentage of the original water remains for evaporation once boiling begins?<br><strong>b)</strong> What is the heater power if <strong>18 g/min</strong> evaporates during boiling?',
    givens: ['T₀ = 19 °C → 100 °C (ΔT = 81 °C)', 't₁ = 0.60 t_tot, t₂ = 0.40 t_tot', 'ṁ_boil = 18 g/min = 3 × 10⁻⁴ kg/s'],
    steps: [
      { label: 'Step 1 — Part (a): Ratio of boiling heat to warming heat', body: 'With constant power <span class="math">P</span>, <span class="math">Q₂ / Q₁ = t₂ / t₁ = 0.40 / 0.60 = 2/3</span>.<br>Here <span class="math">Q₁ = m₀ c_w (81)</span> warms the initial water, and <span class="math">Q₂ = m_rem L_v</span> boils the remaining mass <span class="math">m_rem</span>.' },
      { label: 'Step 2 — Solve for remaining fraction', body: '<span class="math">m_rem / m₀ = (2/3) · [c_w (81) / L_v] = (2/3) × (4200 × 81 / 2,250,000) = <strong>0.1008 = 10.08%</strong></span>.' },
      { label: 'Step 3 — Part (b): Heater power from boiling rate', body: '<span class="math">P = ṁ · L_v = (0.018 kg / 60 s) × 2.25 × 10<sup>6</sup> J/kg = <strong>675 W</strong></span>.' }
    ],
    answer: 'a) 10.1% (10.08%) remains for boiling · b) P = 675 W',
    verify: 'Units check on (b): (kg/s)·(J/kg) = J/s = W. Notice 675 W is a realistic laboratory immersion heater!'
  },
  {
    id: 'ws1-812', ws: 'WS1', origNum: '812', topic: 't4', difficulty: 'Standard',
    title: 'Self-Vaporizing Alcohol Split (Burn One Part to Boil the Rest)',
    courseSource: 'Combustion Heat = Sensible + Latent Vaporization Heat',
    logicKey: 'Split total alcohol into m_burn and m_vap = m_tot − m_burn; equate m_burn L_burn = m_vap(cΔT + L_v) — notice volume fraction equals mass fraction!',
    statement: '<strong>One liter</strong> of alcohol at <strong>8 °C</strong> is divided into two portions. One portion is burned, and the heat released warms the other portion from <strong>8 °C to 78 °C</strong> and completely vaporizes it. Given <span class="math">L_burn = 30×10<sup>6</sup> J/kg</span>, <span class="math">c = 2380 J/(kg·°C)</span>, and <span class="math">L_v = 9×10<sup>5</sup> J/kg</span>, how much alcohol must be burned?',
    givens: ['V_tot = 1 L (1000 mL)', 'ΔT = 78 − 8 = 70 °C', 'L_burn = 30 MJ/kg', 'c = 2380 J/(kg·°C), L_v = 0.9 MJ/kg'],
    steps: [
      { label: 'Step 1 — Energy needed per kg of vaporized alcohol', body: '<span class="math">q_vap = c ΔT + L_v = 2380 × 70 + 900,000 = 166,600 + 900,000 = 1,066,600 J/kg</span>.' },
      { label: 'Step 2 — Equate heat released to heat absorbed', body: '<span class="math">m_burn L_burn = (m_tot − m_burn) q_vap ⇒ m_burn / (m_tot − m_burn) = 1.0666 / 30 = 0.03555</span>.' },
      { label: 'Step 3 — Solve for burned volume (and mass)', body: '<span class="math">V_burn / V_tot = m_burn / m_tot = 0.03555 / 1.03555 = <strong>3.433%</strong></span>.<br>Of 1 L: <span class="math">V_burn = <strong>34.3 mL</strong></span> (corresponding to <span class="math">m_burn ≈ 27.1 g</span> using ethanol density 0.789 kg/L).' }
    ],
    answer: '34.3 mL (3.43% of the 1 L; ≈ 27.1 g of ethanol)',
    verify: 'Check forward: 34.33 mL × 30 MJ/kg = 1.030 units vs. 965.67 mL × 1.0666 MJ/kg = 1.030 units! Exact.'
  },
  {
    id: 'ws1-813', ws: 'WS1', origNum: '813', topic: 't4', difficulty: 'Core',
    title: '5-Liter Aquarium Heating Experiment',
    courseSource: 'Sensible Heating Power & Conservation of Mass (Draft Typo Flagged)',
    logicKey: 'Heating 5 kg of water by 20 °C requires Q = cmΔT and P = Q/t. In a closed non-boiling aquarium, water mass is conserved.',
    statement: 'In a fish biology experiment, the water in a <strong>5-liter aquarium</strong> is heated from <strong>15 °C to 35 °C in 4 minutes</strong>, then cooled from 35 °C in <strong>15 °C laboratory air</strong> (draft text says “to −10 °C”). Neglecting the aquarium’s heat capacity:<br><strong>a)</strong> Determine the heating power and energy used during heating.<br><strong>b)</strong> What is the mass of water at the end of the experiment?',
    givens: ['V = 5 L → m = 5 kg', '15 °C → 35 °C (ΔT = 20 °C)', 't = 4 min = 240 s', 'c_w = 4200 J/(kg·K)'],
    steps: [
      { label: 'Step 1 — Part (a): Energy and power during heating', body: '<span class="math">Q = c_w m ΔT = 4200 × 5 × 20 = <strong>420,000 J = 420 kJ</strong></span>.<br><span class="math">P = Q / t = 420,000 / 240 = <strong>1,750 W (1.75 kW)</strong></span>.' },
      { label: 'Step 2 — Part (b): Final mass of water (and draft-typo note)', body: 'By conservation of mass (no boiling occurs at 35 °C), the mass of water remains <strong>5 kg</strong>.<br><em>Note on draft PDF text:</em> Water cannot passively cool to −10 °C inside 15 °C laboratory air (violates the Second Law of Thermodynamics!); the draft likely meant cooling back to <strong>15 °C</strong> (or cooling by 10 °C), where all 5 kg stays liquid water.' }
    ],
    answer: 'a) Q = 420 kJ, P = 1750 W · b) m = 5.0 kg (mass conserved; −10 °C in 15 °C air is a draft typo)',
    verify: 'Check: 1750 W × 240 s = 420 kJ. Second Law sanity check caught the impossible −10 °C passive cooling typo!'
  }
);
