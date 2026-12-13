/* Mobile menu */
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const header = document.querySelector(".header");
const mobile = window.matchMedia("(max-width: 900px)");

function setMenu(isOpen) {
    nav.hidden = mobile.matches && !isOpen;
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.textContent = isOpen ? "Close" : "Menu";
}

function updateMenu() {
    const focusWasInNav = nav.contains(document.activeElement);
    const focusWasOnMenu = document.activeElement === menu;

    menu.hidden = !mobile.matches;
    setMenu(false);

    if (mobile.matches && focusWasInNav) {
        menu.focus();
    }

    if (!mobile.matches && focusWasOnMenu) {
        nav.querySelector("a").focus();
    }
}

menu.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
    }
});

mobile.addEventListener("change", updateMenu);
updateMenu();

/* Animate the six programme cards on page load */
const cards = document.querySelectorAll(".programme");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && typeof Element.prototype.animate === "function") {
    cards.forEach((card, index) => {
        const entrance = card.animate(
            [
                { opacity: 0, translate: "0 24px" },
                { opacity: 1, translate: "0 0" }
            ],
            {
                duration: 550,
                delay: index * 90,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards"
            }
        );

        // Show the card immediately if someone tabs to it during the animation.
        card.addEventListener("focusin", () => entrance.cancel(), { once: true });
    });
}