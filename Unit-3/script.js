document.addEventListener("DOMContentLoaded", function () {
    const studentData = {
        name: "Jawed Ali",
        course: "B.Tech CSE (AIML)",
        year: "1st Year, 1st Semester",
        college: "Rungta International Skills University"
    };

    document.getElementById("studentName").textContent = studentData.name;
    document.getElementById("course").textContent = studentData.course;
    document.getElementById("year").textContent = studentData.year;
    document.getElementById("college").textContent = studentData.college;

    const card = document.getElementById("studentCard");
    card.addEventListener("mouseenter", function () {
        console.log("Hovering over " + studentData.name + "'s Student Card");
    });
});