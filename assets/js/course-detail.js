const courseDetailsData = [
        {
            "id": 1,
            "bannerImage": "https://picsum.photos/id/100/1200/400", // Web Development Banner
            "title": "Introduction to Web Development",
            "description": "Learn the fundamentals of modern web development, starting with **HTML, CSS, and JavaScript**. This course covers the basics required to build and deploy your first static website, focusing on semantic structure and responsive design principles.",
            "duration": "8 hours",
            "lessons": [
                {"id": 101, "title": "Setup & Tools of the Trade", "duration": "30m"},
                {"id": 102, "title": "HTML5 Structure and Semantics", "duration": "45m"},
                {"id": 103, "title": "CSS Fundamentals: Selectors and Cascading", "duration": "60m"},
                {"id": 104, "title": "Building Responsive Layouts (Flexbox & Grid)", "duration": "75m"},
                {"id": 105, "title": "JavaScript Basics: Variables and Functions", "duration": "60m"},
                {"id": 106, "title": "DOM Manipulation and Event Handling", "duration": "90m"},
                {"id": 107, "title": "Introduction to Version Control (Git)", "duration": "45m"}
            ]
        },
        {
            "id": 2,
            "bannerImage": "https://picsum.photos/id/101/1200/400", // Data Science Banner
            "title": "Advanced Data Structures & Algorithms",
            "description": "Dive deep into the mathematical foundations of computer science. This course focuses on complex data structures like **Heaps, Graphs, and Trees**, and advanced algorithms such as Dynamic Programming and Greedy algorithms, essential for competitive programming.",
            "duration": "15 hours",
            "lessons": [
                {"id": 201, "title": "Complexity Analysis (Big O)", "duration": "90m"},
                {"id": 202, "title": "Advanced Tree Structures (AVL, Red-Black)", "duration": "120m"},
                {"id": 203, "title": "Graph Traversal Algorithms (BFS, DFS)", "duration": "90m"},
                {"id": 204, "title": "Shortest Path Algorithms (Dijkstra, Bellman-Ford)", "duration": "120m"},
                {"id": 205, "title": "Introduction to Dynamic Programming", "duration": "150m"},
                {"id": 206, "title": "String Matching Algorithms", "duration": "90m"}
            ]
        },
        {
            "id": 3,
            "bannerImage": "https://picsum.photos/id/102/1200/400", // Design Banner
            "title": "Fundamentals of UI/UX Design",
            "description": "Master the principles of creating user-friendly and aesthetically pleasing digital interfaces. Topics include **design thinking, user research, wireframing, prototyping**, and visual hierarchy to build effective user experiences.",
            "duration": "7 hours",
            "lessons": [
                {"id": 301, "title": "Introduction to Design Thinking", "duration": "45m"},
                {"id": 302, "title": "Conducting User Research and Personas", "duration": "60m"},
                {"id": 303, "title": "Wireframing and Information Architecture", "duration": "60m"},
                {"id": 304, "title": "Visual Hierarchy and Typography", "duration": "60m"},
                {"id": 305, "title": "Color Theory and Application", "duration": "45m"},
                {"id": 306, "title": "Prototyping with Figma/Sketch", "duration": "90m"}
            ]
        },
        {
            "id": 4,
            "bannerImage": "https://picsum.photos/id/103/1200/400", // Marketing Banner
            "title": "Digital Marketing Strategy",
            "description": "Develop a comprehensive digital marketing plan covering **SEO, SEM, social media marketing, and email campaigns**. Learn to analyze market data, define target audiences, and measure ROI across various digital channels.",
            "duration": "10 hours",
            "lessons": [
                {"id": 401, "title": "Defining Your Target Audience", "duration": "60m"},
                {"id": 402, "title": "Search Engine Optimization (SEO) Deep Dive", "duration": "90m"},
                {"id": 403, "title": "Pay-Per-Click (PPC) and Google Ads", "duration": "90m"},
                {"id": 404, "title": "Social Media Platform Strategies", "duration": "60m"},
                {"id": 405, "title": "Email Marketing Automation", "duration": "75m"},
                {"id": 406, "title": "Content Marketing and Blogging", "duration": "60m"},
                {"id": 407, "title": "Analytics and Reporting (Google Analytics)", "duration": "90m"}
            ]
        },
        {
            "id": 5,
            "bannerImage": "https://picsum.photos/id/104/1200/400", // Python Banner
            "title": "Python for Absolute Beginners",
            "description": "A zero-to-hero course introducing the **Python programming language**. Cover basic syntax, data types, control flow, functions, and object-oriented concepts. Perfect for those with no prior coding experience.",
            "duration": "9 hours",
            "lessons": [
                {"id": 501, "title": "Installing Python and First Code", "duration": "45m"},
                {"id": 502, "title": "Variables, Strings, and Numbers", "duration": "60m"},
                {"id": 503, "title": "Lists, Tuples, and Dictionaries", "duration": "75m"},
                {"id": 504, "title": "Conditional Logic (If/Else) and Loops (For/While)", "duration": "90m"},
                {"id": 505, "title": "Writing and Calling Functions", "duration": "60m"},
                {"id": 506, "title": "File Handling and Modules", "duration": "90m"},
                {"id": 507, "title": "Introduction to Object-Oriented Programming (OOP)", "duration": "90m"}
            ]
        },
        {
            "id": 6,
            "bannerImage": "https://picsum.photos/id/105/1200/400", // Cloud Computing Banner
            "title": "Cloud Computing Essentials (AWS)",
            "description": "An introduction to **Amazon Web Services (AWS)**, covering core services like EC2, S3, and VPC. Understand the concepts of cloud architecture, security models, and the benefits of migrating infrastructure to the cloud.",
            "duration": "11 hours",
            "lessons": [
                {"id": 601, "title": "Cloud Concepts and Benefits", "duration": "60m"},
                {"id": 602, "title": "Introduction to AWS Global Infrastructure", "duration": "75m"},
                {"id": 603, "title": "Compute Services: EC2 and Lambda", "duration": "120m"},
                {"id": 604, "title": "Storage Services: S3 and EBS", "duration": "90m"},
                {"id": 605, "title": "Networking and VPC Basics", "duration": "90m"},
                {"id": 606, "title": "Database Services (RDS and DynamoDB)", "duration": "75m"},
                {"id": 607, "title": "Identity and Access Management (IAM)", "duration": "120m"}
            ]
        },
        {
            "id": 7,
            "bannerImage": "https://picsum.photos/id/106/1200/400", // Cybersecurity Banner
            "title": "Cybersecurity Fundamentals",
            "description": "Explore the basics of protecting systems and networks from digital attacks. Learn about **threat landscapes, common vulnerabilities (Malware, Phishing), encryption methods**, and best practices for securing personal and professional data.",
            "duration": "8 hours",
            "lessons": [
                {"id": 701, "title": "The CIA Triad and Security Principles", "duration": "45m"},
                {"id": 702, "title": "Types of Malware and Defense", "duration": "60m"},
                {"id": 703, "title": "Network Security Basics (Firewalls, VPNs)", "duration": "90m"},
                {"id": 704, "title": "Cryptography and Public Key Infrastructure (PKI)", "duration": "75m"},
                {"id": 705, "title": "Social Engineering and Phishing Awareness", "duration": "45m"},
                {"id": 706, "title": "Incident Response and Recovery", "duration": "60m"},
                {"id": 707, "title": "Authentication Methods (MFA)", "duration": "60m"}
            ]
        },
        {
            "id": 8,
            "bannerImage": "https://picsum.photos/id/107/1200/400", // Mobile Dev Banner
            "title": "React Native Mobile App Development",
            "description": "Learn to build **cross-platform mobile applications for iOS and Android** using JavaScript and the React Native framework. Focus on component lifecycle, state management, and device APIs.",
            "duration": "14 hours",
            "lessons": [
                {"id": 801, "title": "React Native Environment Setup", "duration": "90m"},
                {"id": 802, "title": "Core Components and Styling", "duration": "120m"},
                {"id": 803, "title": "State Management with Hooks (useState, useEffect)", "duration": "150m"},
                {"id": 804, "title": "Navigation: React Navigation Library", "duration": "120m"},
                {"id": 805, "title": "Handling User Input and Forms", "duration": "90m"},
                {"id": 806, "title": "Working with Device APIs (Camera, Location)", "duration": "120m"},
                {"id": 807, "title": "Debugging and Deployment", "duration": "90m"}
            ]
        },
        {
            "id": 9,
            "bannerImage": "https://picsum.photos/id/108/1200/400", // Finance Banner
            "title": "Personal Finance and Budgeting",
            "description": "A practical guide to achieving financial health. Learn to **create effective budgets, manage debt, improve credit scores, and understand basic investment vehicles** like 401(k)s and index funds.",
            "duration": "6 hours",
            "lessons": [
                {"id": 901, "title": "The Power of Financial Literacy", "duration": "30m"},
                {"id": 902, "title": "Creating Your Zero-Based Budget", "duration": "60m"},
                {"id": 903, "title": "Understanding and Managing Debt", "duration": "60m"},
                {"id": 904, "title": "Credit Scores and Reports", "duration": "45m"},
                {"id": 905, "title": "Savings Strategies and Emergency Funds", "duration": "60m"},
                {"id": 906, "title": "Introduction to Retirement Accounts (401k/IRA)", "duration": "75m"}
            ]
        },
        {
            "id": 10,
            "bannerImage": "https://picsum.photos/id/109/1200/400", // Photography Banner
            "title": "Mastering Digital Photography",
            "description": "Take control of your camera and understand the creative process. This course covers the **exposure triangle (Aperture, Shutter Speed, ISO), composition rules**, and post-processing workflow using software like Adobe Lightroom.",
            "duration": "9 hours",
            "lessons": [
                {"id": 1001, "title": "Camera Gear and Setup", "duration": "45m"},
                {"id": 1002, "title": "The Exposure Triangle Explained", "duration": "90m"},
                {"id": 1003, "title": "Composition and Framing Rules", "duration": "75m"},
                {"id": 1004, "title": "Mastering Natural and Artificial Light", "duration": "90m"},
                {"id": 1005, "title": "Introduction to Portrait Photography", "duration": "60m"},
                {"id": 1006, "title": "Post-Processing Workflow in Lightroom", "duration": "90m"},
                {"id": 1007, "title": "Photo Organization and Backup", "duration": "45m"}
            ]
        },
        {
            "id": 11,
            "bannerImage": "https://picsum.photos/id/110/1200/400", // SQL Banner
            "title": "SQL and Database Management",
            "description": "Gain proficiency in **Structured Query Language (SQL)** for managing and querying relational databases. Learn CRUD operations, joins, subqueries, and database design principles for data integrity and performance.",
            "duration": "10 hours",
            "lessons": [
                {"id": 1101, "title": "Database Architecture and RDBMS Basics", "duration": "60m"},
                {"id": 1102, "title": "Basic Queries (SELECT, FROM, WHERE)", "duration": "90m"},
                {"id": 1103, "title": "Data Manipulation (INSERT, UPDATE, DELETE)", "duration": "60m"},
                {"id": 1104, "title": "Understanding and Using Joins", "duration": "120m"},
                {"id": 1105, "title": "Aggregate Functions and Grouping", "duration": "75m"},
                {"id": 1106, "title": "Subqueries and Views", "duration": "90m"},
                {"id": 1107, "title": "Database Normalization Principles", "duration": "90m"}
            ]
        },
        {
            "id": 12,
            "bannerImage": "https://picsum.photos/id/111/1200/400", // AI Banner
            "title": "Machine Learning with Python",
            "description": "An introductory course to **Machine Learning (ML)**, focusing on practical implementation using Python libraries like scikit-learn and pandas. Cover key concepts like supervised learning, model evaluation, and linear regression.",
            "duration": "13 hours",
            "lessons": [
                {"id": 1201, "title": "ML Fundamentals and Python Toolkit Setup", "duration": "90m"},
                {"id": 1202, "title": "Data Preprocessing with Pandas", "duration": "120m"},
                {"id": 1203, "title": "Introduction to Linear Regression", "duration": "120m"},
                {"id": 1204, "title": "Classification Algorithms (Logistic Regression)", "duration": "120m"},
                {"id": 1205, "title": "Model Evaluation Metrics", "duration": "90m"},
                {"id": 1206, "title": "Introduction to Clustering (K-Means)", "duration": "90m"},
                {"id": 1207, "title": "Building Your First Prediction Model", "duration": "90m"}
            ]
        }
    ];


