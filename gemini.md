### Part 1: The "vanta/ui Monolith" Mega-Prompt

**PROMPT START**

> **Role:** You are a Creative Technologist specializing in single-page high-performance web applications.
> **Task:** Build a single-page monolith for **vanta/ui**. The site is a high-end showcase of 5 elite navigation components. There is no navigation to other pages; all interactions happen via state-driven transitions on the homepage.
> **Tech Stack:** Next.js (App Router), Tailwind CSS v4, GSAP (with Flip and ScrollTrigger), and Framer Motion.
> **The Aesthetic Interface:**
> * **Theme:** "Obsidian & Chrome." Pure black backgrounds (`#000000`), razor-thin borders (`#111111`), and high-frequency accents (`#0070F3` or `#FF3300`).
> * **Typography:** Use a variable font that shifts weight on hover.
> * **UX:** The site should feel like a "Control Surface." Use custom cursors that morph based on the element they hover over.
> 
> 
> **Core Features:**
> 1. **The "Event Horizon" Hero:** A massive GSAP-driven landing animation where the title "VANTA/UI" fragments into 5 shards. Each shard represents one of the 5 nav components.
> 2. **The "Specimen Matrix":** A 1px-bordered grid that appears after the hero animation. Scrolling should feel "heavy" (Lenis Scroll) and reveal the component previews.
> 3. **The "Isolation Chamber" (Specimen Modal):** >    * Clicking a grid item triggers a **GSAP Flip** transition. The card expands to fill the entire viewport.
> * **Left Pane:** The live, interactive menu component.
> * **Right Pane:** A "Modular Synth" style control panel with sliders (using Radix UI or custom) to live-edit the GSAP `stagger`, `duration`, `ease`, and `color`.
> * **Code Overlay:** A toggleable, syntax-highlighted code block that updates its string based on the current slider values.
> 
> 
> 
> 
> **The "Elite 5" Navbars to Implement:**
> 1. **The Glitch Mask:** Text reveal using SVG `mask-image` with a dynamic noise filter.
> 2. **The Magnetic Ribbon:** Links that behave like physical ribbons, curving toward the mouse.
> 3. **The 3D Orthographic:** Menu items that rotate on a 3D axis with a shadow-cast effect.
> 4. **The Kinetic Stagger:** A full-screen overlay where links enter using a heavy `skewY` and staggered opacity.
> 5. **The Liquid Goo:** A circular navigation menu where items "tear away" from the center with a gooey SVG effect.
> 
> 

**PROMPT END**

---

### Part 2: The Phase-wise Master Plan

#### Phase 1: The "Event Horizon" (Core & Hero)

* **The Blueprint:** Setup Tailwind v4 with `@theme` blocks for your custom "Obsidian" palette.
* **Hero Animation:** Use GSAP to create an entrance where the UI "boots up." The text should have a flicker effect (0% to 100% opacity randomly) before settling into a sharp, static state.
* **Monolith State:** Implement a `SpecimenContext` to track which menu is active (null = grid view, id = isolation view).

#### Phase 2: The "Isolation Chamber" (The Modal)

* **The Transition:** Do not use standard React modals. Use a `div` that lives in the grid and "flips" to full-screen using the **GSAP Flip Plugin**. This is the key to Awwward-level UX—zero layout jumps.
* **The Configurator:** Build the parameter sliders. These must be wired to CSS variables or GSAP `onUpdate` functions so the menu reacts **instantly** without a re-render lag.
* **Customization Engine:** Use a "Clipboard Logic" that takes the current slider states and injects them into a template string of the component's code.

#### Phase 3: The "Elite 5" (Component Build)

* **Component 1: The Glitch Mask.** Focus on the CSS `mask-image` property. Use GSAP to animate the `mask-position` to reveal text.
* **Component 2: The Magnetic Ribbon.** Use `gsap.quickSetter` for the mouse coordinates and a custom Bezier curve formula to "bend" the menu items toward the cursor.
* **Component 3: The 3D Orthographic.** Leverage `transform-style: preserve-3d`. On hover, use GSAP to rotate the parent container while counter-rotating the child text to keep it readable but "deep."
* **Component 4: The Kinetic Stagger.** A full-screen menu where the background is a solid color that "slices" open to reveal the links.
* **Component 5: The Liquid Goo.** Use a `<filter id="goo">` in your SVG. Animate the `cx` and `cy` of the menu circles using Framer Motion's `layout` prop for that "sticky" detachment.

#### Phase 4: The "Vanta" Polish (Final UX)

* **The Cursor:** Implement a custom cursor that turns into a "View" icon over grid cards and a "Drag" icon over sliders.
* **Audio Feedback:** Add a subtle, high-frequency "blip" sound when a specimen is opened and a low-frequency "thud" when closed.
* **Performance:** Run a GSAP `ticker` check to ensure the landing animation stays at a locked 60fps even with the noise overlays.

---

### Phase 5: Implementation of the "Elite 5" Navbars

| Component | Interaction Logic | "Sexy" Detail |
| --- | --- | --- |
| **01. Glitch Mask** | GSAP `to()` animating SVG displacement map. | Text "jitters" only on the edges of the mask. |
| **02. Magnetic Ribbon** | `lerp` (Linear Interpolation) for mouse follow. | The ribbon has a gradient "sheen" that moves with the mouse. |
| **03. 3D Ortho** | `rotateX` and `rotateY` based on cursor distance. | Shadows are cast onto a 3D grid plane behind the text. |
| **04. Kinetic Stagger** | Heavy `skewY(-20deg)` on entrance, `0deg` on settle. | The letters "fall" into place with an elastic bounce. |
| **05. Liquid Goo** | SVG `<feColorMatrix>` + `<feGaussianBlur>`. | Items merge back into a single "dot" when the menu closes. |

---

