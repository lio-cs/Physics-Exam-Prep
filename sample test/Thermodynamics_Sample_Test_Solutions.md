# Physics for Engineers 2 — Practice Midterm (Thermodynamics): Questions & Verified Solutions

> **Source documents:** `EP2_mockup_thermo.pdf` (question paper) & `EP2_mockup_thermo_key.pdf` (handwritten solution key)
>
> **Notation Note:** The handwritten key uses Hungarian abbreviations such as `I.B.` (isobaric), `I.C.` (isochoric), `I.T.` (isothermal), $Q_{\text{fel}}$ (heat absorbed), $Q_{\text{le}}$ (heat released), and $T_{\text{szoba}}$ (room temperature). Standard international notation is used below, with every discrepancy in the handwritten key explicitly noted.

---

## Quick Reference Summary

| # | Topic | Verified Final Answer(s) | Key Comparison |
|---|-------|--------------------------|----------------|
| 1 | Thermal expansion (Al sphere & Cu hole) & Al density | (a) $d_0 = 9.9946\text{ cm}$ (b) $T = -2.49^\circ\text{C}$ ($\approx -2.5^\circ\text{C}$) (c) $\rho_{100} = 2.6845\text{ g/cm}^3$ | (a),(b) Match; **(c) Key writes `2.6848` (arithmetic slip)** |
| 2 | Calorimetry ($5\text{ kg}$ ice + steam) & 80% fuel oil | $m_{\text{steam}} = 0.8488\text{ kg} \approx 0.85\text{ kg}$; $Q_{\text{total}} = 2743.75\text{ kJ}$, $m_{\text{oil}} = 0.0686\text{ kg} \approx 0.07\text{ kg}$ | **Key writes `0.89 kg` for steam (calculation error on its own correct formula)**; oil matches |
| 3 | Sealed jam jar isochoric cooling | $p_b = 83003\text{ Pa}$ ($273\text{ K}$ offset), $F = 25.5\text{ N}$ | Exact match |
| 4 | Rising $\text{CO}_2$ bubble in lake | (a) $V_2 = 30.02\text{ cm}^3 \approx 30\text{ cm}^3$ (b) $m = 0.0542\text{ g}$ | Exact match |
| 5 | Redraw $p$-$V$ cycle onto $p$-$T$ and $V$-$T$ diagrams | $T_1 = T_4 = T_0$, $T_2 = 4T_0$, $T_3 = 2T_0$ (see plotted diagrams) | Exact match |
| 6 | 3-stage cycle ($f=3$) efficiency & entropy changes | $\eta = \frac{13 - 24\ln(3/2)}{40} \approx 8.17\%$; $\Delta S_{23} = \frac{3}{2}\frac{p_1 V_1}{T_1}\ln\frac{4}{7}$; $\Delta S_{31} = \frac{p_1 V_1}{T_1}\ln\frac{2}{3}$ | Exact formula match; **Key truncates `0.0817` to `8.1%`** |

---

## Question 1 — Thermal Expansion & Density Change

### Problem Statement
An aluminum sphere has a radius of $R_0 = 5\text{ cm}$. At room temperature ($T_0 = 20^\circ\text{C}$), it does not fit through a circular hole in a copper plate. If the plate is heated to $50^\circ\text{C}$ (while the sphere remains at $20^\circ\text{C}$), the sphere just barely passes through the hole.
- $\alpha_{\text{Al}} = 2.4 \times 10^{-5}\text{ K}^{-1}$
- $\alpha_{\text{Cu}} = 1.8 \times 10^{-5}\text{ K}^{-1}$

**(a)** What is the diameter of the hole at room temperature?  
**(b)** If the plate remains at $20^\circ\text{C}$, to what temperature must the sphere be cooled in order to pass through the hole?  
**(c)** What is the density of aluminum at $100^\circ\text{C}$, given that its density at room temperature is $\rho_{20} = 2.7\text{ g/cm}^3$?

### Step-by-Step Solution

#### Part (a): Hole diameter $d_0$ at $20^\circ\text{C}$
1. At room temperature, the aluminum sphere has diameter $D_0 = 2R_0 = 10\text{ cm}$.
2. When a metal plate is heated uniformly, a circular hole inside it expands at the exact same linear rate as a solid copper disk of the same diameter:
   $$d(T) = d_0\bigl(1 + \alpha_{\text{Cu}}\Delta T_{\text{Cu}}\bigr)$$
