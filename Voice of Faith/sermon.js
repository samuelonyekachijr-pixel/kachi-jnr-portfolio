/* Mobile navigation */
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
    setMenu(menu.getAttribute("aria-expanded") !== "true");
});

header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
    }
});

mobile.addEventListener("change", updateMenu);
updateMenu();

/* Open the sermon and load its iframe only when requested. */
// const player = document.querySelector("#player");
// const playerTitle = document.querySelector("#player-title");
// const screen = document.querySelector("#screen");
// const message = document.querySelector("#player-message");
// const youtube = document.querySelector("#youtube");

// document.querySelector(".sermons").addEventListener("click", (event) => {
//     const button = event.target.closest(".watch");

//     if (!button) {
//         return;
//     }

//     const sermon = button.closest(".sermon");
//     const title = sermon.querySelector("h3").textContent.trim();
//     const videoId = sermon.dataset.video.trim();
//     const hasVideo = /^[A-Za-z0-9_-]{11}$/.test(videoId);

//     playerTitle.textContent = title;
//     screen.replaceChildren();
//     screen.hidden = !hasVideo;
//     message.hidden = hasVideo;
//     youtube.hidden = !hasVideo;

//     if (hasVideo) {
//         const frame = document.createElement("iframe");

//         frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
//         frame.title = title;
//         frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
//         frame.allowFullscreen = true;
//         frame.referrerPolicy = "strict-origin-when-cross-origin";

//         screen.append(frame);
//         youtube.href = `https://www.youtube.com/watch?v=${videoId}`;
//     }

//     player.showModal();
// });

// player.addEventListener("close", () => {
//     // Removing the iframe stops playback when the popup closes.
//     screen.replaceChildren();
// });

/* Play the video inside its own card. */
const sermonList = document.querySelector(".sermons");
let playingCard = null;

sermonList.addEventListener("click", (event) => {
    const watchButton = event.target.closest(".watch");

    if (!watchButton) {
        return;
    }

    const card = watchButton.closest(".sermon");
    const frame = card.querySelector("iframe[data-src]");

    if (!frame || card === playingCard) {
        return;
    }

    // Stop the previous sermon and bring back its cover.
    if (playingCard) {
        const oldFrame = playingCard.querySelector("iframe");

        oldFrame.removeAttribute("src");
        oldFrame.hidden = true;

        playingCard.querySelectorAll(".watch").forEach((button) => {
            button.hidden = false;
        });
    }

    frame.src = frame.dataset.src;
    frame.hidden = false;
    frame.focus();

    card.querySelectorAll(".watch").forEach((button) => {
        button.hidden = true;
    });

    playingCard = card;
});

/* Animate the archive cards as visitors scroll down. */
const cards = document.querySelectorAll(".sermon-grid .sermon");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        }
    }, {
        threshold: 0.08
    });

    cards.forEach((card, index) => {
        card.style.setProperty("--delay", `${(index % 2) * 100}ms`);
        observer.observe(card);
    });
}