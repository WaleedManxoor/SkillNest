document.addEventListener('DOMContentLoaded', () => {
    const courseGrid = document.getElementById('course-grid');

    // 📚 Course Data with URL-based images
    const courses = [
        {
            "id": 1,
            // Placeholder URL: /200/300?random=1 (Web Dev / Programming)
            "image": "https://picsum.photos/id/1/300/200", 
            "title": "Introduction to Web Development",
            "category": "Programming",
            "level": "Beginner"
        },
        {
            "id": 2,
            // Placeholder URL: /200/300?random=2 (Data Science / Advanced)
            "image": "https://picsum.photos/id/2/300/200", 
            "title": "Advanced Data Structures & Algorithms",
            "category": "Data Science",
            "level": "Advanced"
        },
        {
            "id": 3,
            // Placeholder URL: /200/300?random=3 (Design / Beginner)
            "image": "https://picsum.photos/id/3/300/200", 
            "title": "Fundamentals of UI/UX Design",
            "category": "Design",
            "level": "Beginner"
        },
        {
            "id": 4,
            // Placeholder URL: /200/300?random=4 (Marketing / Intermediate)
            "image": "https://picsum.photos/id/4/300/200", 
            "title": "Digital Marketing Strategy",
            "category": "Business",
            "level": "Intermediate"
        },
        {
            "id": 5,
            // Placeholder URL: /200/300?random=5 (Python / Programming)
            "image": "https://picsum.photos/id/5/300/200", 
            "title": "Python for Absolute Beginners",
            "category": "Programming",
            "level": "Beginner"
        },
        {
            "id": 6,
            // Placeholder URL: /200/300?random=6 (Cloud / IT)
            "image": "https://picsum.photos/id/6/300/200", 
            "title": "Cloud Computing Essentials (AWS)",
            "category": "IT & Software",
            "level": "Intermediate"
        },
        {
            "id": 7,
            // Placeholder URL: /200/300?random=7 (Security / IT)
            "image": "https://picsum.photos/id/7/300/200", 
            "title": "Cybersecurity Fundamentals",
            "category": "IT & Software",
            "level": "Intermediate"
        },
        {
            "id": 8,
            // Placeholder URL: /200/300?random=8 (Mobile / Advanced)
            "image": "https://picsum.photos/id/8/300/200", 
            "title": "React Native Mobile App Development",
            "category": "Programming",
            "level": "Advanced"
        },
        {
            "id": 9,
            // Placeholder URL: /200/300?random=9 (Finance / Beginner)
            "image": "https://picsum.photos/id/9/300/200", 
            "title": "Personal Finance and Budgeting",
            "category": "Business",
            "level": "Beginner"
        },
        {
            "id": 10,
            // Placeholder URL: /200/300?random=10 (Photography / Arts)
            "image": "https://picsum.photos/id/10/300/200", 
            "title": "Mastering Digital Photography",
            "category": "Arts",
            "level": "Intermediate"
        },
        {
            "id": 11,
            // Placeholder URL: /200/300?random=11 (Databases / Data Science)
            "image": "https://picsum.photos/id/11/300/200", 
            "title": "SQL and Database Management",
            "category": "Data Science",
            "level": "Intermediate"
        },
        {
            "id": 12,
            // Placeholder URL: /200/300?random=12 (AI / Advanced)
            "image": "https://picsum.photos/id/12/300/200", 
            "title": "Machine Learning with Python",
            "category": "Data Science",
            "level": "Advanced"
        }
    ];

    // Function to display the courses on the page
    function displayCourses(courseList) {
        if (!courseList || courseList.length === 0) {
            courseGrid.innerHTML = '<p>No courses available at this time.</p>';
            return;
        }
        
        // Clear any existing content
        courseGrid.innerHTML = ''; 

        courseList.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            card.setAttribute('data-course-id', course.id);

            // Create a CSS class based on the level for styling (e.g., level-beginner)
            const levelClass = `level-${course.level.toLowerCase()}`;

            // Dynamically generated HTML content for the course card
            card.innerHTML = `
                <div class="course-image-container">
                    <img src="${course.image}" alt="Image for ${course.title}">
                </div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-meta">
                        <span class="course-category">Category: **${course.category}**</span>
                        <span class="course-level ${levelClass}">Level: **${course.level}**</span>
                    </div>
                    <a href="course-detail.html?id=${course.id}" class="start-course-btn" aria-label="Start ${course.title}">
                        Start Course
                    </a>
                </div>
            `;
            courseGrid.appendChild(card);
        });
    }

    // Initialize display with the local courses array
    displayCourses(courses);
});