3. At $T = 50^\circ\text{C}$ ($\Delta T_{\text{Cu}} = 50 - 20 = 30\text{ K}$), the hole diameter just matches the sphere diameter $D_0 = 10\text{ cm}$:
   $$10 = d_0\bigl(1 + 1.8 \times 10^{-5} \times 30\bigr) = d_0(1.00054)$$
   $$d_0 = \frac{10}{1.00054} = 9.994603\text{ cm} \approx \boxed{9.9946\text{ cm}}$$

#### Part (b): Required sphere temperature if plate stays at $20^\circ\text{C}$
1. We need the aluminum sphere's diameter $D(T)$ to shrink to $d_0$:
   $$D_0\bigl(1 + \alpha_{\text{Al}}\Delta T_{\text{Al}}\bigr) = d_0$$
2. Solve for $\Delta T_{\text{Al}}$:
   $$\Delta T_{\text{Al}} = \frac{d_0 / D_0 - 1}{\alpha_{\text{Al}}}$$
   - Using the unrounded exact expression $d_0/D_0 = 1/1.00054$:
     $$\Delta T_{\text{Al}} = \frac{1/1.00054 - 1}{2.4 \times 10^{-5}} = \frac{-0.00053971}{2.4 \times 10^{-5}} = -22.488^\circ\text{C} \implies T = 20 - 22.488 = \boxed{-2.49^\circ\text{C}}$$
   - Using the rounded $d_0 = 9.9946\text{ cm}$ (as in the handwritten key):
     $$\Delta T_{\text{Al}} = \frac{9.9946 - 10}{10 \times 2.4 \times 10^{-5}} = \frac{-0.0054}{2.4 \times 10^{-4}} = -22.5^\circ\text{C} \implies T = 20 - 22.5 = \boxed{-2.5^\circ\text{C}}$$

#### Part (c): Density of aluminum at $100^\circ\text{C}$
1. Mass $m$ is conserved during heating, while volume expands with volumetric expansion coefficient $\beta_{\text{Al}} \approx 3\alpha_{\text{Al}}$ over $\Delta T = 100 - 20 = 80\text{ K}$:
   $$V_{100} = V_{20}\bigl(1 + 3\alpha_{\text{Al}}\Delta T\bigr)$$
2. Compute the new density:
   $$\rho_{100} = \frac{m}{V_{100}} = \frac{\rho_{20}}{1 + 3\alpha_{\text{Al}}\Delta T} = \frac{2.7}{1 + 3(2.4 \times 10^{-5})(80)} = \frac{2.7}{1.00576} = \boxed{2.6845\text{ g/cm}^3}$$

### Logic & Calculation Verification
- **Ratio check on Part (b):** To first order, shrinking Al by the same fractional amount that Cu expanded requires $|\Delta T_{\text{Al}}| \approx \frac{\alpha_{\text{Cu}}}{\alpha_{\text{Al}}}\Delta T_{\text{Cu}} = \frac{1.8}{2.4} \times 30 = 22.5^\circ\text{C}$, because aluminum has a larger thermal expansion coefficient than copper (so a smaller temperature swing is needed). $\checkmark$
- **Exact cubic vs. linearized check on Part (c):** Using exact isotropic expansion $(1 + \alpha_{\text{Al}}\Delta T)^3 = (1.00192)^3 = 1.005771$ gives $\rho_{100} = 2.7 / 1.005771 = 2.68451\text{ g/cm}^3$ — agreeing to 4 decimal places ($2.6845\text{ g/cm}^3$). $\checkmark$
- **Key Comparison Note:** In Part (c), the handwritten key writes the exact correct formula $\frac{2.7}{1 + 3 \cdot 2.4\times 10^{-5} \cdot 80}$, but records **`2.6848 g/cm³`** (an arithmetic/transcription slip in the last digit; the true value is **$2.6845\text{ g/cm}^3$**).

---

## Question 2 — Calorimetry (Ice + Steam) & Fuel Oil Equivalent

### Problem Statement
A mass of $m_{\text{ice}} = 5\text{ kg}$ of ice at $-10^\circ\text{C}$ is to be melted using steam at $100^\circ\text{C}$. At the end of the process, liquid water at $20^\circ\text{C}$ is obtained.
- How much steam is required?
- How many kilograms of fuel oil would have to be burned with an efficiency of $\eta = 80\%$ to achieve the same result?

