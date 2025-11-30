// Hardcoded course data (NO JSON file)
const courses = [
    {
        id: 1,
        title: "HTML & CSS Beginner Guide",
        category: "Web Development",
        level: "Beginner",
        image: "./assets/images/course1.jpeg"
    },
    {
        id: 2,
        title: "JavaScript Mastery",
        category: "Programming",
        level: "Intermediate",
        image: "./assets/images/course2.png"
    },
    {
        id: 3,
        title: "Python for Everyone",
        category: "Programming",
        level: "Beginner",
        image: "./assets/images/course3.jpeg"
    }
];

// Display Trending Courses
const trendingDiv = document.getElementById("trendingCourses");

if (trendingDiv) {
    trendingDiv.innerHTML = courses
        .map(course => `
            <div class="col-md-4 mb-4">
                <div class="card course-card shadow-sm border-0">
                    <img src="${course.image}" class="card-img-top" alt="${course.title}">
                    <div class="card-body">
                        <h5 class="card-title">${course.title}</h5>
                        <p class="text-muted">${course.category} • ${course.level}</p>
                        <a href="course-detail.html?id=${course.id}" class="btn btn-primary w-100">Start Course</a>
                    </div>
                </div>
            </div>
        `)
        .join("");
}
