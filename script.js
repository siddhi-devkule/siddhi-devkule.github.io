
/* ===== CUSTOM MAGNIFYING GLASS CURSOR ===== */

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

    let mouseInside = false;

    // Create a visual copy of the page
    const clone = document.body.cloneNode(true);

    // Remove cursor elements and scripts from the copy
    clone.querySelectorAll(
        ".cursor-orb, .cursor-ring, .cursor-lens, script"
    ).forEach(element => element.remove());

    // Copy important body styles
    const bodyStyles = window.getComputedStyle(document.body);

    [
        "backgroundColor",
        "color",
        "fontFamily",
        "fontSize",
        "fontWeight",
        "lineHeight",
        "paddingTop",
        "paddingRight",
        "paddingBottom",
        "paddingLeft",
        "display",
        "flexDirection",
        "minHeight"
    ].forEach(property => {
        clone.style[property] = bodyStyles[property];
    });

    // Position the cloned page
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "0";
    clone.style.width = document.documentElement.clientWidth + "px";
    clone.style.margin = "0";
    clone.style.pointerEvents = "none";
    clone.style.zIndex = "0";

    lensContent.appendChild(clone);

    // Update clone dimensions
    function updateCloneSize() {
        clone.style.width =
            document.documentElement.clientWidth + "px";

        clone.style.minHeight =
            document.documentElement.scrollHeight + "px";
    }

    updateCloneSize();

    // Track mouse movement
    document.addEventListener("mousemove", (event) => {

        mouseInside = true;

        mouseX = event.clientX;
        mouseY = event.clientY;

        orb.style.left = mouseX + "px";
        orb.style.top = mouseY + "px";

        lens.style.clipPath =
            `circle(${radius}px at ${mouseX}px ${mouseY}px)`;
    });

    // Hide cursor when mouse leaves the window
    document.addEventListener("mouseleave", () => {
        mouseInside = false;
        lens.style.clipPath = "circle(0px at -100px -100px)";
    });

    document.addEventListener("mouseenter", () => {
        mouseInside = true;
    });

    // Animate the cursor
    function animateCursor() {

        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        // Position magnified content beneath the lens
        const translateX = mouseX * (1 - zoom);

        const translateY =
            mouseY * (1 - zoom) - window.scrollY * zoom;

        lensContent.style.transform =
            `translate(${translateX}px, ${translateY}px) scale(${zoom})`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Update page dimensions on resize
    window.addEventListener("resize", updateCloneSize);

    // Refresh dimensions when page content changes
    window.addEventListener("load", updateCloneSize);

    // Enlarge ring over clickable elements
    document.addEventListener("mouseover", (event) => {

        if (event.target.closest("a, button")) {
            ring.classList.add("hover");
        }

    });

    document.addEventListener("mouseout", (event) => {

        if (
            event.target.closest("a, button") &&
            !event.relatedTarget?.closest("a, button")
        ) {
            ring.classList.remove("hover");
        }

    });

}
