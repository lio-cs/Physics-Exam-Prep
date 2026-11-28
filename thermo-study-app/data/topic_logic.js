// Course Logic Playbook & Topic Taxonomy — Scoured from EP2 Project Notes
window.THERMO_TOPICS = [
  {
    id: 't1',
    short: '1. Thermal Expansion',
    name: 'Thermal Expansion: Solids, Liquids & Density',
    wsTags: ['WS1 #755–763, 767, 769, 775–777'],
    color: '#2563eb',
    sources: 'Oct 20 Board Photos (Theory + #755, #756, #763) · Sample Midterm Q1',
    summary: 'Linear, area, and volume thermal expansion of solids and liquids, container overflow, hydrostatic U-tube thermometers, and temperature dependence of density.',
    formulas: [
      { label: 'Linear expansion', expr: 'L = L₀(1 + αΔT),  ΔL = L₀αΔT' },
      { label: 'Area expansion (isotropic)', expr: 'A = A₀(1 + 2αΔT),  ΔA = 2αA₀ΔT' },
      { label: 'Volume expansion', expr: 'V = V₀(1 + βΔT),  β ≈ 3α for solids' },
      { label: 'Density vs. temperature', expr: 'ρ(T) = ρ₀ / (1 + βΔT) ≈ ρ₀(1 − 3αΔT)' },
      { label: 'Apparent liquid overflow', expr: 'ΔV_overflow = V₀(β_liquid − 3α_vessel)ΔT' }
    ],
    strategy: [
      'Identify dimensionality: 1D length uses α, 2D area uses 2α, 3D volume/density uses β = 3α (dropping tiny (αΔT)² terms as derived on the Oct 20 board).',
      'For liquids in vessels, remember BOTH the liquid and the glass flask expand — overflow depends on the difference (β_liq − 3α_glass).',
      'For density or buoyancy problems, mass is conserved (m = ρV = const), so ρ decreases by 1/(1 + βΔT) as temperature increases.'
    ]
  },
  {
    id: 't2',
    short: '2. Fit, Stress & Clocks',
    name: 'Thermal Fit, Stress, Bimetals & Pendulums',
    wsTags: ['WS1 #764–766, 768, 770–774'],
    color: '#0891b2',
    sources: 'lecture_note_cor.pdf Sec 3.5.2 (σ = Eε) · Oct 20 Board (#770) · Sample Midterm Q1',
    summary: 'Thermal stress via Hooke’s law, elastic compression work, shrink-fit holes and rings, constant-difference rods, bimetallic curvature, and pendulum period drift.',
    formulas: [
      { label: 'Hooke’s law (Lecture Notes Eq. 3.22)', expr: 'σ = F/A = Eε = E(ΔL/L₀)' },
      { label: 'Thermal force (constrained rod)', expr: 'F = E A α |ΔT|' },
      { label: 'Elastic compression work', expr: 'W = ½ F_max ΔL = ½ E A L₀ (αΔT)²' },
      { label: 'Pendulum period drift', expr: 'T = 2π√(L/g)  ⇒  ΔT/T₀ ≈ ½ α ΔT_temp' },
      { label: 'Bimetal curvature radius', expr: 'R_inner = d(1 + α₁ΔT) / [(α₂ − α₁)ΔT]' }
    ],
    strategy: [
      'A hole in a heated plate expands identically to a solid piece of the same plate material: d(T) = d₀(1 + α_plate ΔT).',
      'For constant length difference (e.g. #770), set ΔL₁ = ΔL₂ ⇒ L₀₁α₁ = L₀₂α₂ (smaller α requires the longer rod).',
      'For constrained bars, compute the free thermal strain ε = αΔT first, then apply σ = Eε from Mechanics Vol. I.'
    ]
  },
  {
    id: 't3',
    short: '3. Power & Energy Conv.',
    name: 'Heat Transfer, Power & Energy Conversion',
    wsTags: ['WS1 #794–802'],
    color: '#d97706',
    sources: 'Week 9.pdf (#794) · Nov 3 Board Photos (#794, #797) · lecture_note_cor.pdf Sec 3.7',
    summary: 'Heating/cooling curves, latent heat (Q* = Lm), thermal power, engine/heater efficiency η, continuous flow heating, and mechanical-to-thermal energy conversion.',
    formulas: [
      { label: 'Sensible heat (Week 9)', expr: 'Q = c · m · ΔT' },
      { label: 'Latent heat (Week 9 notation)', expr: 'Q* = L · m' },
      { label: 'Power & efficiency', expr: 'P_useful = η · P_in = Q_useful / t' },
      { label: 'Flow heating rate', expr: 'P_useful = ṁ · c · ΔT  (ṁ = ρAv)' },
      { label: 'Course water constants', expr: 'c_w = 4.2 kJ/(kg·°C), L_f = 334 kJ/kg, L_v = 2250 kJ/kg' }
    ],
    strategy: [
      'Sketch the T–E heating/cooling curve (Week 9 method): sloped segments = sensible heat Q = cmΔT, flat plateaus = phase change Q* = Lm.',
      'Convert rates carefully (kg/h → kg/day or kg/s; L or dm³ of water → kg via ρ = 1 kg/dm³; W = J/s).',
      'Apply efficiency η in the right direction: Q_useful = η · Q_supplied, so required fuel or input time divides by η.'
    ]
  },
  {
    id: 't4',
    short: '4. Calorimetry & Phases',
    name: 'Calorimetry, Mixtures & Phase Transitions',
    wsTags: ['WS1 #803–813'],
    color: '#dc2626',
    sources: 'Week 9.pdf · Sample Midterm Q2 (EP2_mockup_thermo_key.pdf)',
    summary: 'Multi-phase calorimetry (ice–water–steam mixtures), energy-budget phase checks, impact melting, supercooled water crystallization, and combustion splits.',
    formulas: [
      { label: 'Adiabatic heat balance', expr: 'ΣQ_absorbed = ΣQ_released  (Q_fel = Q_le)' },
      { label: 'Ice → water → steam stages', expr: 'c_ice m ΔT₁ + m L_f + c_w m ΔT₂ + m L_v' },
      { label: 'Impact + thermal melting', expr: '½ m v² + m c ΔT = m_ice L_f' },
      { label: 'Supercooled crystallization', expr: 'm_frozen L_f = m_total c_w |T_supercooled|' },
      { label: 'Ice & steam specific heats', expr: 'c_ice ≈ 2.1 kJ/(kg·K), c_steam ≈ 1.84 kJ/(kg·K)' }
    ],
    strategy: [
      'When final state is unknown (#808, #809), ALWAYS run a milestone energy-budget check at 0 °C and 100 °C before solving for T_final!',
      'Compare total heat available from the hot body cooling to 0 °C/100 °C against the latent heat needed to melt/boil the cold body.',
      'In isolated mixtures, track both temperature changes AND mass transfers (condensed steam becomes liquid water; melted ice becomes liquid water).'
    ]
  },
  {
    id: 't5',
    short: '5. Ideal Gas & Mixing',
    name: 'Ideal Gas Law, Gas Mixing & Connected Vessels',
    wsTags: ['WS2 #1–6, 9–12, 17–19, 42–45'],
    color: '#059669',
    sources: 'Week 12.pdf · Sample Midterm Q3 & Q4 (EP2_mockup_thermo_key.pdf)',
    summary: 'Ideal gas equation of state, gas density and molar mass, mass release from cylinders, Gay-Lussac / Boyle proofs, and multi-vessel gas mixing via mole conservation.',
    formulas: [
      { label: 'Ideal gas equation of state', expr: 'pV = nRT = (m/M)RT,  R = 8.314 J/(mol·K)' },
      { label: 'Density & molar mass form', expr: 'ρ = pM / (RT)  ⇔  M = ρRT / p' },
      { label: 'Combined gas law (fixed m)', expr: 'p₁V₁ / T₁ = p₂V₂ / T₂' },
      { label: 'Connected vessels (mole sum)', expr: 'Σ(p_i V_i / T_i) = p_f Σ(V_i / T_i)' },
      { label: 'Standard conditions (STP)', expr: 'T₀ = 0 °C = 273.15 K,  p₀ = 101.325 kPa' }
    ],
    strategy: [
      'ALWAYS convert Celsius to Kelvin (T[K] = t[°C] + 273.15; course keys also accept +273) and volumes to m³ (1 dm³ = 10⁻³ m³, 1 cm³ = 10⁻⁶ m³).',
      'For valves opening between vessels (#17–19, #42–45), conserve total moles: n_total = n₁ + n₂ = Σ(pV/RT). Final pressure p is equal across all connected vessels.',
      'For releasing gas from a rigid cylinder (V = const), pressure scales directly with remaining mass and Kelvin temperature: p₂/p₁ = (m₂/m₁)(T₂/T₁).'
    ]
  },
  {
    id: 't6',
    short: '6. Gas Diagrams',
    name: 'Thermodynamic Diagrams & Process Conversions',
    wsTags: ['WS2 #13–14, 20–25'],
    color: '#7c3aed',
    sources: 'Week 12.pdf (ALL of #14, #20, #21, #23, #25 worked!) · Sample Midterm Q5',
    summary: 'Converting cycles between p–V, V–T, and p–T planes using the State-Table method, Isobar/Isochore origin-ray slopes, and algebraic p(V) derivations for linear processes.',
    formulas: [
      { label: 'Isobar (I.B., p = const)', expr: 'V = (nR/p)T  → ray through origin on V–T' },
      { label: 'Isochore (I.C., V = const)', expr: 'p = (nR/V)T  → ray through origin on p–T' },
      { label: 'Isotherm (I.T., T = const)', expr: 'pV = const  → hyperbola on p–V; vertical on p–T, V–T' },
      { label: 'Ray-fan slope rule (Week 12)', expr: 'On V–T: steeper ray = LOWER p; shallower = HIGHER p' },
      { label: 'Linear V(T) → p(V)', expr: 'Write V = aT + b, solve T(V), plug into p = nRT(V)/V' }
    ],
    strategy: [
      'Use the Week 12 State-Table Method: make a 3 × N table of (p, V, T) for every vertex relative to State 1 (p₀, V₀, T₀), then plot vertices on the target axes.',
      'Check if a slanted straight line on V–T or p–T passes through the origin (0, 0). Only origin-passing rays are true isobars/isochores!',
      'To find max/min pressure on any V–T curve (#23), draw rays from the origin tangent to the curve: smallest slope gives p_max, largest slope gives p_min.'
    ]
  },
  {
    id: 't7',
    short: '7. Pistons & Springs',
    name: 'Pistons, Springs & Mechanical–Thermal Equilibrium',
    wsTags: ['WS2 #15–16, 26–30, 46–53'],
    color: '#4f46e5',
    sources: 'lecture_note_cor.pdf Sec 3.5 (Hooke & Statics) · Week 12.pdf (Ideal Gas)',
    summary: 'Coupling Newton’s mechanical force balance (piston weights, springs F = kx, rigid rods, taut strings, communicating liquids) with the ideal gas law.',
    formulas: [
      { label: 'Vertical piston pressure', expr: 'p_below = p_above + mg / A' },
      { label: 'Spring-loaded piston', expr: 'p(x) = p₀ + kx / A,  V(x) = V₀ + Ax' },
      { label: 'Two-piston rigid rod (vacuum)', expr: 'p₁A₁ = p₂A₂  ⇒  n₁RT₁/x₁ = n₂RT₂/x₂' },
      { label: 'Two compartments (fixed V_tot)', expr: 'V₁ + V₂ = V_tot,  p₁ = p₂ (if weightless & free)' },
      { label: 'Stepped open cylinder + string', expr: '(p − p₀)ΔA = Σmg  ⇒  p = const (isobaric!)' }
    ],
    strategy: [
      'Step 1 is ALWAYS a mechanical free-body diagram of the piston(s): balance gas pressures pA, atmospheric pressure p₀A, weight mg, and spring force kx.',
      'Step 2 writes the geometric constraint linking compartment volumes to piston displacement x (e.g. V₁ + V₂ = V_tot or V(x) = V₀ + Ax).',
      'Step 3 substitutes p and V into pV = nRT (or p₁V₁/T₁ = p₂V₂/T₂) — unknown constants like A, k, or p₀ frequently cancel out cleanly!'
    ]
  },
  {
    id: 't8',
    short: '8. Mercury Tubes',
    name: 'Mercury Columns, Manometers & Hydrostatic Gas Tubes',
    wsTags: ['WS2 #7–8, 31–41'],
    color: '#be123c',
    sources: 'lecture_note_cor.pdf (Hydrostatics) · Week 12.pdf (Boyle & Combined Gas Law)',
    summary: 'Trapped air columns sealed by mercury plugs in U-tubes, open/closed capillaries, inverted tubes, tilted tubes, and double-mercury-column columns.',
    formulas: [
      { label: 'Hydrostatic pressure in cmHg', expr: '1 atm ≈ 76 cmHg (or 75 cmHg when given) = ρ_Hg g H' },
      { label: 'Vertical tube (open up / down)', expr: 'p_up = p₀ + h,   p_down = p₀ − h' },
      { label: 'Tilted tube (angle θ to vertical)', expr: 'p_lower − p_upper = h cos θ' },
      { label: 'Closed tube, both ends (isothermal)', expr: 'p_top L_top = p₀ L₀,  p_bot L_bot = p₀ L₀,  L_top + L_bot = L_air' },
      { label: 'U-tube level shift', expr: 'If one arm drops y, the other rises y ⇒ Δh = 2y' }
    ],
    strategy: [
      'Work in “cm of mercury (cmHg)” pressure units whenever p₀ is given as 75 or 76 cmHg — ρ_Hg g cancels everywhere and algebra becomes effortless!',
      'In uniform-bore tubes, volume is proportional to column length (V = A·L), so Boyle’s law simplifies to p₁L₁ = p₂L₂.',
      'Watch U-tube geometry carefully: pushing mercury down by y in one arm raises the other arm by y, creating a 2y hydrostatic head difference.'
    ]
  },
  {
    id: 't9',
    short: '9. Cycles & Entropy',
    name: 'Thermodynamic Cycles, Efficiency & Entropy',
    wsTags: ['WS3 Cycles (a)–(i)'],
    color: '#9333ea',
    sources: 'Week 13.pdf (Cycles a, b, c + General ΔS!) · Sample Midterm Q6 (Cycle f)',
    summary: 'Monatomic ideal gas (f = 3, γ = 5/3) heat-engine cycles combining isobaric, isochoric, isothermal, linear, and adiabatic branches: Q_in, W_net, η, and leg-by-leg ΔS.',
    formulas: [
      { label: 'First Law (Week 13)', expr: 'Q = ΔU + W_by,  ΔU = (f/2)nRΔT = (3/2)(pV/T)ΔT' },
      { label: 'Specific heats (f = 3)', expr: 'C_V = (3/2)R,  C_p = (5/2)R,  γ = C_p/C_V = 5/3' },
      { label: 'Adiabatic relation (Q = 0, ΔS = 0)', expr: 'PV^(5/3) = const,  TV^(2/3) = const,  TP^(−2/5) = const' },
      { label: 'Thermal efficiency', expr: 'η = W_net / Q_in  (sum ONLY legs with Q > 0)' },
      { label: 'Professor’s General Entropy Formula', expr: 'ΔS = (f/2)(p₁V₁/T₁) ln[(T_b/T_a)(V_b/V_a)^(2/f)]' }
    ],
    strategy: [
      'Step 1 (Week 13 Method): Express every vertex (P, V, T) in multiples of (P₁, V₁, T₁) using gas laws and PV^(5/3) = const on adiabats.',
      'Step 2: Compute Q = ΔU + W on every leg in multiples of P₁V₁ (using nRT₁ = P₁V₁). Sum ONLY the positive-Q legs to get Q_in!',
      'Step 3: Compute W_net (enclosed area or ΣQ_all) and η = W_net / Q_in. Check 0 < η < η_Carnot = 1 − T_min/T_max.',
      'Step 4: Compute ΔS on each leg using ΔS = (3/2)(P₁V₁/T₁)ln[(T_b/T_a)(V_b/V_a)^(2/3)] (zero on adiabats!) and verify ΣΔS = 0 around the closed cycle!'
    ]
  }
];

window.ALL_QUESTIONS = [];
