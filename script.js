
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

    // Create a visual copy of the page
    const clone = document.body.cloneNode(true);

    clone.querySelectorAll(
        ".cursor-orb, .cursor-ring, .cursor-lens, script"
    ).forEach(element => element.remove());

    // Prevent the copied page from receiving interaction
    clone.setAttribute("aria-hidden", "true");
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "0";
    clone.style.width = document.documentElement.clientWidth + "px";
    clone.style.margin = "0";
    clone.style.pointerEvents = "none";
    clone.style.zIndex = "0";

    // Copy the original body's computed layout styles
    const originalStyles = getComputedStyle(document.body);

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
        clone.style[property] = originalStyles[property];
    });

    lensContent.appendChild(clone);

    // Keep the copied page dimensions updated
    function updateCloneSize() {
        clone.style.width =
            document.documentElement.clientWidth + "px";

        clone.style.minHeight =
            document.documentElement.scrollHeight + "px";
    }

    updateCloneSize();

    window.addEventListener("resize", updateCloneSize);
    window.addEventListener("load", updateCloneSize);

    // Track mouse movement
    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        orb.style.left = mouseX + "px";
        orb.style.top = mouseY + "px";

        lens.style.clipPath =
            `circle(${radius}px at ${mouseX}px ${mouseY}px)`;
    });

    // Hide lens when mouse leaves the browser window
    window.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            lens.style.clipPath =
                "circle(0px at -100px -100px)";
        }
    });

    // Show lens again when mouse returns
    window.addEventListener("mouseover", (event) => {
        if (!event.relatedTarget) {
            lens.style.clipPath =
                `circle(${radius}px at ${mouseX}px ${mouseY}px)`;
        }
    });

    // Animate the ring and magnified content
    function animateCursor() {

        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        // Align the magnified page with the cursor,
        // accounting for the current scroll position
        const translateX = mouseX * (1 - zoom);

        const translateY =
            mouseY * (1 - zoom) -
            window.scrollY * zoom;

        lensContent.style.transform =
            `translate(${translateX}px, ${translateY}px) scale(${zoom})`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Enlarge ring when hovering over clickable elements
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
