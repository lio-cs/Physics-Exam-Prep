# Physics for Engineers 2 — Sample Midterm (Mechanics): Questions & Verified Solutions

> **Source documents:** `EP2_mockup_mech.pdf` (question paper) & `EP2_mockup_mech_key.pdf` (handwritten solution key)
>
> **Notation Note:** The handwritten key uses Hungarian physics symbols: $K$ for rope tension ($T$), $S$ for friction force ($f_s$), and $a_{\text{TKP}}$ for center-of-mass acceleration ($a_{\text{COM}}$). Standard international notation is used below, with key equivalents noted for easy cross-referencing.

---

## Quick Reference Summary

| # | Topic | Verified Final Answer(s) | Key Status |
|---|-------|--------------------------|------------|
| 1 | Static friction on incline + table | $\mu_{\min} = \sin\alpha$ | Exact match |
| 2 | Three connected blocks (frictionless) | $a = \frac{1}{3}g$, $T_1 = \frac{1}{3}mg$, $T_2 = \frac{4}{3}mg$ | Exact match |
| 3 | Free fall vs. horizontal launch ($h=10\text{ m}, v_0=10\text{ m/s}$) | $\Delta t = 0\text{ s}$; $\Delta x = 14.14\text{ m}$; $v_1 = 14.14\text{ m/s}$; $v_2 = 17.32\text{ m/s}$ at $35.26^\circ$ from vertical ($g=10\text{ m/s}^2$) | Matches key ($g=10\text{ m/s}^2$); $g=9.81\text{ m/s}^2$ also shown |
| 4 | Projectile launch angle ($R = 4H_{\max}$) | $\alpha = 45^\circ$ | Exact match |
| 5 | Hanging mass ($M=3m$) + rolling disk ($m, R$) | $a = \frac{8}{9}g$, $a_{\text{COM}} = \frac{4}{9}g$, $\alpha = \frac{4g}{9R}$, $T = \frac{1}{3}mg$, $f_s = \frac{1}{9}mg$ | Exact match |
| 6 | Simple pendulum acceleration equality | $\varphi = \arccos\!\left(\frac{3}{5}\right) \approx 53.13^\circ$ | Exact match ($53.1^\circ$) |

---

## Question 1 — Minimum Coefficient of Static Friction

### Problem Statement
What is the minimum value of the coefficient of friction $\mu$ required to prevent the bodies from slipping in the arrangement shown in the figure?

