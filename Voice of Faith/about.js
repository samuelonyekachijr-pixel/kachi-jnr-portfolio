/* Mobile navigation */
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const mobile = window.matchMedia("(max-width: 900px)");

function setMenu(isOpen) {
    menu.setAttribute("aria-expanded", String(isOpen));
    nav.hidden = mobile.matches && !isOpen;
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

document.querySelector(".header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
    }
});

mobile.addEventListener("change", updateMenu);
updateMenu();

/* Reveal cards and footer columns as they enter the screen */
const sections = document.querySelectorAll("[data-reveal]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) {
                continue;
            }

            entry.target.classList.remove("waiting");
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });

    for (const section of sections) {
        // Leave content that is already visible in place.
        if (section.getBoundingClientRect().top >= window.innerHeight) {
            section.classList.add("waiting");
            observer.observe(section);
        }
    }

    reducedMotion.addEventListener("change", (event) => {
        if (event.matches) {
            observer.disconnect();

            for (const section of sections) {
                section.classList.remove("waiting", "show");
            }
        }
    });
}