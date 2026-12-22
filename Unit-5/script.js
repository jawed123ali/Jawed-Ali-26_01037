document.addEventListener("DOMContentLoaded", function () {
    fetch("student.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Could not load student.json");
            }
            return response.json();
        })
        .then(function (data) {
            // Header & About
            document.getElementById("portfolioName").textContent = data.name;
            document.getElementById("portfolioRole").textContent = data.role;
            document.getElementById("aboutText").textContent = data.about;

            const eduList = document.getElementById("educationList");
            eduList.innerHTML = "";
            data.education.forEach(function (item) {
                const li = document.createElement("li");
                li.innerHTML = "<strong>" + item.degree + "</strong> - " + item.institution + " (" + item.details + ")";
                eduList.appendChild(li);
            });

            const skillsList = document.getElementById("skillsList");
            skillsList.innerHTML = "";
            data.skills.forEach(function (skill) {
                const span = document.createElement("span");
                span.className = "skill-badge";
                span.textContent = skill;
                skillsList.appendChild(span);
            });

            document.getElementById("contactEmail").textContent = data.contact.email;
            document.getElementById("contactGithub").textContent = data.contact.github;
            document.getElementById("contactUni").textContent = data.contact.university;
        })
        .catch(function (error) {
            console.error("Error:", error);
            document.getElementById("aboutText").textContent = "Please run using Live Server to load portfolio data.";
        });
});