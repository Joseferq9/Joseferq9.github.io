const projects = [
    {
        title: "PocketPilot",
        description: "An academic group project focused on personal budgeting."
    },
    {
        title: "Responsive Web Design",
        description: "Sample project using HTML and CSS to create a responsive website."
    },
    {
        title: "Interactive Website",
        description: "Sample project using JavaScript to add interactive features."
    }
];

const projectData = JSON.stringify(projects);
const projectArray = JSON.parse(projectData);

function displayProjects(items) {
    const projectList = document.getElementById("projectList");

    items.forEach(function(project) {
        let image = "";

        if (project.title === "PocketPilot") {
            image = '<img src="images/Picture.jpg" alt="PocketPilot budgeting application" loading="lazy">';
        }

        projectList.innerHTML += `
            <article class="card">
                <h3>${project.title}</h3>
                ${image}
                <p>${project.description}</p>
            </article>
        `;
    });
}

displayProjects(projectArray);

// Dark and light mode
const themeButton = document.getElementById("themeButton");

function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
}

themeButton.addEventListener("click", toggleTheme);

// Mobile navigation
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function() {
    mainNav.classList.toggle("open");

    if (mainNav.classList.contains("open")) {
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
    }
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name.length < 2 || message.length < 10) {
        formMessage.textContent = "Please complete the form correctly.";
    } else {
        formMessage.textContent = "Form completed successfully!";
        contactForm.reset();
    }
});
