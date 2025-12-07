/**
 * Renders the individual lesson list items.
 * Reworked to:
 * 1. Calculate and update course progress.
 * 2. Properly link to lesson.html with both courseId and lessonId.
 * 3. Display a checkmark/status for completed lessons.
 * 4. Improve button UI/structure.
 * * @param {number} courseId - The ID of the current course (needed for progress checking).
 * @param {array} lessons - Array of lesson objects.
 */
function renderLessons(courseId, lessons) {
    const ul = document.getElementById('lesson-list-ul');
    if (!ul) return;

    ul.innerHTML = ''; // Clear the list before rendering

    const totalLessons = lessons.length;
    let completedCount = 0;

    lessons.forEach(lesson => {
        // NOTE: isLessonCompleted function must be defined globally
        const isCompleted = isLessonCompleted(courseId, lesson.id); 
        if (isCompleted) {
            completedCount++;
        }

        const li = document.createElement('li');
        li.className = 'lesson-item';
        
        // --- Improved UI Structure using CSS classes (assumed) ---
        li.innerHTML = `
            <div class="lesson-details">
                <span class="lesson-status-icon">
                    ${isCompleted ? '✅' : '▶️'}
                </span>
                <span class="lesson-title">${lesson.title}</span>
                <span class="lesson-duration">(${lesson.duration})</span>
            </div>
            
            <a href="lesson.html?courseId=${courseId}&lessonId=${lesson.id}" 
               class="start-lesson-btn ${isCompleted ? 'btn-review' : 'btn-start'}">
                ${isCompleted ? 'Review' : 'Start Lesson'}
            </a>
        `;
        // --------------------------------------------------------
        
        ul.appendChild(li);
    });

    // Calculate and update progress bar
    const progressPercentage = totalLessons > 0 ? Math.floor((completedCount / totalLessons) * 100) : 0;
    // NOTE: updateProgress function must be defined globally
    updateProgress(progressPercentage); 
}

// --- You must also update the call in DOMContentLoaded and renderCourseDetails ---
// In document.addEventListener('DOMContentLoaded', ...):

// ... inside the main logic block after finding the course:
const course = courseDetailsData.find(c => c.id === courseId);
// ...
renderCourseDetails(course); // This will now call the new renderLessons(course.id, course.lessons)

// Reworked renderCourseDetails (must pass course.id to renderLessons)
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

    // FIX: Pass the course ID here!
    renderLessons(course.id, course.lessons); 
}