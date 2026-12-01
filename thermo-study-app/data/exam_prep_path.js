// Curated 18-Question Build-Up Pathway for the EP2 Thermodynamics Practice Midterm (Q1–Q6)
// Each Sample Test question maps to 3 progressive worksheet problems: Foundation -> Core Technique -> Exam Rehearsal.
window.EXAM_PREP_PATH = [
  {
    examNum: 'Q1',
    sampleQuestionId: 'sample-q1',
    title: 'Al Sphere & Cu Plate Hole Shrink-Fit + Density at 100 °C',
    color: '#2563eb',
    examSummary: 'Al sphere (R = 5 cm) fits through a Cu plate hole when plate heats 20 °C → 50 °C: (a) hole diameter at 20 °C, (b) cooling temp for Al sphere to fit at 20 °C, (c) Al density at 100 °C.',
    skills: ['Linear & volume thermal expansion (α, 3α)', 'Density law ρ(T) = ρ₀/(1 + 3αΔT)', 'Hole-and-sphere shrink-fit'],
    examTargetNote: 'Sample Midterm Q1 (Midterm Deck: Thermo Q1)',
    examTargetUrl: '../study-app/index.html',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws1-755',
        skillUnlocked: 'Linear (α) & volumetric (3α) scaling with Al',
        bridgeNote: 'Builds fluency with α_Al = 2.4 × 10⁻⁵ °C⁻¹ and the 1D/2D/3D expansion formulas used throughout Q1.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws1-763',
        skillUnlocked: 'Density change ρ(T) = ρ₀ / (1 + 3αΔT)',
        bridgeNote: 'Directly trains Q1(c): computing aluminum’s density at 100 °C from conservation of mass and volumetric expansion.'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws1-768',
        skillUnlocked: 'Two-material sphere-and-hole shrink-fit',
        bridgeNote: 'Mirrors Q1(a) & (b) almost identically: a sphere fails to pass through a metal hole at T₀ — solve for cooling the sphere or heating the plate.'
      }
    ]
  },
  {
    examNum: 'Q2',
    sampleQuestionId: 'sample-q2',
    title: 'Melting 5 kg Ice (−10 °C) with 100 °C Steam + 80% Fuel Oil',
    color: '#dc2626',
    examSummary: 'Melt 5 kg of ice at −10 °C to 20 °C water using 100 °C steam; find required steam mass and equivalent mass of fuel oil burned at 80% efficiency.',
    skills: ['3-stage ice heating ledger (−10 °C → 0 °C → melt → T_f)', 'Steam condensation + condensate cooling', 'Combustion fuel mass with efficiency η'],
    examTargetNote: 'Sample Midterm Q2 (Midterm Deck: Thermo Q2 — verified 0.85 kg steam!)',
    examTargetUrl: '../study-app/index.html',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws1-808',
        skillUnlocked: '3-stage ice warming/melting ledger from −10 °C',
        bridgeNote: 'Trains the exact cold-side ledger starting below 0 °C: warm ice (−10 → 0 °C), melt (mL_f), then warm liquid water.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws1-796',
        skillUnlocked: 'Fuel mass from heating value & efficiency η',
        bridgeNote: 'Directly trains the second half of Q2: dividing useful heat by efficiency η and combustion heating value L_burn.'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws1-807',
        skillUnlocked: 'Solving for 100 °C steam mass melting ice to T_f',
        bridgeNote: 'Exact algebraic mirror of Q2’s steam balance: m_steam = Q_abs / (L_v + c_w ΔT_condensate).'
      }
    ]
  },
  {
    examNum: 'Q3',
    sampleQuestionId: 'sample-q3',
    title: 'Sealed Jam Jar Isochoric Cooling & Lid Pressing Force',
    color: '#059669',
    examSummary: 'Air sealed in a jam jar at 80 °C cools to 20 °C (lid area 15 cm², p₀ = 10⁵ Pa). Find the net force pressing the lid onto the jar.',
    skills: ['Isochoric pressure scaling p₂/p₁ = T₂/T₁ (Kelvin)', 'Recognizing unused volume when V = const', 'Pressure-difference force F = (p₀ − p_b)A'],
    examTargetNote: 'Sample Midterm Q3 (Midterm Deck: Thermo Q3)',
    examTargetUrl: '../study-app/index.html',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws2-13',
        skillUnlocked: 'Isochoric proportionality p ∝ T (rigid vessel)',
        bridgeNote: 'Locks in why sealing a rigid container makes pressure directly proportional to Kelvin temperature.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws2-27',
        skillUnlocked: 'Celsius → Kelvin isochoric pressure calculation',
        bridgeNote: 'Part (a) drills the exact locked-volume Gay-Lussac scaling p₂ = p₁(T₂/T₁) with Celsius-to-Kelvin conversion.'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws2-15',
        skillUnlocked: 'Linking gas pressure to net force Δp·A on a lid/piston',
        bridgeNote: 'Couples ideal gas pressure directly with mechanical force balance across a circular area A against external atmospheric pressure p₀.'
      }
    ]
  },
  {
    examNum: 'Q4',
    sampleQuestionId: 'sample-q4',
    title: 'Rising CO₂ Lake Bubble: Surface Volume & Gas Mass',
    color: '#0891b2',
    examSummary: 'A 10 cm³ bubble rises from lake bottom (10 °C, 290 kPa) to surface (20 °C, 100 kPa): (a) surface volume, (b) mass if pure CO₂.',
    skills: ['Combined gas law p₁V₁/T₁ = p₂V₂/T₂', 'CO₂ molar mass (M = 44 g/mol)', 'SI conversions (cm³ → m³, kPa → Pa) in pV = (m/M)RT'],
    examTargetNote: 'Sample Midterm Q4 (Midterm Deck: Thermo Q4)',
    examTargetUrl: '../study-app/index.html',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws2-4',
        skillUnlocked: 'Combined gas law state-function shortcut',
        bridgeNote: 'Drills p₁V₁/T₁ = p₂V₂/T₂ cleanly when pressure, volume, and Kelvin temperature all change at once — exact Part (a) setup.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws2-2',
        skillUnlocked: 'CO₂ ideal gas mass/density at 20 °C & 100 kPa',
        bridgeNote: 'Uses the exact same gas (CO₂, M = 44 g/mol) at the exact same surface conditions (20 °C, 100 kPa) as Q4!'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws2-1',
        skillUnlocked: 'Full SI conversion drill (cm³, kPa, g) with R = 8.314',
        bridgeNote: 'Practices the exact unit-conversion pipeline (cm³ → 10⁻⁶ m³, kPa → 10³ Pa, pV = (m/M)RT) needed to nail Q4(b) without power-of-10 slips.'
      }
    ]
  },
  {
    examNum: 'Q5',
    sampleQuestionId: 'sample-q5',
    title: 'Redrawing a 4-Stage p–V Cycle onto p–T & V–T Diagrams',
    color: '#7c3aed',
    examSummary: 'Translate a closed 4-stage p–V cycle (isobaric 2p₀, isochoric 4V₀, isobaric p₀, isothermal T₀) onto p–T and V–T axes.',
    skills: ['Week 12 State-Table method (p, V, T at all 4 vertices)', 'Mapping I.B., I.C., I.T. across coordinate planes', 'Origin-ray slope ordering (lower p = steeper V–T line)'],
    examTargetNote: 'Sample Midterm Q5 (Midterm Deck: Thermo Q5)',
    examTargetUrl: '../study-app/index.html',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws2-20',
        skillUnlocked: 'Week 12 State-Table method across I.B., I.C., I.T.',
        bridgeNote: 'Teaches the exact 3-row (p, V, T) table workflow for converting cycles between V–T, p–T, and p–V.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws2-23',
        skillUnlocked: 'Isobar origin-ray slope rule on V–T',
        bridgeNote: 'Eliminates the #1 diagram trap in Q5: knowing why the p₀ isobar (3→4) must have twice the slope of the 2p₀ isobar (1→2) on V–T.'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws2-21',
        skillUnlocked: 'Full 4-state simultaneous multi-diagram conversion',
        bridgeNote: 'Matches Q5’s 4-vertex complexity (Week 12.pdf p. 6), requiring accurate plotting across two target thermodynamic planes at once.'
      }
    ]
  },
  {
    examNum: 'Q6',
    sampleQuestionId: 'sample-q6',
    title: '3-Stage Cycle (f = 3): Thermal Efficiency η & Entropy Changes ΔS',
    color: '#9333ea',
    examSummary: 'Monatomic gas (f = 3) cycle: slanted linear 1→2 (intercept 2/3 P₁), isochoric 2→3, isothermal 3→1 (T₁). Find η, ΔS₂₃, and ΔS₃₁.',
    skills: ['Normalizing Q & W in multiples of P₁V₁', 'Slanted linear leg Q = ΔU + W_trapezoid', 'Isothermal compression work & leg-by-leg ΔS'],
    examTargetNote: 'Ready to test yourself? Sample Midterm Q6 is WS3 Cycle (f)!',
    examTargetQuestionId: 'ws3-f',
    buildup: [
      {
        tier: 1, tierLabel: 'Foundation',
        questionId: 'ws3-a',
        skillUnlocked: 'Week 13 cycle workflow (P₁V₁ units, Q_in, η, ΔS)',
        bridgeNote: 'Establishes the complete Week 13 routine: express T in T₁, sum ONLY Q > 0 legs for Q_in, compute η = W_net/Q_in and ΔS.'
      },
      {
        tier: 2, tierLabel: 'Core Technique',
        questionId: 'ws3-e',
        skillUnlocked: 'Isochoric cooling + isothermal compression return (T₁)',
        bridgeNote: 'Adds Q6’s exact 2→3 isochoric cooling and 3→1 isothermal compression legs, drilling logarithmic work and ΔS₂₃, ΔS₃₁.'
      },
      {
        tier: 3, tierLabel: 'Exam Rehearsal',
        questionId: 'ws3-b',
        skillUnlocked: 'Slanted linear p–V expansion (Q = ΔU + W_trapezoid)',
        bridgeNote: 'Adds the final missing piece before tackling Q6 (Cycle f): computing heat, work, and general ΔS on a slanted linear branch!'
      }
    ]
  }
];
