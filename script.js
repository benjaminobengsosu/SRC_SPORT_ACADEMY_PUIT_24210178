document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navList = document.getElementById("nav-list");

    if (navToggle && navList) {
        navToggle.addEventListener("click", () => toggleMenu());
    }

    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", searchFunction);
    }

    document.querySelectorAll("form[data-message]").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const status = form.querySelector(".form-status");

            if (status) {
                status.textContent = form.dataset.message || "Submitted successfully.";
            }

            form.reset();
        });
    });
});

function toggleMenu() {
    const nav = document.getElementById("nav-list");
    const toggle = document.querySelector(".nav-toggle");

    if (!nav || !toggle) {
        return;
    }

    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
}

function searchFunction() {
    const input = document.getElementById("search");
    const cards = document.querySelectorAll("#sports-list .card");

    if (!input || cards.length === 0) {
        return;
    }

    const query = input.value.trim().toLowerCase();

    cards.forEach((card) => {
        const text = `${card.textContent} ${card.dataset.sport || ""}`.toLowerCase();
        card.hidden = query !== "" && !text.includes(query);
    });
}

function submitQuestion() {
    const question = document.getElementById("question");
    const response = document.getElementById("response");

    if (!question || !response) {
        return false;
    }

    response.textContent = "Thanks. Your question has been received.";
    question.value = "";
    return false;
}
