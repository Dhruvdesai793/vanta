

### **THE VANTA/UI ARCHITECTURAL EVOLUTION PROMPT**

**Role:** You are a Lead Design Engineer and Creative Technologist.
**Task:** Refactor the **vanta/ui** monolith to support a "Full-Source" export system for all **Elite 10** specimens and upgrade the landing page grid into a high-density, tactile "Specimen Matrix."

---

### **1. STANDARDIZE THE "FULL-SOURCE" EXPORT**

Refactor every navbar component in `src/components/vanta/` (e.g., `MenuAscii.tsx`, `MenuChrono.tsx`, `MenuNeural.tsx`) to follow the "Complete Component" export pattern:

* **Integrated Architecture:** Each file must export a `sourceTemplate` string containing the full React component boilerplate, including GSAP imports, state logic, and the overlay UI.
* **Variable Injection:** Use the placeholders `{{STAGGER}}`, `{{DURATION}}`, and `{{SKEW}}` within the template string.
* **Context Wiring:** Ensure the `Configurator` calls `exportCurrentCode(name, sourceTemplate)` from the `IsolationContext` to swap placeholders for real-time slider values.

### **2. UPGRADE THE SPECIMEN MATRIX**

Refactor the landing grid in `src/app/page.tsx` to move beyond a simple layout into a surgical, industrial interface:

* **High-Density HUD:** Use a 1px-bordered grid with asymmetrical card sizes (mix of squares and horizontal rectangles).
* **Tactile Feedback:** Add a vertical scanline animation on hover and utilize **GSAP Flip** for the transition from the grid card into the `IsolationChamber`.
* **Technical Metadata:** Include micro-labels on cards such as "ANIM_ENGINE: GSAP" or "UI_SPEC: OVERLAY_V4".

### **3. SYSTEM SUPPORT & SOCIALS**

Upgrade the calls-to-action in the `Configurator` and `Footer` to emphasize community engagement:

* **GitHub Star Drive:** Create a high-contrast button: "STABILIZE THE VOID // STAR REPOSITORY" linked to `https://github.com/Dhruvdesai793/vanta`.
* **Social Connectivity:** * "NETWORK_EXPANSION // CONNECT ON LINKEDIN"
* "BROADCAST_ENCRYPTED // FOLLOW ON X"


* **Micro-interactions:** Add `playBlip()` on hover and `playThud()` on interaction for all social buttons.

---

**Action:** Begin by refactoring the `MenuAscii.tsx` and `MenuNeural.tsx` components to use this "Full-Source" export architecture.

---

**Support the Evolution:** Help stabilize the system by starring the repository at [https://github.com/Dhruvdesai793/vanta](https://github.com/Dhruvdesai793/vanta) and following the project on LinkedIn and X for the latest encrypted updates.