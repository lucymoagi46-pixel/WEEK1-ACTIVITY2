
const projects = [
    {
        title: "Personal Bio Website",
        description: "A personal website introducing myself, my background and skills."
    },
    {
        title: "Bank and ATM Simulation System",
        description: "A banking system for deposits, withdrawals and transfers."
    },
    {
        title: "Heavy Equipment Rental System",
        description: "A system for managing equipment and rental contracts."
    },
    {
        title: "BidStream Auction Platform",
        description: "An online furniture auction platform for buyers and sellers."
    }
];

// BUILD PROJECT CARDS
const grid = document.querySelector("#projectsGrid");

if (grid) {
    projects.forEach(function (project) {
        const card = document.createElement("div");

        card.className = "project-card";

        card.innerHTML =
            "<h3>" + project.title + "</h3>" +
            "<p>" + project.description + "</p>";

        grid.appendChild(card);
    });
}

// CONTACT FORM
const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");

if (form && message) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const text = document.querySelector("#message").value.trim();

        if (name === "" || text.length < 10) {
            message.textContent =
                "Please enter your name and a message of at least 10 characters.";
            return;
        }

        message.textContent =
            "Thanks, " + name + "! Your message was received.";

        form.reset();
    });
}

// DARK MODE
const darkButton = document.querySelector("#darkModeToggle");

// Restore saved preference
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
}

if (darkButton) {
    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }

    });
}