- Two equal masses $m$ are connected by a light, inextensible string over a massless, frictionless pulley.
- One mass rests on a **frictionless** incline ($\mu' = 0$) at angle $\alpha$.
- The other mass rests on a **horizontal** surface with static friction coefficient $\mu$.

![Mechanics Q1 System and Free-Body Diagram](assets/mech_q1.svg)

### Step-by-Step Solution

1. **Identify forces on each block** (taking the impending motion direction — down the incline and to the left on the horizontal plane — as positive):
   - **Block on the horizontal surface (1):**
     - Vertical equilibrium:
       $$N - mg = 0 \implies N = mg$$
     - Horizontal equation of motion (with tension $T$ pulling left and static friction $f_s$ opposing motion to the right):
       $$T - f_s = m a$$
   - **Block on the frictionless incline (2):**
     - Normal to the incline:
       $$N' - mg\cos\alpha = 0 \implies N' = mg\cos\alpha$$
     - Along the incline (with gravity component $mg\sin\alpha$ pulling down the slope and tension $T$ pulling up the slope):
       $$mg\sin\alpha - T = m a$$

2. **Apply the no-slipping condition ($a = 0$):**
   At the verge of slipping, the static friction reaches its maximum value $f_{s,\max} = \mu N = \mu mg$, while $a = 0$:
   - From Block (2):
     $$T = mg\sin\alpha$$
   - From Block (1):
     $$T = f_{s,\max} = \mu mg$$

3. **Solve for $\mu_{\min}$:**
   Equating the two expressions for $T$ (equivalently, adding the two equations of motion with $a = 0$):
   $$mg\sin\alpha - \mu mg = 0 \implies \boxed{\mu_{\min} = \sin\alpha}$$

### Logic & Calculation Verification
- **Dimensional check:** $\mu$ is dimensionless, and $\sin\alpha$ is dimensionless. $\checkmark$
- **Limiting cases:**
  - If $\alpha \to 0^\circ$ (flat surface), the incline block does not pull, so $\mu_{\min} = \sin 0^\circ = 0$. $\checkmark$
  - If $\alpha \to 90^\circ$ (vertical hang), the full weight $mg$ pulls on the horizontal block of weight $mg$, requiring $f_s = mg \implies \mu_{\min} = \sin 90^\circ = 1$. $\checkmark$
- **Key comparison:** Matches the handwritten key ($\sin\alpha = \mu$, where key uses $K$ for $T$ and $S$ for $f_s$).

---

## Question 2 — Three Connected Blocks

### Problem Statement
Indicate all forces acting in the arrangement shown in the figure. Determine the accelerations of the bodies and the tension forces in the rope(s). The initial parameters are given in the figure ($m$ and $3m$ on the horizontal table, $2m$ hanging over a pulley). **Neglect friction.**

> **Figure Note:** The original question PDF contains a small $\mu$ label beneath the horizontal table, while the text explicitly instructs *"Neglect friction."* Following the problem statement and the solution key, we set $\mu = 0$.

![Mechanics Q2 Three Connected Blocks](assets/mech_q2.svg)

### Step-by-Step Solution

1. **List all forces acting on each body:**
   - **Body (1), mass $m$ (left, on table):**
     - Weight $mg$ downward, Normal force $N_1$ upward, Rope 1 tension $T_1$ to the right.
   - **Body (2), mass $3m$ (middle, on table):**
     - Weight $3mg$ downward, Normal force $N_2$ upward, Rope 1 tension $T_1$ to the left, Rope 2 tension $T_2$ to the right.
   - **Body (3), mass $2m$ (hanging):**
     - Weight $2mg$ downward, Rope 2 tension $T_2$ upward.

2. **Write Newton's Second Law for each body:**
   Since the ropes are inextensible and pulleys/ropes are ideal, all three blocks share the same magnitude of acceleration $a$ (right for blocks 1 & 2, downward for block 3):
   - **Body (1):**
     $$\text{Vertical: } N_1 = mg \qquad \text{Horizontal: } T_1 = ma \tag{1}$$
   - **Body (2):**
     $$\text{Vertical: } N_2 = 3mg \qquad \text{Horizontal: } T_2 - T_1 = 3ma \tag{2}$$
   - **Body (3):**
     $$\text{Vertical: } 2mg - T_2 = 2ma \tag{3}$$

3. **Find the common acceleration $a$:**
   Add equations (1), (2), and (3) so internal tensions $T_1$ and $T_2$ cancel:
   $$T_1 + (T_2 - T_1) + (2mg - T_2) = (m + 3m + 2m)a$$
   $$2mg = 6ma \implies \boxed{a = \frac{1}{3}g}$$

4. **Find the rope tensions $T_1$ and $T_2$:**
   - Substitute $a = \frac{1}{3}g$ into (1):
     $$\boxed{T_1 = m\left(\frac{1}{3}g\right) = \frac{1}{3}mg}$$
   - Substitute $a = \frac{1}{3}g$ into (3):
     $$\boxed{T_2 = 2mg - 2m\left(\frac{1}{3}g\right) = \frac{4}{3}mg}$$

### Logic & Calculation Verification
- **Cross-check via Equation (2):**
  $$T_2 - T_1 = \frac{4}{3}mg - \frac{1}{3}mg = mg = 3m\left(\frac{1}{3}g\right) = 3ma \quad \checkmark$$
- **Physical ordering check:** $0 < T_1 < T_2 < 2mg$, i.e. $\frac{1}{3}mg < \frac{4}{3}mg < 2mg$. This is physically required because $T_2$ must pull both blocks ($m + 3m = 4m$) while $T_1$ pulls only $m$ (so $T_2 / T_1 = 4m / m = 4$), and $T_2$ must be less than $2mg$ so block (3) accelerates downward. $\checkmark$
- **Key comparison:** Matches the handwritten key ($a = \frac{1}{3}g$, $K_1 = \frac{1}{3}mg$, $K_2 = \frac{4}{3}mg$).

---

## Question 3 — Free Fall vs. Horizontal Projectile

### Problem Statement
From a tower $h = 10\text{ m}$ high, two objects are released simultaneously:
- **Object (1)** is simply dropped from rest ($v_{01} = 0$).
- **Object (2)** is projected horizontally with an initial speed of $v_0 = 10\text{ m/s}$.

Determine:
1. The time difference $\Delta t$ between their impacts,
2. The horizontal distance $\Delta x$ between the impact points, and
3. Their impact velocities (magnitude and direction).

### Step-by-Step Solution

1. **Vertical motion and time of flight:**
   Take the launch point at the top of the tower as $x = 0, y = 0$, with $+y$ pointing downward. Neither object has an initial vertical velocity ($v_{0y,1} = v_{0y,2} = 0$). Because horizontal and vertical motions are independent:
   $$y_1(t) = y_2(t) = \frac{1}{2}g t^2$$
   Both reach the ground ($y = h$) at the exact same instant:
   $$t_1 = t_2 = \sqrt{\frac{2h}{g}} \implies \boxed{\Delta t = t_2 - t_1 = 0\text{ s}}$$
   Evaluating numerically:
   - Using $g = 10\text{ m/s}^2$ (as in the solution key):
     $$t = \sqrt{\frac{2 \times 10}{10}} = \sqrt{2} \approx 1.414\text{ s}$$
   - Using $g = 9.81\text{ m/s}^2$:
     $$t = \sqrt{\frac{2 \times 10}{9.81}} \approx 1.428\text{ s}$$

2. **Distance between impact points ($\Delta x$):**
   - Object (1) falls straight down: $x_1 = 0\text{ m}$.
   - Object (2) moves horizontally at constant velocity $v_x = v_0$:
     $$\Delta x = x_2 - x_1 = v_0 t = v_0 \sqrt{\frac{2h}{g}}$$
   - With $g = 10\text{ m/s}^2$:
     $$\boxed{\Delta x = 10 \times \sqrt{2} \approx 14.14\text{ m}} \quad (\text{or } 14.28\text{ m} \text{ with } g = 9.81\text{ m/s}^2)$$

3. **Impact velocities:**
   - **Object (1) (dropped):** Purely downward,
     $$v_1 = v_{y1} = g t = \sqrt{2gh}$$
     - With $g = 10\text{ m/s}^2$: $\boxed{v_1 = \sqrt{200} \approx 14.14\text{ m/s}\text{ (vertically downward)}}$
     - With $g = 9.81\text{ m/s}^2$: $v_1 \approx 14.01\text{ m/s}$ (vertically downward).

   - **Object (2) (horizontally projected):** Has components $v_{2x} = v_0 = 10\text{ m/s}$ and $v_{2y} = \sqrt{2gh}$:
     $$v_2 = \sqrt{v_{2x}^2 + v_{2y}^2} = \sqrt{v_0^2 + 2gh}$$
     - With $g = 10\text{ m/s}^2$:
       $$\boxed{v_2 = \sqrt{10^2 + 200} = \sqrt{300} \approx 17.32\text{ m/s}}$$
       Angle $\alpha$ measured **from the vertical**:
       $$\alpha = \arctan\!\left(\frac{v_{2x}}{v_{2y}}\right) = \arctan\!\left(\frac{10}{\sqrt{200}}\right) = \arctan\!\left(\frac{1}{\sqrt{2}}\right) \approx \boxed{35.26^\circ\text{ from the vertical}}$$
       *(Equivalently, $90^\circ - 35.26^\circ = 54.74^\circ$ below the horizontal.)*
     - With $g = 9.81\text{ m/s}^2$: $v_2 \approx 17.21\text{ m/s}$ at $35.52^\circ$ from the vertical ($54.48^\circ$ below horizontal).

### Logic & Calculation Verification
- **Independent energy check:** Conservation of mechanical energy for Object (2) gives $\frac{1}{2}mv_2^2 = \frac{1}{2}mv_0^2 + mgh \implies v_2 = \sqrt{v_0^2 + 2gh} = \sqrt{100 + 200} = 17.32\text{ m/s}$, confirming the kinematic result without needing time $t$. $\checkmark$
- **Key comparison note:** The handwritten key uses $g = 10\text{ m/s}^2$ and intermediate rounding ($t \approx 1.41\text{ s}$, $\Delta x = 14.1\text{ m}$, $v_1 = 14.1\text{ m/s}$, $v_2 = 17.3\text{ m/s}$, $\alpha = 35.2^\circ$). Using unrounded values yields $\alpha = 35.26^\circ$ (rounding to $35.3^\circ$); using rounded $14.1$ yields $\arctan(10/14.1) = 35.34^\circ$.

---

## Question 4 — Launch Angle for $R = 4H_{\max}$

### Problem Statement
At what angle $\alpha$ must an object be launched with a given initial speed $v_0$ (on level ground, neglecting air resistance) so that its horizontal range is four times the maximum height it reaches?

### Step-by-Step Solution

1. **Write the kinematic equations for projectile motion:**
   $$x(t) = (v_0\cos\alpha)\,t, \qquad y(t) = (v_0\sin\alpha)\,t - \frac{1}{2}g t^2$$
   $$v_x(t) = v_0\cos\alpha, \qquad v_y(t) = v_0\sin\alpha - gt$$

2. **Find the time to peak and maximum height $H_{\max}$:**
   At the highest point, $v_y(t_{\text{peak}}) = 0$:
   $$t_{\text{peak}} = \frac{v_0\sin\alpha}{g}$$
   Substitute into $y(t)$:
   $$H_{\max} = y(t_{\text{peak}}) = v_0\sin\alpha\left(\frac{v_0\sin\alpha}{g}\right) - \frac{1}{2}g\left(\frac{v_0\sin\alpha}{g}\right)^2 = \frac{v_0^2\sin^2\alpha}{2g}$$

3. **Find the total flight time and horizontal range $R$:**
   By symmetry on level ground, $t_{\text{total}} = 2 t_{\text{peak}} = \frac{2v_0\sin\alpha}{g}$, so:
   $$R = x(t_{\text{total}}) = (v_0\cos\alpha)\left(\frac{2v_0\sin\alpha}{g}\right) = \frac{2v_0^2\sin\alpha\cos\alpha}{g}$$

4. **Apply the condition $R = 4 H_{\max}$:**
   $$\frac{2v_0^2\sin\alpha\cos\alpha}{g} = 4 \cdot \frac{v_0^2\sin^2\alpha}{2g} = \frac{2v_0^2\sin^2\alpha}{g}$$
   For a non-trivial launch ($v_0 > 0$, $\sin\alpha \neq 0$, i.e. $0^\circ < \alpha < 90^\circ$), cancel $\frac{2v_0^2\sin\alpha}{g}$ from both sides:
   $$\cos\alpha = \sin\alpha \implies \tan\alpha = 1 \implies \boxed{\alpha = 45^\circ}$$

### Logic & Calculation Verification
- **General projectile identity:** Dividing $4H_{\max}$ by $R$ always gives:
  $$\frac{4H_{\max}}{R} = \frac{4 \cdot \frac{v_0^2\sin^2\alpha}{2g}}{\frac{2v_0^2\sin\alpha\cos\alpha}{g}} = \tan\alpha$$
  Thus $R = 4H_{\max} \iff \tan\alpha = 1 \iff \alpha = 45^\circ$ (independent of $v_0$ and $g$!). $\checkmark$
- **Direct test at $\alpha = 45^\circ$:** $H_{\max} = \frac{v_0^2(1/2)}{2g} = \frac{v_0^2}{4g}$ and $R = \frac{v_0^2\sin 90^\circ}{g} = \frac{v_0^2}{g} = 4 H_{\max}$. $\checkmark$
- **Key comparison:** Matches the handwritten key ($\alpha = 45^\circ$).

---

## Question 5 — Hanging Mass Coupled to a Rolling Disk

### Problem Statement
In the system shown in the figure, determine the accelerations, the tension force in the rope, and the magnitude of the friction force, assuming that the disk rolls without slipping.
- Given: $M = 3m$, and $I_{\text{disk}} = \frac{1}{2}mR^2$.
- The rope runs from the hanging mass $M$ over an ideal fixed pulley horizontally to the **top** of the uniform disk of mass $m$ and radius $R$.

![Mechanics Q5 Hanging Mass and Rolling Disk](assets/mech_q5.svg)

### Step-by-Step Solution

1. **Establish the rolling-without-slipping kinematic constraints:**
   Let $a$ be the downward acceleration of mass $M$, $a_{\text{COM}}$ be the leftward acceleration of the disk's center of mass, and $\alpha$ be the disk's counter-clockwise (CCW) angular acceleration.
   - **No slipping at the bottom contact point:**
     $$a_{\text{bottom}} = a_{\text{COM}} - \alpha R = 0 \implies \alpha = \frac{a_{\text{COM}}}{R}$$
   - **Rope attached at the top of the disk:** The top point moves left faster than the center by $+\alpha R$:
     $$a = a_{\text{top}} = a_{\text{COM}} + \alpha R = 2a_{\text{COM}} \implies a_{\text{COM}} = \frac{a}{2}, \qquad \alpha = \frac{a}{2R}$$

2. **Write the dynamical equations:**
   Assume static friction $f_s$ acts to the **left** (forward, in the direction of $a_{\text{COM}}$); its algebraic sign will confirm the direction.
   - **Hanging mass $M = 3m$ (downward positive):**
     $$Mg - T = Ma \implies 3mg - T = 3ma \tag{1}$$
   - **Disk translation (leftward positive):**
     $$T + f_s = m a_{\text{COM}} = \frac{1}{2}ma \tag{2}$$
   - **Disk rotation about its center of mass (CCW positive):**
     Tension $T$ at the top creates a CCW torque $+TR$; friction $f_s$ at the bottom (pointing left) creates a CW torque $-f_s R$:
     $$TR - f_s R = I_{\text{disk}}\alpha = \left(\frac{1}{2}mR^2\right)\left(\frac{a}{2R}\right) = \frac{1}{4}mRa$$
     Dividing by $R$:
     $$T - f_s = \frac{1}{4}ma \tag{3}$$

3. **Solve for $T$ and $f_s$ in terms of $a$:**
   - Add (2) and (3):
     $$2T = \left(\frac{1}{2} + \frac{1}{4}\right)ma = \frac{3}{4}ma \implies T = \frac{3}{8}ma$$
   - Subtract (3) from (2):
     $$2f_s = \left(\frac{1}{2} - \frac{1}{4}\right)ma = \frac{1}{4}ma \implies f_s = \frac{1}{8}ma$$
   *(Because $f_s > 0$, static friction indeed points **forward/left**! Physically, pulling at the top applies a large CCW torque that tends to spin the bottom contact point backward/right, so static friction pushes forward/left to prevent slipping.)*

4. **Solve for all accelerations and forces:**
   Substitute $T = \frac{3}{8}ma$ into Equation (1):
   $$3mg = 3ma + \frac{3}{8}ma = \frac{27}{8}ma \implies \boxed{a = \frac{24}{27}g = \frac{8}{9}g}$$
   Therefore:
   - **Disk center-of-mass acceleration:**
     $$\boxed{a_{\text{COM}} = \frac{a}{2} = \frac{4}{9}g}$$
   - **Disk angular acceleration:**
     $$\boxed{\alpha = \frac{a_{\text{COM}}}{R} = \frac{4g}{9R}}$$
   - **Rope tension:**
     $$\boxed{T = \frac{3}{8}m\left(\frac{8}{9}g\right) = \frac{1}{3}mg}$$
   - **Static friction force:**
     $$\boxed{f_s = \frac{1}{8}m\left(\frac{8}{9}g\right) = \frac{1}{9}mg}$$

### Logic & Calculation Verification
- **Independent verification via Work–Energy Theorem:**
  When mass $M$ drops by distance $x$ (speed $v$), the disk's COM moves by $x/2$ (speed $v_{\text{COM}} = v/2$) and rotates with $\omega = v/(2R)$. Static friction does zero work under pure rolling. Total kinetic energy equals gravitational potential lost:
  $$\frac{1}{2}(3m)v^2 + \frac{1}{2}m\left(\frac{v}{2}\right)^2 + \frac{1}{2}\left(\frac{1}{2}mR^2\right)\left(\frac{v}{2R}\right)^2 = 3mgx$$
  $$mv^2\left(\frac{3}{2} + \frac{1}{8} + \frac{1}{16}\right) = \frac{27}{16}mv^2 = 3mgx$$
  Differentiating with respect to time ($\frac{d}{dt}(v^2) = 2va$, $\dot{x} = v$):
  $$\frac{27}{8}mva = 3mgv \implies a = \frac{24}{27}g = \frac{8}{9}g \quad \checkmark$$
- **Torque check about the instantaneous center of rotation (bottom contact point):**
  By the parallel-axis theorem, $I_{\text{bottom}} = \frac{1}{2}mR^2 + mR^2 = \frac{3}{2}mR^2$. Friction has zero lever arm, and tension has lever arm $2R$:
  $$T(2R) = I_{\text{bottom}}\alpha = \left(\frac{3}{2}mR^2\right)\left(\frac{a}{2R}\right) \implies T = \frac{3}{8}ma \quad \checkmark$$
- **Key comparison:** Matches the handwritten key ($a = \frac{8}{9}g$, $a_{\text{TKP}} = \frac{4}{9}g$, $K = \frac{1}{3}mg$, $F = \frac{1}{9}mg$).

---

## Question 6 — Simple Pendulum Acceleration Equality

### Problem Statement
By what angle $\varphi$ should a simple pendulum be displaced from its vertical equilibrium position if we want the magnitude of its acceleration vector at the instant it is released from position $\varphi$ to be equal to the magnitude of its acceleration at the lowest point of its motion?

![Mechanics Q6 Simple Pendulum](assets/mech_q6.svg)

### Step-by-Step Solution

1. **Acceleration at the release point (1) ($\theta = \varphi$, $v = 0$):**
   - Since the bob is released from rest ($v = 0$), the centripetal acceleration is zero:
     $$a_{c,1} = \frac{v^2}{\ell} = 0$$
   - The tangential force along the arc is $mg\sin\varphi$, giving tangential acceleration:
     $$a_{t,1} = g\sin\varphi$$
   - Total acceleration magnitude at (1):
     $$|\vec{a}_1| = \sqrt{a_{t,1}^2 + a_{c,1}^2} = g\sin\varphi$$

2. **Acceleration at the lowest point (2) ($\theta = 0$):**
   - At the bottom of the swing, gravity is purely radial, so the tangential acceleration is zero:
     $$a_{t,2} = g\sin 0^\circ = 0$$
   - Find the speed $v$ using conservation of mechanical energy, with vertical drop $h = \ell - \ell\cos\varphi = \ell(1 - \cos\varphi)$:
     $$mgh = \frac{1}{2}mv^2 \implies v^2 = 2gh = 2g\ell(1 - \cos\varphi)$$
   - Centripetal (and total) acceleration magnitude at (2):
     $$|\vec{a}_2| = a_{c,2} = \frac{v^2}{\ell} = 2g(1 - \cos\varphi)$$

3. **Equate the two magnitudes and solve for $\varphi$:**
   $$|\vec{a}_1| = |\vec{a}_2| \implies g\sin\varphi = 2g(1 - \cos\varphi)$$
   $$\sin\varphi = 2(1 - \cos\varphi)$$
   Use the half-angle identities $\sin\varphi = 2\sin\frac{\varphi}{2}\cos\frac{\varphi}{2}$ and $1 - \cos\varphi = 2\sin^2\frac{\varphi}{2}$:
   $$2\sin\frac{\varphi}{2}\cos\frac{\varphi}{2} = 4\sin^2\frac{\varphi}{2}$$
   Excluding the trivial equilibrium solution $\varphi = 0$ ($\sin\frac{\varphi}{2} = 0$), divide by $2\sin\frac{\varphi}{2}\cos\frac{\varphi}{2}$:
   $$\tan\frac{\varphi}{2} = \frac{1}{2} \implies \varphi = 2\arctan\!\left(\frac{1}{2}\right) \approx \boxed{53.13^\circ}$$

   *(Alternatively, squaring both sides gives $\sin^2\varphi = 4(1-\cos\varphi)^2 \implies (1-\cos\varphi)(1+\cos\varphi) = 4(1-\cos\varphi)^2$. Canceling $1-\cos\varphi \neq 0$ yields $1+\cos\varphi = 4-4\cos\varphi \implies \cos\varphi = \frac{3}{5}$, a 3–4–5 right triangle with $\sin\varphi = \frac{4}{5}$ and $\varphi = \arccos(0.6) \approx 53.13^\circ$.)*

### Logic & Calculation Verification
- **Direct numerical substitution:**
  At $\varphi = \arccos(3/5) \approx 53.13^\circ$:
  - $|\vec{a}_1| = g\sin\varphi = \frac{4}{5}g = 0.80g$.
  - $|\vec{a}_2| = 2g(1 - \cos\varphi) = 2g\left(1 - \frac{3}{5}\right) = \frac{4}{5}g = 0.80g$.
  Exact equality! $\checkmark$
- **Physical sanity check:** For very small angles ($\varphi \ll 1$), $|\vec{a}_1| \approx g\varphi$ while $|\vec{a}_2| \approx g\varphi^2 \ll |\vec{a}_1|$. At $\varphi = 90^\circ$, $|\vec{a}_1| = g$ while $|\vec{a}_2| = 2g > |\vec{a}_1|$. By the Intermediate Value Theorem, there must be a unique crossover angle in $(0^\circ, 90^\circ)$ — which is $53.13^\circ$. $\checkmark$
- **Key comparison:** Matches the handwritten key ($\sin\varphi = 2 - 2\cos\varphi \Rightarrow \varphi = 53.1^\circ$).
