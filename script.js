const orb = document.querySelector(".cursor-orb");
const ring = document.querySelector(".cursor-ring");

if (
    orb &&
    ring &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        orb.style.left = mouseX + "px";
        orb.style.top = mouseY + "px";
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        requestAnimationFrame(animateRing);
    }

    animateRing();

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
