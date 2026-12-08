
/* ===== MAGNIFYING GLASS CURSOR ===== */

const orb = document.querySelector(".cursor-orb");
const ring = document.querySelector(".cursor-ring");
const lens = document.querySelector(".cursor-lens");
const lensContent = document.querySelector(".cursor-lens-content");

const isDesktop = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (orb && ring && lens && lensContent && isDesktop) {

    const zoom = 1.5;
    const radius = 32;

    let mouseX = -100;
    let mouseY = -100;

    let ringX = -100;
    let ringY = -100;

    // Create a visual copy of the page
    const clone = document.body.cloneNode(true);

    // Remove cursor elements and scripts from the copy
    clone.querySelectorAll(
        ".cursor-orb, .cursor-ring, .cursor-lens, script"
    ).forEach(element => element.remove());

    // Match the original page dimensions and layout
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "0";
    clone.style.width = document.documentElement.clientWidth + "px";
    clone.style.margin = "0";
    clone.style.zIndex = "-1";
    clone.style.pointerEvents = "none";

    lensContent.appendChild(clone);

    // Update cursor position
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        orb.style.left = mouseX + "px";
        orb.style.top = mouseY + "px";

        // Reveal the circular magnifying area
        lens.style.clipPath =
            `circle(${radius}px at ${mouseX}px ${mouseY}px)`;
    });

    // Smoothly animate the outer ring
    function animateCursor() {

        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        // Keep magnified content aligned with the cursor
        lensContent.style.transform =
            `translate(${mouseX * (1 - zoom)}px, ${mouseY * (1 - zoom)}px) scale(${zoom})`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Keep the cloned page aligned when scrolling
    window.addEventListener("scroll", () => {
        clone.style.top = window.scrollY + "px";
    });

    // Update dimensions when resizing
    window.addEventListener("resize", () => {
        clone.style.width =
            document.documentElement.clientWidth + "px";
    });

    // Expand the ring over interactive elements
    document.addEventListener("mouseover", (e) => {
        if (e.target.closest("a, button")) {
            ring.classList.add("hover");
        }
    });

    document.addEventListener("mouseout", (e) => {
        if (
            e.target.closest("a, button") &&
            !e.relatedTarget?.closest("a, button")
        ) {
            ring.classList.remove("hover");
        }
    });
}
