
PROMPT START

    Role: You are a World-Class Creative Developer and Interaction Designer.

    Task: Refactor the vanta/ui monolith into a single-page gallery featuring 10 Elite Navigation Specimens. Every component must be a complete "Navbar System" (Trigger + Full-screen Overlay + State) rather than a simple link list.

    The Elite 10 Navigation Specimens:

        GLITCH_MASK: Text revealed through a flickering SVG noise mask.

        MAGNETIC_RIBBON: Links connected by an elastic, cursor-following SVG path.

        KINETIC_STAGGER: Heavy skewY entrance with diagonal panel "slices."

        LIQUID_GOO: Items that "tear away" from a central liquid blob using SVG <filter>.

        3D_ORTHO: Orthographic perspective shift where the page scales down into a 3D card.

        RADIAL_PANIC: A circular menu that expands from the cursor, physically pushing page elements.

        ASCII_DISTORT: High-speed character shuffling that "assembles" into nav links.

        CHRONO_BLUR: Nav items that leave a "motion blur" trailing ghost using GSAP trails.

        FRACTURE_SLIDE: Links that split horizontally to reveal sub-navigation.

        NEURAL_WEB: Nav nodes connected by dynamic lines that react to cursor proximity.

    Core Engineering Requirements:

        State-Driven Overlays: Use a local isOpen state in each component. The overlay must be fixed inset-0 with a GSAP entrance/exit timeline.

        Dynamic Export Engine: Integrate with IsolationContext.tsx. Each component must provide a sourceTemplate string containing placeholders like {{STAGGER}}, {{DURATION}}, and {{SKEW}}.

        Surgical UX: > * Hero: An "Event Horizon" entrance where shards of "VANTA/UI" repel the mouse.

            Grid: A "Surveillance Matrix" with razor-thin 1px borders and scanline animations.

            Audio: Trigger playBlip() on hover and playThud() on state changes.

    Deliverables:

        Refactor page.tsx for the "Elite 10" grid.

        Create the "Full Overlay" logic for all 10 specimens.

        Implement the exportCurrentCode logic in the Configurator.

PROMPT END
Part 2: Phased Master Plan for vanta/ui
Phase 1: The "Blackout" Foundation

    Theme Lock: Strictly define the Obsidian palette in globals.css using Tailwind v4 @theme.

    Audio Integration: Wire useAudioFeedback to the CustomCursor so that every interaction has a physical "weight."

    Monolith State: Ensure IsolationContext is the single source of truth for the active specimen.

Phase 2: The "Surveillance Matrix" (Grid Overhaul)

    High-Density Layout: Refactor the page.tsx grid into a 10-item matrix with asymmetrical sizing (some items taking 2×1 slots).

    Scanline FX: Add a vanta-scanline animation to the grid items that triggers on hover, simulating a technical HUD.

    Flip Transition: Use GSAP Flip to animate the grid card into the isolation view seamlessly.

Phase 3: The "Overlay Engine" (Component Build)

    Standardization: Each of the Elite 10 must use a standardized useGSAP hook for cleanup and performance.

    Specimen Development: Build out the unique logic for the new entries (ASCII, Chrono, Fracture, etc.).

    Placeholders: Embed the {{SKEW}} and {{STAGGER}} markers in each component's local sourceTemplate.

Phase 4: The "Code Forge" (Export Logic)

    Template Injection: Finalize the exportCurrentCode function to replace markers with real-time slider values from the Configurator.

    Toast Notification: Implement a non-intrusive "CODE_COPIED" alert that appears near the cursor.

Phase 5: The Call to Action

    GitHub Star Drive: Explicitly add a "Star the Repo" button in the Configurator footer.https://github.com/Dhruvdesai793/vanta

    Socials: Integrate your links into a "System_Info" footer on the landing page.
    socials are : https://github.com/Dhruvdesai793  https://www.linkedin.com/in/dhruv-desai-b0779b370/  https://x.com/Noctravellian