document.addEventListener('DOMContentLoaded', () => {
    // 1. Get Course ID from URL
    const params = new URLSearchParams(window.location.search);
    const courseId = parseInt(params.get('id')); 
    
    // Check if ID is valid
    if (!courseId) {
        document.getElementById('course-detail-container').innerHTML = '<h2>Error: No course ID specified.</h2>';
        return;
    }

    // 2. Find Course Data (assuming courseDetailsData is loaded from courseDetails.js)
    const course = courseDetailsData.find(c => c.id === courseId);
    
    if (!course) {
        document.getElementById('course-detail-container').innerHTML = `<h2>Error: Course with ID ${courseId} not found.</h2>`;
        return;
    }
    
    // 3. Render the Course Details
    renderCourseDetails(course);

    // Initial progress setup (always 0% initially for a new load)
    updateProgress(0); 
});

/**
 * Renders the main structure of the course detail page.
 * @param {object} course - The course data object.
 */
function renderCourseDetails(course) {
    const container = document.getElementById('course-detail-container');

    container.innerHTML = `
        <div class="course-banner">
            <img src="${course.bannerImage}" alt="Banner for ${course.title}">
        </div>

        <div class="course-info-section">
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            <p style="font-style: italic;">Total Duration: ${course.duration}</p>

            <div class="progress-container">
                <h4>Your Progress</h4>
                <div class="progress-bar-shell">
                    <div id="course-progress-bar" class="progress-bar">0%</div>
                </div>
            </div>

            <h3>Course Lessons (${course.lessons.length})</h3>
            <ul id="lesson-list-ul" class="lesson-list">
                </ul>
        </div>
    `;

    renderLessons(course.lessons);
}

