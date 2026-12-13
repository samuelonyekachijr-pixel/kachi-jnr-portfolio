const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");
const mobile = window.matchMedia("(max-width: 800px)");

function setMenu(isOpen) {
    menu.setAttribute("aria-expanded", String(isOpen));
    nav.hidden = mobile.matches && !isOpen;
}

function updateLayout() {
    const focusIsInNav = nav.contains(document.activeElement);

    menu.hidden = !mobile.matches;
    setMenu(false);

    if (mobile.matches && focusIsInNav) {
        menu.focus();
    }
}

menu.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

nav.addEventListener("click", (event) => {
    if (mobile.matches && event.target.closest("a")) {
        menu.focus();
        setMenu(false);
    }
});

document.querySelector(".header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
    }
});

mobile.addEventListener("change", updateLayout);
updateLayout();
/* Church programmes */
const churchEvents = [
    // {
    //     date: "2026-12-20",
    //     title: "Christmas Carol Service",
    //     time: "4:00 pm",
    //     place: "Main Auditorium"
    // }
];

const calendarControls = document.querySelector("calender.html-controls");

if (calendarControls) {
    const monthTitle = document.querySelector("calender.html-month");
    const eventList = document.querySelector("calender.html-events");
    const calendarMessage = document.querySelector("calender.html-message");

    const monthFormat = new Intl.DateTimeFormat("en-NG", {
        month: "long",
        year: "numeric"
    });

    const dateFormat = new Intl.DateTimeFormat("en-NG", {
        day: "numeric",
        month: "short"
    });

    const sortedEvents = [...churchEvents].sort((first, second) => {
        return first.date.localeCompare(second.date);
    });

    let selectedMonth = new Date();
    selectedMonth.setDate(1);

    function showMonth() {
        const year = selectedMonth.getFullYear();
        const month = String(selectedMonth.getMonth() + 1).padStart(2, "0");
        const monthKey = year + "-" + month + "-";

        const monthEvents = sortedEvents.filter((event) => {
            return event.date.startsWith(monthKey);
        });

        monthTitle.textContent = monthFormat.format(selectedMonth);
        eventList.replaceChildren();

        calendarMessage.textContent = "No programmes are listed for this month.";
        calendarMessage.hidden = monthEvents.length > 0;

        for (const event of monthEvents) {
            const item = document.createElement("li");

            const date = document.createElement("time");
            date.className = "event-date";
            date.dateTime = event.date;
            date.textContent = dateFormat.format(new Date(event.date + "T12:00:00"));

            const info = document.createElement("div");

            const title = document.createElement("h4");
            title.textContent = event.title;
            title.style.margin = "0";

            const details = document.createElement("p");
            details.className = "event-details";
            details.textContent = [event.time, event.place].filter(Boolean).join(" · ");

            info.append(title, details);
            item.append(date, info);
            eventList.append(item);
        }
    }

    document.querySelector("#previous-month").addEventListener("click", () => {
        selectedMonth.setMonth(selectedMonth.getMonth() - 1);
        showMonth();
    });

    document.querySelector("#next-month").addEventListener("click", () => {
        selectedMonth.setMonth(selectedMonth.getMonth() + 1);
        showMonth();
    });

    showMonth();
    calendarControls.hidden = false;
}