**Given constants:**
- $L_{\text{burn}} = 40\text{ MJ/kg} = 40{,}000\text{ kJ/kg}$
- $L_{\text{melt}} = 334\text{ kJ/kg}$
- $L_{\text{boil}} = 2.25\text{ MJ/kg} = 2250\text{ kJ/kg}$
- $c_{\text{ice}} = 2.1\text{ kJ/(kg}\cdot{}^\circ\text{C)}$
- $c_{\text{water}} = 4.2\text{ kJ/(kg}\cdot{}^\circ\text{C)}$

### Step-by-Step Solution

#### Part (a): Required mass of steam $m_{\text{steam}}$
1. **Total heat absorbed by the $5\text{ kg}$ of ice** to become $20^\circ\text{C}$ water occurs in three stages:
   - Warm ice from $-10^\circ\text{C}$ to $0^\circ\text{C}$:
     $$Q_1 = m_{\text{ice}} c_{\text{ice}} \Delta T_{\text{ice}} = 5 \times 2.1 \times 10 = 105\text{ kJ}$$
   - Melt ice at $0^\circ\text{C}$:
     $$Q_2 = m_{\text{ice}} L_{\text{melt}} = 5 \times 334 = 1670\text{ kJ}$$
   - Warm melted water from $0^\circ\text{C}$ to $20^\circ\text{C}$:
     $$Q_3 = m_{\text{ice}} c_{\text{water}} \Delta T_{\text{water}} = 5 \times 4.2 \times 20 = 420\text{ kJ}$$
   - Total useful heat required:
     $$Q_{\text{abs}} = Q_1 + Q_2 + Q_3 = 105 + 1670 + 420 = 2195\text{ kJ}$$