/**
 * Renders the individual lesson list items.
 * @param {array} lessons - Array of lesson objects.
 */
function renderLessons(lessons) {
    const ul = document.getElementById('lesson-list-ul');
    if (!ul) return;

    lessons.forEach(lesson => {
        const li = document.createElement('li');
        li.className = 'lesson-item';
        li.innerHTML = `
            <div class="lesson-details">
                <span class="lesson-title">${lesson.title}</span>
                <span class="lesson-duration">(${lesson.duration})</span>
            </div>
            <button><a href="lesson.html? class="start-lesson-btn" data-lesson-id="${lesson.id}">
            Start Lesson
        </a></button>
        `;
        ul.appendChild(li);
    });
}

/**
 * Updates the progress bar visually (Can be called on lesson completion).
 * @param {number} percentage - The completion percentage (0-100).
 */
function updateProgress(percentage) {
    const progressBar = document.getElementById('course-progress-bar');
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
        progressBar.textContent = `${percentage}%`;
        // Optional: Ensure text is readable if percentage is very low
        if (percentage < 10) {
             progressBar.style.color = '#333';
             progressBar.style.paddingRight = '0';
             progressBar.style.paddingLeft = '5px';
        } else {
             progressBar.style.color = 'white';
             progressBar.style.paddingRight = '5px';
             progressBar.style.paddingLeft = '0';
        }
    }
}