// Worksheet 3 — Topic t9: All 9 Thermodynamic Cycles of an Ideal Gas (a–i, f = 3, γ = 5/3)
window.ALL_QUESTIONS.push(
  {
    id: 'ws3-a', ws: 'WS3', origNum: 'Cycle (a)', topic: 't9', difficulty: 'Core',
    title: 'Cycle (a) — Isochoric + Isobaric Rectangular Cycle',
    courseSource: 'Week 13.pdf pp. 2–3 (Exact Worked Example!)',
    logicKey: 'Two heat-absorbing legs (1→2 isochoric, 2→3 isobaric); net work is the rectangle area (2P₁ − P₁)(7/3 V₁ − V₁) = (4/3)P₁V₁.',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes rectangular cycle <span class="math">1(V₁, P₁) → 2(V₁, 2P₁) → 3(7/3 V₁, 2P₁) → 4(7/3 V₁, P₁) → 1</span>. Determine:<br><strong>a)</strong> Heat absorbed <span class="math">Q_in</span>, net work <span class="math">W_net</span>, and thermal efficiency <span class="math">η</span>.<br><strong>b)</strong> Entropy change <span class="math">ΔS</span> for each of the four processes.',
    diagram: 'assets/cycle_a.svg',
    givens: ['f = 3 ⇒ C_V = (3/2)R, C_p = (5/2)R', 'T₁, T₂ = 2T₁, T₃ = (14/3)T₁, T₄ = (7/3)T₁', 'nRT₁ = P₁V₁'],
    steps: [
      { label: 'Step 1 — Vertex temperatures (Week 13 State Table)', body: '<span class="math">T₂ = 2T₁</span>; <span class="math">T₃ = 2(7/3)T₁ = (14/3)T₁</span>; <span class="math">T₄ = (7/3)T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (legs 1→2 and 2→3)', body: '1→2 (I.C.): <span class="math">Q₁₂ = (3/2)(2 − 1)P₁V₁ = (3/2)P₁V₁ = (9/6)P₁V₁</span>.<br>2→3 (I.B.): <span class="math">Q₂₃ = (5/2)(14/3 − 2)P₁V₁ = (5/2)(8/3)P₁V₁ = (40/6)P₁V₁</span>.<br>Total absorbed: <span class="math"><strong>Q_in = (49/6) P₁V₁ ≈ 8.167 P₁V₁</strong></span>.' },
      { label: 'Step 3 — Net work & thermal efficiency', body: '<span class="math"><strong>W_net = (2P₁ − P₁)(7/3 V₁ − V₁) = (4/3) P₁V₁ = (8/6) P₁V₁</strong></span>.<br><span class="math"><strong>η = (8/6) / (49/6) = 8/49 ≈ 16.33%</strong></span>.' },
      { label: 'Step 4 — Entropy change for every process (in units of P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = (3/2) ln 2 ≈ +1.040</span><br>• <span class="math">ΔS₂₃ = (5/2) ln(7/3) ≈ +2.118</span><br>• <span class="math">ΔS₃₄ = (3/2) ln(1/2) ≈ −1.040</span><br>• <span class="math">ΔS₄₁ = (5/2) ln(3/7) ≈ −2.118</span>.' }
    ],
    answer: 'a) Q_in = (49/6)P₁V₁, W_net = (4/3)P₁V₁, η = 8/49 (16.33%) · b) ΔS = ±(3/2)ln2, ±(5/2)ln(7/3) × (P₁V₁/T₁)',
    verify: 'Exact match with Week 13.pdf pp. 2–3! ΣΔS = 0 exactly, and 16.33% < η_Carnot = 1 − 3/14 = 78.6%.'
  },
  {
    id: 'ws3-b', ws: 'WS3', origNum: 'Cycle (b)', topic: 't9', difficulty: 'Standard',
    title: 'Cycle (b) — Trapezoid with Linear Expansion (2→3)',
    courseSource: 'Week 13.pdf pp. 4–5 (Exact Worked Example — Student Typo 4/37 Fixed!)',
    logicKey: 'On slanted linear leg 2→3, compute Q₂₃ = ΔU₂₃ + W₂₃ (trapezoid area) and use the Professor’s General Entropy Formula ΔS = (3/2)ln[(T₃/T₂)(V₃/V₂)^(2/3)].',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(V₁, 2P₁) → 3(7/3 V₁, 3P₁) → 4(7/3 V₁, P₁) → 1</span>. Determine:<br><strong>a)</strong> <span class="math">Q_in</span>, <span class="math">W_net</span>, and <span class="math">η</span>.<br><strong>b)</strong> <span class="math">ΔS</span> for each process.',
    diagram: 'assets/cycle_b.svg',
    givens: ['T₁, T₂ = 2T₁, T₃ = 3(7/3)T₁ = 7T₁, T₄ = (7/3)T₁', 'f = 3 ⇒ 2/f = 2/3'],
    steps: [
      { label: 'Step 1 — Vertex temperatures', body: '<span class="math">T₂ = 2T₁</span>, <span class="math">T₃ = 3 × (7/3)T₁ = 7T₁</span>, <span class="math">T₄ = (7/3)T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (legs 1→2 and 2→3)', body: '1→2 (I.C.): <span class="math">Q₁₂ = (3/2)(2 − 1)P₁V₁ = (9/6)P₁V₁</span>.<br>2→3 (linear, dP>0, dV>0 ⇒ Q>0 everywhere): <span class="math">ΔU₂₃ = (3/2)(7 − 2)P₁V₁ = (45/6)P₁V₁</span>; <span class="math">W₂₃ = ½(2 + 3)(4/3)P₁V₁ = (20/6)P₁V₁</span> ⇒ <span class="math">Q₂₃ = (65/6)P₁V₁</span>.<br>Total: <span class="math"><strong>Q_in = (74/6) P₁V₁ = (37/3) P₁V₁ ≈ 12.333 P₁V₁</strong></span>.' },
      { label: 'Step 3 — Net work & thermal efficiency', body: 'Enclosed trapezoid area: <span class="math"><strong>W_net = ½(1 + 2)(4/3)P₁V₁ = 2 P₁V₁ = (12/6) P₁V₁</strong></span>.<br><span class="math"><strong>η = 12 / 74 = 6/37 ≈ 16.22%</strong></span>.' },
      { label: 'Step 4 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = (3/2) ln 2 ≈ +1.040</span><br>• <span class="math">ΔS₂₃ = (3/2) ln(7/2) + ln(7/3) ≈ +2.726</span><br>• <span class="math">ΔS₃₄ = (3/2) ln(1/3) ≈ −1.648</span><br>• <span class="math">ΔS₄₁ = (5/2) ln(3/7) ≈ −2.118</span>.' }
    ],
    answer: 'a) Q_in = (37/3)P₁V₁, W_net = 2P₁V₁, η = 6/37 (16.22%) · b) ΔS = +1.040, +2.726, −1.648, −2.118 (× P₁V₁/T₁)',
    verify: 'Class-note catch! Week 13.pdf p. 5 had the exact fraction 12/74 but mis-reduced it to 4/37 (11%); the true reduction is 6/37 = 16.22%! ΣΔS = 1.040 + 2.726 − 1.648 − 2.118 = 0.000!'
  },
  {
    id: 'ws3-c', ws: 'WS3', origNum: 'Cycle (c)', topic: 't9', difficulty: 'Standard',
    title: 'Cycle (c) — Isochoric + Isothermal (T₂) + Isobaric',
    courseSource: 'Week 13.pdf p. 5 (Started in Class — Completed & Verified Here!)',
    logicKey: 'Heat enters on BOTH 1→2 (isochoric heating) and 2→3 (isothermal expansion Q₂₃ = 2P₁V₁ ln 2). Net work = W₂₃ − |W₃₁| = (2 ln 2 − 1)P₁V₁.',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(V₁, 2P₁) → 3(2V₁, P₁)</span> along isotherm <span class="math">T₂ = 2T₁</span>, then isobaric <span class="math">3 → 1</span>. Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_c.svg',
    givens: ['T₁, T₂ = T₃ = 2T₁', '2→3: isotherm at 2T₁ (V₁ → 2V₁)', '3→1: isobar at P₁ (2V₁ → V₁)'],
    steps: [
      { label: 'Step 1 — Heat absorbed Q_in (legs 1→2 and 2→3)', body: '1→2 (I.C.): <span class="math">Q₁₂ = (3/2)(2 − 1)P₁V₁ = 1.5 P₁V₁</span>.<br>2→3 (I.T. at <span class="math">2T₁</span>): <span class="math">Q₂₃ = W₂₃ = nR(2T₁) ln(2V₁/V₁) = 2 ln(2) P₁V₁ ≈ 1.386 P₁V₁</span>.<br>Total: <span class="math"><strong>Q_in = (3/2 + 2 ln 2) P₁V₁ ≈ 2.886 P₁V₁</strong></span>.' },
      { label: 'Step 2 — Net work & thermal efficiency', body: '3→1 (I.B.): <span class="math">W₃₁ = P₁(V₁ − 2V₁) = −P₁V₁</span>.<br><span class="math"><strong>W_net = (2 ln 2 − 1) P₁V₁ ≈ 0.3863 P₁V₁</strong></span>.<br><span class="math"><strong>η = (2 ln 2 − 1) / (3/2 + 2 ln 2) ≈ 13.38%</strong></span>.' },
      { label: 'Step 3 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = (3/2) ln 2 ≈ +1.040</span><br>• <span class="math">ΔS₂₃ = Q₂₃ / (2T₁) = ln 2 ≈ +0.693</span><br>• <span class="math">ΔS₃₁ = (5/2) ln(1/2) ≈ −1.733</span>.' }
    ],
    answer: 'a) Q_in = (1.5 + 2ln2)P₁V₁, W_net = (2ln2 − 1)P₁V₁, η = 13.38% · b) ΔS = +(3/2)ln2, +ln2, −(5/2)ln2 (× P₁V₁/T₁)',
    verify: 'First Law check: Q₃₁ = −2.5 P₁V₁ ⇒ Q_tot = 1.5 + 2ln2 − 2.5 = 2ln2 − 1 = W_net! Entropy closure: 1.5 + 1 − 2.5 = 0!'
  },
  {
    id: 'ws3-d', ws: 'WS3', origNum: 'Cycle (d)', topic: 't9', difficulty: 'Standard',
    title: 'Cycle (d) — Ericsson-Type Cycle (Two Isobars & Two Isotherms)',
    courseSource: 'Week 13.pdf Cycle Framework (2 Isobars + 2 Isotherms)',
    logicKey: 'The two isobaric works cancel (+P₁V₁ and −P₁V₁)! So W_net comes purely from the two isotherms: (2ln2 − ln2)P₁V₁ = (ln 2)P₁V₁!',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(2V₁, P₁) → 3(4V₁, P₁/2) → 4(2V₁, P₁/2) → 1</span>, where <span class="math">2→3</span> is isotherm <span class="math">T₂ = 2T₁</span> and <span class="math">4→1</span> is isotherm <span class="math">T₁</span>. Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_d.svg',
    givens: ['T₁ = T₄, T₂ = T₃ = 2T₁', 'Isobars: 1→2 (P₁), 3→4 (P₁/2)', 'Isotherms: 2→3 (2T₁), 4→1 (T₁)'],
    steps: [
      { label: 'Step 1 — Heat absorbed Q_in (legs 1→2 and 2→3)', body: '1→2 (I.B.): <span class="math">Q₁₂ = (5/2)(2 − 1)P₁V₁ = 2.5 P₁V₁</span>.<br>2→3 (I.T. at <span class="math">2T₁</span>): <span class="math">Q₂₃ = 2 P₁V₁ ln(4/2) = 2 ln(2) P₁V₁</span>.<br>Total: <span class="math"><strong>Q_in = (5/2 + 2 ln 2) P₁V₁ ≈ 3.886 P₁V₁</strong></span>.' },
      { label: 'Step 2 — Net work & efficiency', body: 'Isobar works cancel: <span class="math">W₁₂ = +P₁V₁</span>, <span class="math">W₃₄ = (P₁/2)(−2V₁) = −P₁V₁</span>.<br>Isotherm works: <span class="math">W₂₃ = +2ln(2)P₁V₁</span>, <span class="math">W₄₁ = −ln(2)P₁V₁</span>.<br><span class="math"><strong>W_net = (ln 2) P₁V₁ ≈ 0.6931 P₁V₁</strong></span>; <span class="math"><strong>η = ln 2 / (2.5 + 2 ln 2) ≈ 17.84%</strong></span>.' },
      { label: 'Step 3 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = +(5/2) ln 2 ≈ +1.733</span><br>• <span class="math">ΔS₂₃ = +ln 2 ≈ +0.693</span><br>• <span class="math">ΔS₃₄ = −(5/2) ln 2 ≈ −1.733</span><br>• <span class="math">ΔS₄₁ = −ln 2 ≈ −0.693</span>.' }
    ],
    answer: 'a) Q_in = (2.5 + 2ln2)P₁V₁, W_net = (ln2)P₁V₁, η = 17.84% · b) ΔS = ±(5/2)ln2, ±ln2 (× P₁V₁/T₁)',
    verify: 'Note: with ideal regeneration (transferring Q₃₄ to Q₁₂), efficiency would reach Carnot 1 − T₁/T₂ = 50%; without regeneration it is 17.84%.'
  },
  {
    id: 'ws3-e', ws: 'WS3', origNum: 'Cycle (e)', topic: 't9', difficulty: 'Core',
    title: 'Cycle (e) — Isobaric + Isochoric + Isothermal (T₁)',
    courseSource: 'Week 13.pdf Cycle Framework',
    logicKey: 'ONLY leg 1→2 (isobaric expansion) absorbs heat: Q_in = (5/2)P₁V₁! Both 2→3 (isochoric cooling) and 3→1 (isothermal compression) reject heat.',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(2V₁, P₁) → 3(2V₁, P₁/2) → 1</span> (isotherm <span class="math">T₁</span>). Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_e.svg',
    givens: ['T₁ = T₃, T₂ = 2T₁', 'Only 1→2 absorbs heat'],
    steps: [
      { label: 'Step 1 — Heat absorbed Q_in (leg 1→2 only)', body: '<span class="math"><strong>Q_in = Q₁₂ = (5/2)(2 − 1)P₁V₁ = (5/2) P₁V₁ = 2.5 P₁V₁</strong></span>.' },
      { label: 'Step 2 — Net work & efficiency', body: '<span class="math">W₁₂ = +P₁V₁</span>, <span class="math">W₂₃ = 0</span>, <span class="math">W₃₁ = P₁V₁ ln(1/2) = −ln(2) P₁V₁</span>.<br><span class="math"><strong>W_net = (1 − ln 2) P₁V₁ ≈ 0.3069 P₁V₁</strong></span>.<br><span class="math"><strong>η = (1 − ln 2) / 2.5 = 2(1 − ln 2)/5 ≈ 12.27%</strong></span>.' },
      { label: 'Step 3 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = +(5/2) ln 2 ≈ +1.733</span><br>• <span class="math">ΔS₂₃ = −(3/2) ln 2 ≈ −1.040</span><br>• <span class="math">ΔS₃₁ = −ln 2 ≈ −0.693</span>.' }
    ],
    answer: 'a) Q_in = 2.5 P₁V₁, W_net = (1 − ln2)P₁V₁, η = 12.27% · b) ΔS = +(5/2)ln2, −(3/2)ln2, −ln2 (× P₁V₁/T₁)',
    verify: 'First Law: Q_tot = 2.5 − 1.5 − ln2 = 1 − ln2 = W_net! Entropy closure: 2.5 − 1.5 − 1 = 0!'
  },
  {
    id: 'ws3-f', ws: 'WS3', origNum: 'Cycle (f)', topic: 't9', difficulty: 'Standard',
    title: 'Cycle (f) — Linear Expansion + Isochoric + Isothermal (Sample Midterm Q6!)',
    courseSource: 'Sample Midterm Q6 (EP2_mockup_thermo_key.pdf p. 7)',
    logicKey: 'The dashed extension of 1→2 hits (0, 2/3 P₁), so P₂ = (7/6)P₁ and T₂ = (7/4)T₁. Only 1→2 absorbs heat: Q_in = (5/3)P₁V₁.',
    statement: 'Monatomic ideal gas (<span class="math">f = 3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(3/2 V₁, P₂) → 3(3/2 V₁, 2/3 P₁) → 1</span> (isotherm <span class="math">T₁</span>), where line <span class="math">1→2</span> extends to <span class="math">(0, 2/3 P₁)</span>. Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_f.svg',
    givens: ['Line 1→2: P(V) = (2/3)P₁ + (P₁/3V₁)V ⇒ P₂ = (7/6)P₁', 'T₂ = (7/6)(3/2)T₁ = (7/4)T₁, T₃ = T₁'],
    steps: [
      { label: 'Step 1 — State 2 pressure & temperature', body: 'At <span class="math">V₂ = (3/2)V₁</span>: <span class="math">P₂ = (2/3 + 1/2)P₁ = (7/6)P₁</span>, so <span class="math">T₂ = (7/6)(3/2)T₁ = (7/4)T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (leg 1→2 only)', body: '<span class="math">ΔU₁₂ = (3/2)(3/4)P₁V₁ = (27/24)P₁V₁</span>; <span class="math">W₁₂ = ½(1 + 7/6)(1/2)P₁V₁ = (13/24)P₁V₁</span>.<br><span class="math"><strong>Q_in = Q₁₂ = (40/24) P₁V₁ = (5/3) P₁V₁ ≈ 1.667 P₁V₁</strong></span>.' },
      { label: 'Step 3 — Net work & thermal efficiency', body: '<span class="math">W₃₁ = −ln(3/2) P₁V₁</span> ⇒ <span class="math"><strong>W_net = [13/24 − ln(3/2)] P₁V₁ ≈ 0.1362 P₁V₁</strong></span>.<br><span class="math"><strong>η = [13 − 24 ln(3/2)] / 40 ≈ 8.17%</strong></span>.' },
      { label: 'Step 4 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = (3/2)ln(7/4) + ln(3/2) ≈ +1.245</span><br>• <span class="math">ΔS₂₃ = (3/2)ln(4/7) ≈ −0.839</span><br>• <span class="math">ΔS₃₁ = ln(2/3) ≈ −0.405</span>.' }
    ],
    answer: 'a) Q_in = (5/3)P₁V₁, W_net = [13/24 − ln(3/2)]P₁V₁, η = 8.17% · b) ΔS = +1.245, −0.839, −0.405 (× P₁V₁/T₁)',
    verify: 'Exact match with Sample Midterm Q6! (Handwritten key truncates 0.0817 to 8.1%.) ΣΔS = 0 exactly!'
  },
  {
    id: 'ws3-g', ws: 'WS3', origNum: 'Cycle (g)', topic: 't9', difficulty: 'Challenge',
    title: 'Cycle (g) — Adiabatic + Isobaric + Isochoric (γ = 5/3)',
    courseSource: 'Adiabatic Relations (PV^(5/3) = const, Q = 0, ΔS = 0) + Week 13 Framework',
    logicKey: 'On adiabat 1→2: Q₁₂ = 0 and ΔS₁₂ = 0! Use PV^(5/3) = const to get V₂ = 2^(3/5)V₁ and T₂ = 2^(−2/5)T₁. ONLY 3→1 (isochoric heating) absorbs heat!',
    statement: 'Monatomic ideal gas (<span class="math">f = 3, γ = 5/3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(V₂, P₁/2)</span> (adiabatic), <span class="math">2 → 3(V₁, P₁/2)</span> (isobaric), <span class="math">3 → 1</span> (isochoric). Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_g.svg',
    givens: ['γ = 5/3 ⇒ 1/γ = 3/5, (γ−1)/γ = 2/5', 'V₂ = 2^(3/5)V₁ ≈ 1.5157 V₁', 'T₂ = 2^(−2/5)T₁ ≈ 0.7579 T₁, T₃ = ½T₁'],
    steps: [
      { label: 'Step 1 — State 2 from adiabatic expansion 1→2', body: '<span class="math">P₁ V₁^(5/3) = (P₁/2) V₂^(5/3) ⇒ V₂ = 2^(3/5) V₁ ≈ 1.5157 V₁</span>.<br><span class="math">T₂ = T₁ (P₂V₂)/(P₁V₁) = 2^(−2/5) T₁ ≈ 0.7579 T₁</span>; State 3 (isochoric under 1): <span class="math">T₃ = 0.5 T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (leg 3→1 only) & rejected Q_out', body: '1→2 (adiabat): <span class="math">Q₁₂ = 0</span>.<br>2→3 (I.B. cooling): <span class="math">Q₂₃ = (5/2)(0.5 − 2^(−2/5))P₁V₁ ≈ −0.6446 P₁V₁</span>.<br>3→1 (I.C. heating): <span class="math"><strong>Q_in = Q₃₁ = (3/2)(1 − 0.5)P₁V₁ = (3/4) P₁V₁ = 0.75 P₁V₁</strong></span>.' },
      { label: 'Step 3 — Net work & thermal efficiency', body: '<span class="math"><strong>W_net = Q_in + Q₂₃ = [3/4 + 5/4 − (5/2)·2^(−2/5)] P₁V₁ = [2 − 5·2^(−7/5)] P₁V₁ ≈ 0.1054 P₁V₁</strong></span>.<br><span class="math"><strong>η = W_net / Q_in = (8 − 10·2^(−2/5)) / 3 ≈ 14.05%</strong></span>.' },
      { label: 'Step 4 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = <strong>0</strong></span> (reversible adiabat!)<br>• <span class="math">ΔS₂₃ = (5/2) ln(T₃/T₂) = (5/2) ln(2^(−3/5)) = −(3/2) ln 2 ≈ −1.040</span><br>• <span class="math">ΔS₃₁ = (3/2) ln(T₁/T₃) = +(3/2) ln 2 ≈ +1.040</span>.' }
    ],
    answer: 'a) Q_in = 0.75 P₁V₁, W_net ≈ 0.1054 P₁V₁, η = 14.05% · b) ΔS = 0, −(3/2)ln2, +(3/2)ln2 (× P₁V₁/T₁)',
    verify: 'Check W_net directly: W₁₂ = −ΔU₁₂ = 1.5(1 − 0.7579) = 0.3632; W₂₃ = 0.5(1 − 1.5157) = −0.2579; sum = 0.1054! Exact!'
  },
  {
    id: 'ws3-h', ws: 'WS3', origNum: 'Cycle (h)', topic: 't9', difficulty: 'Challenge',
    title: 'Cycle (h) — Isobaric + Isochoric + Adiabatic (γ = 5/3)',
    courseSource: 'Adiabatic Relations (PV^(5/3) = const, Q = 0, ΔS = 0) + Week 13 Framework',
    logicKey: 'State 3 lies on the adiabat through 1 at P₁/2, so V₂ = V₃ = 2^(3/5)V₁ and T₃ = 2^(−2/5)T₁. ONLY 1→2 (isobaric expansion) absorbs heat!',
    statement: 'Monatomic ideal gas (<span class="math">f = 3, γ = 5/3</span>) undergoes cycle <span class="math">1(V₁, P₁) → 2(V₂, P₁)</span> (isobaric), <span class="math">2 → 3(V₂, P₁/2)</span> (isochoric), <span class="math">3 → 1</span> (adiabatic). Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_h.svg',
    givens: ['V₂ = 2^(3/5)V₁ ≈ 1.5157 V₁', 'T₂ = 2^(3/5)T₁ ≈ 1.5157 T₁', 'T₃ = 2^(−2/5)T₁ ≈ 0.7579 T₁'],
    steps: [
      { label: 'Step 1 — State 2 & State 3 temperatures', body: 'Adiabat <span class="math">3 → 1</span> fixes <span class="math">V₂ = 2^(3/5)V₁</span> and <span class="math">T₃ = 2^(−2/5)T₁</span>. Isobar <span class="math">1 → 2</span> gives <span class="math">T₂ = (V₂/V₁)T₁ = 2^(3/5)T₁ ≈ 1.5157 T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (leg 1→2 only) & rejected Q₂₃', body: '<span class="math"><strong>Q_in = Q₁₂ = (5/2)(2^(3/5) − 1) P₁V₁ ≈ 1.2893 P₁V₁</strong></span>.<br>2→3 (I.C. cooling): <span class="math">Q₂₃ = (3/2)(2^(−2/5) − 2^(3/5)) P₁V₁ = −(3/2)·2^(−2/5) P₁V₁ ≈ −1.1368 P₁V₁</span>.<br>3→1 (adiabat): <span class="math">Q₃₁ = 0</span>.' },
      { label: 'Step 3 — Net work & thermal efficiency', body: '<span class="math"><strong>W_net = Q₁₂ + Q₂₃ ≈ 0.1525 P₁V₁</strong></span>.<br><span class="math"><strong>η = 1 − (3/5)·2^(−2/5) / (2^(3/5) − 1) ≈ 11.83%</strong></span>.' },
      { label: 'Step 4 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = (5/2) ln(2^(3/5)) = +(3/2) ln 2 ≈ +1.040</span><br>• <span class="math">ΔS₂₃ = (3/2) ln(1/2) = −(3/2) ln 2 ≈ −1.040</span><br>• <span class="math">ΔS₃₁ = <strong>0</strong></span> (reversible adiabat!).' }
    ],
    answer: 'a) Q_in ≈ 1.289 P₁V₁, W_net ≈ 0.1525 P₁V₁, η = 11.83% · b) ΔS = +(3/2)ln2, −(3/2)ln2, 0 (× P₁V₁/T₁)',
    verify: 'Direct work check: W₁₂ = 2^(3/5) − 1 = 0.5157; W₃₁ = −1.5(1 − 0.7579) = −0.3632; W_net = 0.1525! ΣΔS = 0!'
  },
  {
    id: 'ws3-i', ws: 'WS3', origNum: 'Cycle (i)', topic: 't9', difficulty: 'Challenge',
    title: 'Cycle (i) — Brayton / Joule Cycle (2 Isobars + 2 Adiabats)',
    courseSource: 'Adiabatic Power Cycle (Gas Turbine / Brayton Efficiency η = 1 − r_p^((1−γ)/γ))',
    logicKey: 'Both adiabats have Q = 0 and ΔS = 0! Because both adiabats span the same pressure ratio r_p = 2, the efficiency collapses to the famous Brayton formula η = 1 − 2^(−2/5)!',
    statement: 'Monatomic ideal gas (<span class="math">f = 3, γ = 5/3</span>) undergoes Brayton cycle <span class="math">1(V₁, P₁) → 2(2V₁, P₁)</span> (isobaric), <span class="math">2 → 3(V₃, P₁/2)</span> (adiabatic), <span class="math">3 → 4(V₄, P₁/2)</span> (isobaric), <span class="math">4 → 1</span> (adiabatic). Find (a) <span class="math">Q_in, W_net, η</span> and (b) all <span class="math">ΔS</span>.',
    diagram: 'assets/cycle_i.svg',
    givens: ['Pressure ratio r_p = P₁ / (P₁/2) = 2', 'T₁, T₂ = 2T₁, T₃ = 2^(3/5)T₁, T₄ = 2^(−2/5)T₁', 'V₄ = 2^(3/5)V₁, V₃ = 2^(8/5)V₁'],
    steps: [
      { label: 'Step 1 — Vertex temperatures via adiabat relation T P^(−2/5) = const', body: '1→2 (I.B.): <span class="math">T₂ = 2T₁</span>.<br>2→3 (adiabat, P halves): <span class="math">T₃ = T₂ · 2^(−2/5) = 2^(3/5) T₁ ≈ 1.5157 T₁</span>.<br>4→1 (adiabat, P halves going 1→4): <span class="math">T₄ = T₁ · 2^(−2/5) ≈ 0.7579 T₁</span>.' },
      { label: 'Step 2 — Heat absorbed Q_in (1→2) & rejected Q_out (3→4)', body: '<span class="math"><strong>Q_in = Q₁₂ = (5/2)(2 − 1)P₁V₁ = (5/2) P₁V₁ = 2.5 P₁V₁</strong></span>.<br><span class="math">Q₃₄ = (5/2)(T₄ − T₃)/T₁ · P₁V₁ = −(5/2)·2^(−2/5) P₁V₁ ≈ −1.8946 P₁V₁</span>.<br>(Adiabats: <span class="math">Q₂₃ = Q₄₁ = 0</span>.)' },
      { label: 'Step 3 — Net work & exact Brayton efficiency', body: '<span class="math"><strong>W_net = Q₁₂ + Q₃₄ = (5/2)[1 − 2^(−2/5)] P₁V₁ ≈ 0.6054 P₁V₁</strong></span>.<br><span class="math"><strong>η = W_net / Q_in = 1 − 2^(−2/5) ≈ 24.21%</strong></span>.' },
      { label: 'Step 4 — Entropy changes (× P₁V₁/T₁)', body: '• <span class="math">ΔS₁₂ = +(5/2) ln 2 ≈ +1.733</span><br>• <span class="math">ΔS₂₃ = <strong>0</strong></span> (adiabat)<br>• <span class="math">ΔS₃₄ = (5/2) ln(T₄/T₃) = −(5/2) ln 2 ≈ −1.733</span><br>• <span class="math">ΔS₄₁ = <strong>0</strong></span> (adiabat).' }
    ],
    answer: 'a) Q_in = 2.5 P₁V₁, W_net ≈ 0.6054 P₁V₁, η = 1 − 2^(−2/5) = 24.21% · b) ΔS = +(5/2)ln2, 0, −(5/2)ln2, 0 (× P₁V₁/T₁)',
    verify: 'Highest efficiency of all 9 cycles (24.21%)! Check Carnot bound: 1 − T₄/T₂ = 1 − 2^(−7/5) = 62.1% > 24.21%. ΣΔS = 0!'
  }
);
