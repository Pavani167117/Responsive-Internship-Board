
// Internship details
const internships = [
    {
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        domain: "Web Development",
        duration: "3 Months",
        location: "Remote"
    },
    {
        title: "Python Developer Intern",
        company: "Code World",
        domain: "Python",
        duration: "2 Months",
        location: "Online"
    },
    {
        title: "Java Developer Intern",
        company: "Smart Tech",
        domain: "Java",
        duration: "3 Months",
        location: "Hybrid"
    },
    {
        title: "Data Analyst Intern",
        company: "Data Minds",
        domain: "Data Science",
        duration: "4 Months",
        location: "Remote"
    },
    {
        title: "UI/UX Designer Intern",
        company: "Creative Studio",
        domain: "UI/UX Design",
        duration: "2 Months",
        location: "Online"
    },
    {
        title: "Web Developer Intern",
        company: "Digital World",
        domain: "Web Development",
        duration: "6 Months",
        location: "On-site"
    }
];

// Get HTML elements
const internshipList =
    document.getElementById("internshipList");

const searchInput =
    document.getElementById("searchInput");

const domainFilter =
    document.getElementById("domainFilter");

const emptyMessage =
    document.getElementById("emptyMessage");

const resultCount =
    document.getElementById("resultCount");

// Display internship cards
function displayInternships(data) {

    internshipList.replaceChildren();

    resultCount.textContent =
        `${data.length} internship(s) found`;

    if (data.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    data.forEach(function(internship) {

        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const company = document.createElement("p");
        company.textContent = "Company: " + internship.company;

        const domain = document.createElement("span");
        domain.className = "domain";
        domain.textContent = internship.domain;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + internship.duration;

        const location = document.createElement("p");
        location.textContent = "Location: " + internship.location;

        const apply = document.createElement("a");
        apply.className = "apply-btn";
        apply.href = "mailto:careers@example.com?subject=Internship%20Application";
        apply.textContent = "Apply Now";
        apply.setAttribute("aria-label",
            "Apply for " + internship.title);

        card.append(
            title,
            company,
            domain,
            duration,
            location,
            apply
        );

        internshipList.appendChild(card);
    });
}

// Search and filter function
function filterInternships() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedDomain =
        domainFilter.value;

    const filtered = internships.filter(function(internship) {

        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filtered);
}

// Event listeners
searchInput.addEventListener("input", filterInternships);

domainFilter.addEventListener("change", filterInternships);

// Display all internships initially
displayInternships(internships);