2. **Heat released by $m_{\text{steam}}$ of $100^\circ\text{C}$ steam** condensing and cooling to $20^\circ\text{C}$ water occurs in two stages:
   - Condense steam at $100^\circ\text{C}$: $m_{\text{steam}} L_{\text{boil}} = 2250\, m_{\text{steam}}\text{ kJ}$
   - Cool condensed water from $100^\circ\text{C}$ to $20^\circ\text{C}$ ($\Delta T' = 80^\circ\text{C}$): $m_{\text{steam}} c_{\text{water}} (80) = 336\, m_{\text{steam}}\text{ kJ}$
   - Total heat released:
     $$Q_{\text{rel}} = m_{\text{steam}}\bigl(L_{\text{boil}} + c_{\text{water}} \cdot 80\bigr) = m_{\text{steam}}(2250 + 336) = 2586\, m_{\text{steam}}\text{ kJ}$$

3. **Apply energy balance ($Q_{\text{abs}} = Q_{\text{rel}}$):**
   $$m_{\text{steam}} = \frac{Q_{\text{abs}}}{L_{\text{boil}} + c_{\text{water}} \cdot 80} = \frac{2195}{2586} = 0.84880\text{ kg} \approx \boxed{0.85\text{ kg}}$$

#### Part (b): Required mass of fuel oil $m_{\text{oil}}$ at $\eta = 80\%$
1. Only $80\%$ of the combustion heat goes into the ice/water system ($Q_{\text{useful}} = Q_{\text{abs}} = 2195\text{ kJ}$):
   $$\eta = \frac{Q_{\text{useful}}}{Q_{\text{total}}} \implies Q_{\text{total}} = \frac{2195\text{ kJ}}{0.80} = 2743.75\text{ kJ} \approx 2744\text{ kJ}$$
2. Divide by the heating value $L_{\text{burn}} = 40{,}000\text{ kJ/kg}$:
   $$m_{\text{oil}} = \frac{Q_{\text{total}}}{L_{\text{burn}}} = \frac{2743.75\text{ kJ}}{40{,}000\text{ kJ/kg}} = 0.06859\text{ kg} \approx \boxed{0.069\text{ kg}\; (\approx 0.07\text{ kg})}$$

### Logic & Calculation Verification
- **Forward substitution check:**
  - Steam heat released: $0.84880\text{ kg} \times 2586\text{ kJ/kg} = 2195.0\text{ kJ} = Q_{\text{abs}}$. $\checkmark$
  - Oil heat delivered: $0.068594\text{ kg} \times 40{,}000\text{ kJ/kg} \times 0.80 = 2195.0\text{ kJ} = Q_{\text{abs}}$. $\checkmark$
- **Physical sanity check:** Because water's latent heat of vaporization ($2250\text{ kJ/kg}$) is nearly $7\times$ its latent heat of fusion ($334\text{ kJ/kg}$), less than $1\text{ kg}$ of steam easily melts $5\text{ kg}$ of ice. Likewise, fuel oil's calorific value ($40\text{ MJ/kg}$) is $\sim 15\times$ steam's energy release per kg, so $m_{\text{oil}}$ should be roughly $m_{\text{steam}} / (15 \times 0.8) \approx 0.07\text{ kg}$. $\checkmark$
- **Key Comparison Note (Discrepancy Found):** In Part (a), the handwritten key writes the exact same correct expression $5 \cdot \frac{2.1\cdot 10 + 334 + 4.2\cdot 20}{2250 + 4.2\cdot 80}$, yet boxes **`0.89 kg`** instead of the true value **`0.85 kg`** ($0.8488\text{ kg}$). Note that Part (b) in the key uses the correct numerator $2195\text{ kJ}$ to obtain $Q_{\text{total}} = 2744\text{ kJ}$ and $m_{\text{oil}} = 0.07\text{ kg}$, confirming that `0.89 kg` was purely an isolated arithmetic/writing slip in Part (a).

---

## Question 3 — Force on a Sealed Jam Jar Lid

### Problem Statement
Jam was poured into a jar at $T_0 = 80^\circ\text{C}$, and the lid was immediately sealed. A volume of $V = 20\text{ cm}^3$ of air remained between the jam and the lid. What net force presses the lid against the jar when thermal equilibrium is reached at $T_b = 20^\circ\text{C}$?
- Lid area: $A = 15\text{ cm}^2 = 15 \times 10^{-4}\text{ m}^2$
- Atmospheric pressure: $p_0 = 10^5\text{ Pa}$

### Step-by-Step Solution

1. **Identify the thermodynamic process:**
   Once sealed, the trapped air has fixed amount of substance ($n = \text{const}$) and rigid volume ($V = 20\text{ cm}^3 = \text{const}$). Thus it undergoes **isochoric cooling** (Gay-Lussac's law), starting at atmospheric pressure $p_0 = 10^5\text{ Pa}$ when the lid is placed on. *(The specific value $V = 20\text{ cm}^3$ does not affect the final pressure.)*

2. **Convert temperatures to Kelvin:**
   - Using $273\text{ K}$ offset (as in the key): $T_0 = 80 + 273 = 353\text{ K}$, $T_b = 20 + 273 = 293\text{ K}$.
   - Using exact $273.15\text{ K}$ offset: $T_0 = 353.15\text{ K}$, $T_b = 293.15\text{ K}$.

3. **Find the internal air pressure $p_b$ at $20^\circ\text{C}$:**
   $$\frac{p_0}{T_0} = \frac{p_b}{T_b} \implies p_b = p_0 \frac{T_b}{T_0}$$
   - With $273\text{ K}$: $p_b = 10^5 \times \frac{293}{353} = 83{,}002.8\text{ Pa} \approx 83{,}003\text{ Pa}$.
   - With $273.15\text{ K}$: $p_b = 10^5 \times \frac{293.15}{353.15} = 83{,}010.1\text{ Pa}$.

4. **Compute the net inward force pressing the lid onto the jar:**
   Outside air pushes inward with $F_0 = p_0 A$; trapped inside air pushes outward with $F_b = p_b A$:
   $$F = F_0 - F_b = (p_0 - p_b)A$$
   - With $273\text{ K}$:
     $$F = (100{,}000 - 83{,}002.8) \times 15 \times 10^{-4} = 16{,}997.2 \times 1.5 \times 10^{-3} = 25.496\text{ N} \approx \boxed{25.5\text{ N}}$$
   - With $273.15\text{ K}$:
     $$F = (100{,}000 - 83{,}010.1) \times 1.5 \times 10^{-3} = 25.485\text{ N} \approx \boxed{25.5\text{ N}}$$

### Logic & Calculation Verification
- **Closed-form check:** $F = p_0 A \left(1 - \frac{T_b}{T_0}\right) = p_0 A \frac{\Delta T}{T_0} = (10^5)(1.5\times 10^{-3})\frac{60}{353} = \frac{9000}{353} = 25.496\text{ N}$. $\checkmark$
- **Units & limiting case:** $\text{Pa}\cdot\text{m}^2 = (\text{N/m}^2)\cdot\text{m}^2 = \text{N}$. If $T_b = T_0$, then $\Delta T = 0 \implies F = 0$ (no suction). $\checkmark$
- **Key comparison:** Exact match with the handwritten key ($p_b = 83003\text{ Pa}$, $\Sigma F = 25.5\text{ N}$).

---

## Question 4 — Rising $\text{CO}_2$ Bubble in a Lake

### Problem Statement
A gas bubble of volume $V_1 = 10\text{ cm}^3$ starts rising from the bottom of a lake.
- At the bottom: $T_1 = 10^\circ\text{C}$, $p_1 = 290\text{ kPa}$.
- At the surface: $T_2 = 20^\circ\text{C}$, $p_2 = 100\text{ kPa}$.

**(a)** What is the volume of the bubble when it reaches the surface?  
**(b)** If the bubble contains only carbon dioxide ($\text{CO}_2$), what is its mass?

### Step-by-Step Solution

#### Part (a): Bubble volume $V_2$ at the surface
1. Assuming no gas dissolves or escapes ($n = \text{const}$), apply the combined gas law:
   $$\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$$
2. Convert temperatures to Kelvin:
   - $T_1 = 10 + 273 = 283\text{ K}$ (exact: $283.15\text{ K}$)
   - $T_2 = 20 + 273 = 293\text{ K}$ (exact: $293.15\text{ K}$)
3. Solve for $V_2$:
   $$V_2 = V_1 \cdot \frac{p_1}{p_2} \cdot \frac{T_2}{T_1} = 10\text{ cm}^3 \times \frac{290\text{ kPa}}{100\text{ kPa}} \times \frac{293}{283} = 29 \times \frac{293}{283} = 30.025\text{ cm}^3 \approx \boxed{30\text{ cm}^3}$$
   *(Using $273.15\text{ K}$ gives $30.024\text{ cm}^3 \approx 30\text{ cm}^3$.)*

#### Part (b): Mass of $\text{CO}_2$ in the bubble
1. Molar mass of carbon dioxide ($\text{CO}_2$):
   $$M_{\text{CO}_2} = 12 + 2 \times 16 = 44\text{ g/mol}$$
2. Universal gas constant: $R = 8.314\text{ J/(mol}\cdot\text{K)}$.
3. From the ideal gas law $pV = nRT = \frac{m}{M}RT$:
   $$m = \frac{M p_1 V_1}{R T_1}$$
   Convert units to SI ($p_1 = 290 \times 10^3\text{ Pa}$, $V_1 = 10\text{ cm}^3 = 10 \times 10^{-6}\text{ m}^3$):
   $$m = \frac{44\text{ g/mol} \times 290 \times 10^3\text{ Pa} \times 10 \times 10^{-6}\text{ m}^3}{8.314\text{ J/(mol}\cdot\text{K)} \times 283\text{ K}} = \frac{127.6}{2352.86} = \boxed{0.0542\text{ g}}$$

### Logic & Calculation Verification
- **Conservation of mass cross-check (computing from surface state):**
  - With unrounded $V_2 = 30.0247\text{ cm}^3$: $m = \frac{44 \times 10^5 \times 30.0247 \times 10^{-6}}{8.314 \times 293} = 0.05423\text{ g}$.
  - With rounded $V_2 = 30\text{ cm}^3$ (as in key): $m = \frac{44 \times 10^5 \times 30 \times 10^{-6}}{8.314 \times 293} = 0.05419\text{ g} \approx 0.0542\text{ g}$.
  Both bottom and surface states yield identical mass! $\checkmark$
- **Physical sanity check:** At $20^\circ\text{C}$ and $100\text{ kPa}$, the molar volume is $\sim 24.4\text{ L/mol}$, so $30\text{ cm}^3 = 0.030\text{ L}$ is $0.030/24.4 \approx 1.23 \times 10^{-3}\text{ mol}$, giving mass $1.23 \times 10^{-3} \times 44 \approx 0.054\text{ g}$. $\checkmark$
- **Key comparison:** Matches the handwritten key ($V_0 = 30\text{ cm}^3$, $m = 0.0542\text{ g}$).

---

## Question 5 — Redrawing a $p$-$V$ Cycle onto $p$-$T$ and $V$-$T$ Diagrams

### Problem Statement
Redraw the thermodynamic cycle shown on the $p$-$V$ figure onto:
- a **$p$-$T$ diagram**, and
- a **$V$-$T$ diagram**.

### Step-by-Step Solution

1. **Label the four states clockwise and find every $(p, V, T)$ coordinate:**
   From the given $p$-$V$ diagram, states 1 and 4 lie on the labeled isotherm $T_0$. Using the ideal gas law $\frac{pV}{T} = \text{const}$:

   | State | Pressure $p$ | Volume $V$ | Temperature $T$ | Verification ($pV/T$) |
   |-------|--------------|------------|-----------------|-----------------------|
   | **1** | $2p_0$ | $V_0$ | $T_1 = T_0$ | $\frac{2p_0 V_0}{T_0}$ |
   | **2** | $2p_0$ | $4V_0$ | $T_2 = T_1 \frac{V_2}{V_1} = 4T_0$ | $\frac{8p_0 V_0}{4T_0} = \frac{2p_0 V_0}{T_0}$ |
   | **3** | $p_0$ | $4V_0$ | $T_3 = T_2 \frac{p_3}{p_2} = 2T_0$ | $\frac{4p_0 V_0}{2T_0} = \frac{2p_0 V_0}{T_0}$ |
   | **4** | $p_0$ | $2V_0$ | $T_4 = T_3 \frac{V_4}{V_3} = T_0$ | $\frac{2p_0 V_0}{T_0}$ |

2. **Characterize how each branch maps onto $p$-$T$ and $V$-$T$:**

   | Process | Type | On $p$-$T$ Diagram | On $V$-$T$ Diagram |
   |---------|------|--------------------|--------------------|
   | **$1 \to 2$** | **Isobaric** ($p = 2p_0$) | Horizontal line right from $(T_0, 2p_0)$ to $(4T_0, 2p_0)$ | Straight line **aimed at origin** from $(T_0, V_0)$ to $(4T_0, 4V_0)$ (slope $V_0/T_0$) |
   | **$2 \to 3$** | **Isochoric** ($V = 4V_0$) | Straight line **aimed at origin** from $(4T_0, 2p_0)$ to $(2T_0, p_0)$ (slope $p_0/(2T_0)$) | Horizontal line left from $(4T_0, 4V_0)$ to $(2T_0, 4V_0)$ |
   | **$3 \to 4$** | **Isobaric** ($p = p_0$) | Horizontal line left from $(2T_0, p_0)$ to $(T_0, p_0)$ | Straight line **aimed at origin** from $(2T_0, 4V_0)$ to $(T_0, 2V_0)$ (slope $2V_0/T_0$, steeper than $1\!\to\!2$) |
   | **$4 \to 1$** | **Isothermal** ($T = T_0$) | Vertical line up at $T_0$ from $p_0$ to $2p_0$ | Vertical line down at $T_0$ from $2V_0$ to $V_0$ |

3. **Plotted Diagrams:**

![Thermodynamics Q5 p-V, p-T, and V-T Diagrams](assets/thermo_q5.svg)

### Logic & Calculation Verification
- **Isotherm closure check:** Starting from $T_1 = T_0$ and stepping sequentially around the cycle via Charles's and Gay-Lussac's laws gives $T_1 = T_0 \to T_2 = 4T_0 \to T_3 = 2T_0 \to T_4 = T_0$, which returns exactly to $T_4 = T_1 = T_0$ on the isotherm! $\checkmark$
- **Slope ordering on $V$-$T$:** Since $V = \frac{nR}{p}T$, lower pressure corresponds to a **steeper** isobar line on a $V$-$T$ diagram. Indeed, branch $3 \to 4$ ($p = p_0$) has slope $2V_0/T_0$, which is twice as steep as branch $1 \to 2$ ($p = 2p_0$, slope $V_0/T_0$). $\checkmark$
- **Key comparison:** Matches the handwritten key in all state temperatures ($T_1 = T_4 = T_0$, $T_2 = 4T_0$, $T_3 = 2T_0$) and diagram geometries.

---

## Question 6 — Thermal Efficiency & Entropy Changes of a 3-Stage Cycle

### Problem Statement
For the thermodynamic cycle shown in the figure, determine the **thermal efficiency** $\eta$ of the cycle, and calculate the **entropy changes** during processes $2 \to 3$ and $3 \to 1$.

**Assumptions:**
- $n = \text{const}$ (closed ideal gas system)
- $f = 3$ degrees of freedom (monatomic ideal gas: $C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $\gamma = \frac{5}{3}$)
- $p_1, V_1, T_1$ are known.
- On the $p$-$V$ diagram:
  - State 1 is at $(V_1, p_1, T_1)$.
  - Process $1 \to 2$ is a straight line whose dashed extension intercepts the $p$-axis at $(0, \frac{2}{3}p_1)$, ending at $V_2 = \frac{3}{2}V_1$.
  - Process $2 \to 3$ is isochoric at $V = \frac{3}{2}V_1$ down to $p_3 = \frac{2}{3}p_1$.
  - Process $3 \to 1$ is isothermal along $T_1$.

![Thermodynamics Q6 3-Stage Cycle](assets/thermo_q6.svg)

### Step-by-Step Solution

#### 1. Determine all state parameters $(p, V, T)$
- **State 1:** $(p_1,\; V_1,\; T_1)$ with $nR T_1 = p_1 V_1$.
- **State 3:** Lies on isotherm $T_1$ at $V_3 = \frac{3}{2}V_1$:
  $$p_3 = \frac{p_1 V_1}{V_3} = \frac{2}{3}p_1, \qquad T_3 = T_1$$
- **State 2:** Process $1 \to 2$ is a straight line through $(0, \frac{2}{3}p_1)$ and $(V_1, p_1)$, so its equation is:
  $$p(V) = \frac{2}{3}p_1 + \frac{p_1 - \frac{2}{3}p_1}{V_1} V = \frac{2}{3}p_1 + \frac{p_1}{3V_1}V$$
  Evaluate at $V_2 = \frac{3}{2}V_1$:
  $$p_2 = \frac{2}{3}p_1 + \frac{p_1}{3V_1}\left(\frac{3}{2}V_1\right) = \left(\frac{2}{3} + \frac{1}{2}\right)p_1 = \frac{7}{6}p_1$$
  Find $T_2$ from the ideal gas law (or isochoric relation $2 \to 3$):
  $$T_2 = T_1 \frac{p_2 V_2}{p_1 V_1} = T_1 \left(\frac{7}{6}\right)\left(\frac{3}{2}\right) = \frac{7}{4}T_1$$

#### 2. Compute work $W$, internal energy change $\Delta U$, and heat $Q$ for each branch
Using $nR = \frac{p_1 V_1}{T_1}$ and $n C_V = \frac{f}{2}nR = \frac{3}{2}\frac{p_1 V_1}{T_1}$:

- **Process $1 \to 2$ (linear expansion & heating):**
  - Internal energy change:
    $$\Delta U_{12} = n C_V (T_2 - T_1) = \frac{3}{2}p_1 V_1 \left(\frac{7}{4} - 1\right) = \frac{9}{8}p_1 V_1 = \frac{27}{24}p_1 V_1$$
  - Work done by gas (area of trapezoid under $1 \to 2$):
    $$W_{12} = \frac{p_1 + p_2}{2}(V_2 - V_1) = \frac{p_1 + \frac{7}{6}p_1}{2}\left(\frac{3}{2}V_1 - V_1\right) = \frac{13}{12}p_1 \cdot \frac{1}{2}V_1 = \frac{13}{24}p_1 V_1$$
  - Heat absorbed (since $dV > 0$ and $dp > 0$ everywhere along $1 \to 2$, $\delta Q = dU + p\,dV > 0$ along the **entire** branch — there is no heat-sign reversal):
    $$Q_{12} = \Delta U_{12} + W_{12} = \frac{27}{24}p_1 V_1 + \frac{13}{24}p_1 V_1 = \frac{40}{24}p_1 V_1 = \frac{5}{3}p_1 V_1 > 0$$

- **Process $2 \to 3$ (isochoric cooling):**
  - $W_{23} = 0$
  - $Q_{23} = \Delta U_{23} = \frac{3}{2}p_1 V_1\left(1 - \frac{7}{4}\right) = -\frac{9}{8}p_1 V_1 < 0$ (heat rejected)

- **Process $3 \to 1$ (isothermal compression at $T_1$):**
  - $\Delta U_{31} = 0$
  - $Q_{31} = W_{31} = \int_{V_3}^{V_1} \frac{p_1 V_1}{V}\,dV = p_1 V_1 \ln\!\left(\frac{V_1}{\frac{3}{2}V_1}\right) = -p_1 V_1 \ln\!\left(\frac{3}{2}\right) < 0$ (heat rejected)

#### 3. Thermal efficiency $\eta$
- Only $1 \to 2$ takes in heat: $Q_{\text{in}} = Q_{12} = \frac{40}{24}p_1 V_1$.
- Net work per cycle:
  $$W_{\text{net}} = W_{12} + W_{23} + W_{31} = \left[\frac{13}{24} - \ln\!\left(\frac{3}{2}\right)\right] p_1 V_1$$
- Thermal efficiency:
  $$\eta = \frac{W_{\text{net}}}{Q_{\text{in}}} = \frac{\frac{13}{24} - \ln\!\left(\frac{3}{2}\right)}{\frac{40}{24}} = \boxed{\frac{13 - 24\ln\!\left(\frac{3}{2}\right)}{40} \approx 0.08172 = 8.17\%}$$

#### 4. Entropy changes $\Delta S_{23}$ and $\Delta S_{31}$
- **Process $2 \to 3$ (isochoric, $\delta Q = n C_V\,dT$):**
  $$\Delta S_{23} = \int_{T_2}^{T_3} \frac{n C_V\,dT}{T} = \frac{3}{2}nR \ln\!\left(\frac{T_3}{T_2}\right) = \frac{3}{2}\frac{p_1 V_1}{T_1}\ln\!\left(\frac{T_1}{\frac{7}{4}T_1}\right) = \boxed{\frac{3}{2}\frac{p_1 V_1}{T_1}\ln\!\left(\frac{4}{7}\right) < 0}$$
  *(Numerically: $\Delta S_{23} \approx -0.8394\,\frac{p_1 V_1}{T_1}$.)*

- **Process $3 \to 1$ (isothermal at $T_1$, reversible):**
  $$\Delta S_{31} = \frac{Q_{31}}{T_1} = \frac{p_1 V_1 \ln(V_1/V_3)}{T_1} = \boxed{\frac{p_1 V_1}{T_1}\ln\!\left(\frac{2}{3}\right) < 0}$$
  *(Numerically: $\Delta S_{31} \approx -0.4055\,\frac{p_1 V_1}{T_1}$.)*

### Logic & Calculation Verification
1. **First Law closure ($\Delta U_{\text{cycle}} = 0 \implies Q_{\text{net}} = W_{\text{net}}$):**
   $$Q_{\text{net}} = Q_{12} + Q_{23} + Q_{31} = \left(\frac{40}{24} - \frac{27}{24} - \ln\frac{3}{2}\right)p_1 V_1 = \left(\frac{13}{24} - \ln\frac{3}{2}\right)p_1 V_1 = W_{\text{net}} \quad \checkmark$$
2. **Second Law / Carnot upper bound:**
   The highest and lowest temperatures in the cycle are $T_{\max} = T_2 = \frac{7}{4}T_1$ and $T_{\min} = T_1$, so the maximum possible efficiency is:
   $$\eta_{\text{Carnot}} = 1 - \frac{T_{\min}}{T_{\max}} = 1 - \frac{4}{7} = \frac{3}{7} \approx 42.9\%$$
   Our efficiency $\eta = 8.17\%$ satisfies $0 < \eta < \eta_{\text{Carnot}}$. $\checkmark$
3. **Entropy state-function closure ($\oint dS = 0$):**
   For an ideal gas, $\Delta S_{12} = nC_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} = \frac{p_1 V_1}{T_1}\left(\frac{3}{2}\ln\frac{7}{4} + \ln\frac{3}{2}\right) \approx +1.2449\,\frac{p_1 V_1}{T_1}$.
   Summing around the cycle:
   $$\Delta S_{12} + \Delta S_{23} + \Delta S_{31} = \frac{p_1 V_1}{T_1}\left[\frac{3}{2}\ln\!\left(\frac{7}{4}\cdot\frac{4}{7}\right) + \ln\!\left(\frac{3}{2}\cdot\frac{2}{3}\right)\right] = 0 \quad \checkmark$$
4. **Key Comparison Note:** All symbolic formulas for $\eta$, $\Delta S_{23}$, and $\Delta S_{31}$ match the handwritten key identically. Numerically, $\frac{13 - 24\ln(3/2)}{40} = 0.081721\ldots$ rounds to **$8.17\%$** (or $8.2\%$), whereas the handwritten key truncates to `0.081 -> 8.1%`.
