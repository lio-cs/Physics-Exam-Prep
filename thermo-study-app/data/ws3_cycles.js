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
      {
        label: 'Step 1 — Given Gas Constants & Week 13 State Table (p, V, T)',
        body:
          'For a monatomic ideal gas (<span class="math">f = 3</span>, closed system <span class="math">n = const</span>):<br>' +
          '<div class="ex-sub">• Molar heat capacities: <span class="math">C_V = (f/2)R = (3/2)R</span>, <span class="math">C_p = C_V + R = (5/2)R</span><br>' +
          '• Normalization identity (State 1): <span class="math">n R T₁ = P₁ V₁</span> ⇒ <span class="math">n R = P₁ V₁ / T₁</span></div>' +
          'Compute every vertex temperature from <span class="math">T_k = T₁ · (P_k V_k) / (P₁ V₁)</span>:<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>P</th><th>V</th><th>T = T₁(PV / P₁V₁)</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>P₁</td><td>V₁</td><td>T₁</td></tr>' +
          '<tr><td><strong>2</strong></td><td>2P₁</td><td>V₁</td><td>2 T₁</td></tr>' +
          '<tr><td><strong>3</strong></td><td>2P₁</td><td>(7/3)V₁</td><td>(14/3) T₁</td></tr>' +
          '<tr><td><strong>4</strong></td><td>P₁</td><td>(7/3)V₁</td><td>(7/3) T₁</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Leg-by-Leg Energy Ledger (ΔU, W, Q) & Heat Absorbed Q_in',
        body:
          'Check the sign of heat <span class="math">Q</span> on <strong>every branch</strong> (using <span class="math">nRΔT = (P₁V₁/T₁)ΔT</span>):<br>' +
          '<div class="ex-eq">• 1 → 2 (I.C. heating): &nbsp; W₁₂ = 0, &nbsp; Q₁₂ = n C_V (T₂ − T₁) = (3/2)(2 − 1) P₁V₁ = +(3/2) P₁V₁ = +(9/6) P₁V₁ &nbsp;(&gt; 0)</div>' +
          '<div class="ex-eq">• 2 → 3 (I.B. expansion): &nbsp; Q₂₃ = n C_p (T₃ − T₂) = (5/2)(14/3 − 2) P₁V₁ = (5/2)(8/3) P₁V₁ = +(40/6) P₁V₁ &nbsp;(&gt; 0)</div>' +
          '<div class="ex-eq">• 3 → 4 (I.C. cooling): &nbsp; W₃₄ = 0, &nbsp; Q₃₄ = (3/2)(7/3 − 14/3) P₁V₁ = −(21/6) P₁V₁ &nbsp;(&lt; 0, rejected)</div>' +
          '<div class="ex-eq">• 4 → 1 (I.B. compression): &nbsp; Q₄₁ = (5/2)(1 − 7/3) P₁V₁ = −(20/6) P₁V₁ &nbsp;(&lt; 0, rejected)</div>' +
          'Sum <strong>ONLY the positive-heat legs</strong> (<span class="math">Q > 0</span>) to obtain <span class="math">Q_in</span>:<br>' +
          '<div class="ex-eq">Q_in = Q₁₂ + Q₂₃ = (9/6 + 40/6) P₁V₁ = <strong>(49/6) P₁V₁ ≈ 8.167 P₁V₁</strong></div>' +
          '<div class="ex-note"><strong>Exam Trap:</strong> Never include negative-heat legs (<span class="math">Q₃₄, Q₄₁</span>) in <span class="math">Q_in</span>! Putting <span class="math">Q_net</span> in the denominator always gives a fake <span class="math">η = 100%</span>.</div>'
      },
      {
        label: 'Step 3 — Part (a): Net Work W_net & Thermal Efficiency η',
        body:
          'Net work per clockwise cycle equals the enclosed rectangle area on the <span class="math">P–V</span> diagram (verify via <span class="math">W₂₃ + W₄₁</span>):<br>' +
          '<div class="ex-eq">W_net = (P₂ − P₁)(V₃ − V₁) = (2P₁ − P₁)(7/3 V₁ − V₁) = <strong>(4/3) P₁V₁ = (8/6) P₁V₁</strong></div>' +
          'Divide <span class="math">W_net</span> by <span class="math">Q_in</span> (the <span class="math">P₁V₁</span> and denominator 6 cancel cleanly):<br>' +
          '<div class="ex-eq">η = W_net / Q_in = (8/6 P₁V₁) / (49/6 P₁V₁) = <strong>8/49 ≈ 0.1633 = 16.33%</strong></div>' +
          '<span class="ex-box">(a) Q_in = (49/6)P₁V₁ &nbsp;·&nbsp; W_net = (4/3)P₁V₁ &nbsp;·&nbsp; η = 8/49 (16.33%)</span>'
      },
      {
        label: 'Step 4 — Part (b): Entropy Change ΔS for All Four Processes',
        body:
          'Apply the reversible ideal-gas entropy formulas (<span class="math">ΔS_IC = n C_V ln(T_b/T_a)</span>, <span class="math">ΔS_IB = n C_p ln(T_b/T_a)</span>) with <span class="math">nR = P₁V₁/T₁</span>:<br>' +
          '<div class="ex-eq">• 1 → 2 (I.C.): &nbsp; ΔS₁₂ = (3/2)(P₁V₁/T₁) ln(T₂/T₁) = <strong>+(3/2)(P₁V₁/T₁) ln(2) ≈ +1.040 P₁V₁/T₁</strong></div>' +
          '<div class="ex-eq">• 2 → 3 (I.B.): &nbsp; ΔS₂₃ = (5/2)(P₁V₁/T₁) ln(T₃/T₂) = <strong>+(5/2)(P₁V₁/T₁) ln(7/3) ≈ +2.118 P₁V₁/T₁</strong></div>' +
          '<div class="ex-eq">• 3 → 4 (I.C.): &nbsp; ΔS₃₄ = (3/2)(P₁V₁/T₁) ln(T₄/T₃) = <strong>+(3/2)(P₁V₁/T₁) ln(1/2) ≈ −1.040 P₁V₁/T₁</strong></div>' +
          '<div class="ex-eq">• 4 → 1 (I.B.): &nbsp; ΔS₄₁ = (5/2)(P₁V₁/T₁) ln(T₁/T₄) = <strong>+(5/2)(P₁V₁/T₁) ln(3/7) ≈ −2.118 P₁V₁/T₁</strong></div>' +
          'State-function closure check: <span class="math">ΣΔS = (+1.040 − 1.040) + (+2.118 − 2.118) = 0</span> ✓.<br>' +
          '<span class="ex-box">(b) ΔS = +(3/2)ln2, +(5/2)ln(7/3), −(3/2)ln2, −(5/2)ln(7/3) × (P₁V₁/T₁)</span>'
      }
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
      {
        label: 'Step 1 — Gas Parameters & 4-State Table (P, V, T)',
        body:
          'Monatomic ideal gas: <span class="math">f = 3</span>, <span class="math">C_V = (3/2)R</span>, <span class="math">C_p = (5/2)R</span>, <span class="math">nRT₁ = P₁V₁</span>. Compute every vertex temperature from <span class="math">T_k = T₁(P_k V_k)/(P₁V₁)</span>:<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>P</th><th>V</th><th>T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>P₁</td><td>V₁</td><td>T₁</td></tr>' +
          '<tr><td><strong>2</strong></td><td>2P₁</td><td>V₁</td><td>2 T₁</td></tr>' +
          '<tr><td><strong>3</strong></td><td>3P₁</td><td>(7/3)V₁</td><td>7 T₁</td></tr>' +
          '<tr><td><strong>4</strong></td><td>P₁</td><td>(7/3)V₁</td><td>(7/3) T₁</td></tr></tbody></table>'
      },
      {
        label: 'Step 2 — Heat Absorbed Q_in (Including the Slanted Linear Leg 2 → 3!)',
        body:
          'Identify which legs absorb heat (<span class="math">Q > 0</span>) vs. reject heat (<span class="math">Q < 0</span>):<br>' +
          '• <strong>1 → 2 (I.C. heating):</strong> <span class="math">W₁₂ = 0</span>,<br>' +
          '<div class="ex-eq">Q₁₂ = ΔU₁₂ = (3/2)(T₂ − T₁)/T₁ · P₁V₁ = (3/2)(2 − 1) P₁V₁ = (3/2) P₁V₁ = <strong>+(9/6) P₁V₁</strong> &nbsp;(&gt; 0)</div>' +
          '• <strong>2 → 3 (Slanted linear expansion):</strong> Along the entire line, BOTH <span class="math">dP > 0</span> and <span class="math">dV > 0</span>, so <span class="math">dT > 0</span> and <span class="math">δQ = dU + P dV > 0</span> everywhere (no heat-sign reversal!). Apply the First Law <span class="math">Q₂₃ = ΔU₂₃ + W₂₃</span>:<br>' +
          '<div class="ex-eq">ΔU₂₃ = (3/2)(7 − 2) P₁V₁ = (15/2) P₁V₁ = (45/6) P₁V₁</div>' +
          '<div class="ex-eq">W₂₃ = Area of trapezoid = ½(P₂ + P₃)(V₃ − V₂) = ½(2P₁ + 3P₁)(4/3 V₁) = (10/3) P₁V₁ = (20/6) P₁V₁</div>' +
          '<div class="ex-eq">Q₂₃ = ΔU₂₃ + W₂₃ = (45/6 + 20/6) P₁V₁ = <strong>+(65/6) P₁V₁</strong> &nbsp;(&gt; 0)</div>' +
          '• Legs <strong>3 → 4</strong> (I.C. cooling, <span class="math">Q₃₄ = −7 P₁V₁ < 0</span>) and <strong>4 → 1</strong> (I.B. compression, <span class="math">Q₄₁ = −(10/3) P₁V₁ < 0</span>) both reject heat. Therefore:<br>' +
          '<div class="ex-eq">Q_in = Q₁₂ + Q₂₃ = (9/6 + 65/6) P₁V₁ = (74/6) P₁V₁ = <strong>(37/3) P₁V₁ ≈ 12.333 P₁V₁</strong></div>'
      },
      {
        label: 'Step 3 — Part (a): Net Work W_net & Thermal Efficiency η',
        body:
          'Enclosed area of the cycle on <span class="math">P–V</span> is a vertical trapezoid with parallel sides <span class="math">(2P₁ − P₁) = P₁</span> and <span class="math">(3P₁ − P₁) = 2P₁</span> and horizontal width <span class="math">(7/3 − 1)V₁ = (4/3)V₁</span>:<br>' +
          '<div class="ex-eq">W_net = ½(P₁ + 2P₁)(4/3 V₁) = <strong>2 P₁V₁ = (12/6) P₁V₁</strong></div>' +
          'Compute thermal efficiency (check fraction reduction carefully!):<br>' +
          '<div class="ex-eq">η = W_net / Q_in = (12/6 P₁V₁) / (74/6 P₁V₁) = 12 / 74 = <strong>6/37 ≈ 0.1622 = 16.22%</strong></div>' +
          '<span class="ex-box">(a) Q_in = (37/3)P₁V₁ &nbsp;·&nbsp; W_net = 2P₁V₁ &nbsp;·&nbsp; η = 6/37 (16.22%)</span>' +
          '<div class="ex-note"><strong>Class-Note Catch:</strong> Week 13.pdf p. 5 reached the exact fraction <span class="math">12/74</span>, then accidentally reduced it to <span class="math">4/37</span> (11%). Dividing numerator and denominator by 2 gives <strong>6/37 = 16.22%</strong>!</div>'
      },
      {
        label: 'Step 4 — Part (b): Entropy Changes (Using the General Entropy Formula on 2 → 3)',
        body:
          'Because leg <span class="math">2 → 3</span> is neither isochoric, isobaric, nor isothermal, use the <strong>Week 13 General Ideal-Gas Entropy Formula</strong>:<br>' +
          '<div class="ex-eq">ΔS_ab = n C_V ln(T_b/T_a) + n R ln(V_b/V_a) = (P₁V₁/T₁) [ (3/2) ln(T_b/T_a) + ln(V_b/V_a) ]</div>' +
          'Evaluate all four legs (in units of <span class="math">P₁V₁/T₁</span>):<br>' +
          '<div class="ex-eq">• 1 → 2 (I.C.): &nbsp; ΔS₁₂ = (3/2) ln(2/1) = <strong>+(3/2) ln(2) ≈ +1.040</strong></div>' +
          '<div class="ex-eq">• 2 → 3 (Linear): &nbsp; ΔS₂₃ = (3/2) ln(7/2) + ln(7/3) ≈ 1.879 + 0.847 = <strong>+2.726</strong></div>' +
          '<div class="ex-eq">• 3 → 4 (I.C.): &nbsp; ΔS₃₄ = (3/2) ln((7/3)/7) = (3/2) ln(1/3) = <strong>−(3/2) ln(3) ≈ −1.648</strong></div>' +
          '<div class="ex-eq">• 4 → 1 (I.B.): &nbsp; ΔS₄₁ = (5/2) ln(1/(7/3)) = (5/2) ln(3/7) = <strong>−(5/2) ln(7/3) ≈ −2.118</strong></div>' +
          'Closure check: <span class="math">+1.040 + 2.726 − 1.648 − 2.118 = 0.000</span> ✓.<br>' +
          '<span class="ex-box">(b) ΔS = +1.040, +2.726, −1.648, −2.118 × (P₁V₁/T₁)</span>'
      }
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
      {
        label: 'Step 1 — 3-State Table (P, V, T) & Heat-Sign Identification',
        body:
          'Monatomic gas (<span class="math">f = 3</span>, <span class="math">C_V = (3/2)R</span>, <span class="math">C_p = (5/2)R</span>, <span class="math">nRT₁ = P₁V₁</span>). Build the 3-vertex state table:<br>' +
          '<table class="ex-tbl"><thead><tr><th>State</th><th>P</th><th>V</th><th>T</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td>P₁</td><td>V₁</td><td>T₁</td></tr>' +
          '<tr><td><strong>2</strong></td><td>P₁</td><td>2V₁</td><td>2 T₁</td></tr>' +
          '<tr><td><strong>3</strong></td><td>P₁/2</td><td>2V₁</td><td>T₁ (same isotherm as 1!)</td></tr></tbody></table>' +
          'Check heat direction on all 3 legs:<br>' +
          '<div class="ex-sub">• <strong>1 → 2 (I.B. expansion):</strong> T increases (<span class="math">T₁ → 2T₁</span>) and V expands ⇒ <strong>Q₁₂ > 0 (ONLY heat-absorbing leg!)</strong><br>' +
          '• <strong>2 → 3 (I.C. cooling):</strong> W = 0, T drops (<span class="math">2T₁ → T₁</span>) ⇒ <span class="math">Q₂₃ = −(3/2)P₁V₁ < 0</span> (rejected)<br>' +
          '• <strong>3 → 1 (I.T. compression at T₁):</strong> ΔU = 0, V shrinks (<span class="math">2V₁ → V₁</span>) ⇒ <span class="math">Q₃₁ = W₃₁ < 0</span> (rejected)</div>'
      },
      {
        label: 'Step 2 — Heat Absorbed Q_in & Leg-by-Leg Work (Logarithmic Isotherm!)',
        body:
          '1. Heat absorbed (solely on isobar <span class="math">1 → 2</span>):<br>' +
          '<div class="ex-eq">Q_in = Q₁₂ = n C_p (T₂ − T₁) = (5/2)(2 − 1) P₁V₁ = <strong>(5/2) P₁V₁ = 2.5 P₁V₁</strong></div>' +
          '2. Work done by the gas on each leg:<br>' +
          '<div class="ex-eq">• W₁₂ (I.B.) = P₁ (2V₁ − V₁) = +P₁V₁</div>' +
          '<div class="ex-eq">• W₂₃ (I.C.) = 0</div>' +
          '<div class="ex-eq">• W₃₁ (I.T. at T₁) = ∫ P dV = n R T₁ ln(V₁ / V₃) = P₁V₁ ln(V₁ / 2V₁) = <strong>−P₁V₁ ln(2)</strong></div>' +
          '<div class="ex-note"><strong>Exam Trap (Sample Test Q6 preview):</strong> Watch the logarithm argument! Going from <span class="math">3 → 1</span> is a <strong>compression</strong> (<span class="math">V_final / V_init = 1/2 < 1</span>), so <span class="math">W₃₁ = −P₁V₁ ln(2) < 0</span> MUST be subtracted from <span class="math">W₁₂</span>!</div>'
      },
      {
        label: 'Step 3 — Part (a): Net Work W_net & Thermal Efficiency η',
        body:
          'Sum all branch works:<br>' +
          '<div class="ex-eq">W_net = W₁₂ + W₂₃ + W₃₁ = <strong>(1 − ln 2) P₁V₁ ≈ 0.3069 P₁V₁</strong></div>' +
          'Divide by <span class="math">Q_in = (5/2) P₁V₁</span>:<br>' +
          '<div class="ex-eq">η = W_net / Q_in = (1 − ln 2) / (5/2) = <strong>2(1 − ln 2) / 5 ≈ 0.1227 = 12.27%</strong></div>' +
          '<span class="ex-box">(a) Q_in = 2.5 P₁V₁ &nbsp;·&nbsp; W_net = (1 − ln 2)P₁V₁ &nbsp;·&nbsp; η = 12.27%</span>'
      },
      {
        label: 'Step 4 — Part (b): Entropy Changes ΔS₁₂, ΔS₂₃, and ΔS₃₁',
        body:
          'Compute each branch entropy change (with <span class="math">nR = P₁V₁/T₁</span>):<br>' +
          '<div class="ex-eq">• 1 → 2 (I.B.): &nbsp; ΔS₁₂ = n C_p ln(T₂/T₁) = <strong>+(5/2)(P₁V₁/T₁) ln(2) ≈ +1.733 P₁V₁/T₁</strong></div>' +
          '<div class="ex-eq">• 2 → 3 (I.C.): &nbsp; ΔS₂₃ = n C_V ln(T₃/T₂) = (3/2)(P₁V₁/T₁) ln(1/2) = <strong>−(3/2)(P₁V₁/T₁) ln(2) ≈ −1.040 P₁V₁/T₁</strong></div>' +
          '<div class="ex-eq">• 3 → 1 (I.T. at T₁): &nbsp; ΔS₃₁ = Q₃₁ / T₁ = (P₁V₁/T₁) ln(1/2) = <strong>−(P₁V₁/T₁) ln(2) ≈ −0.693 P₁V₁/T₁</strong></div>' +
          'Closure check: <span class="math">(+5/2 − 3/2 − 1) ln 2 = 0</span> ✓.<br>' +
          '<span class="ex-box">(b) ΔS = +(5/2)ln2, −(3/2)ln2, −ln2 × (P₁V₁/T₁)</span>'
      }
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
