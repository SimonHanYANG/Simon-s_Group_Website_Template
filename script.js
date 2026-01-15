// Page state management
let currentPage = 'home';
let carouselStates = {
    projects: { currentIndex: 0, itemsPerPage: 5 },
    awards: { currentIndex: 0, itemsPerPage: 5 },
    services: { currentIndex: 0, itemsPerPage: 5 },
    preprints: { currentIndex: 0, itemsPerPage: 10 },
    publications: { currentIndex: 0, itemsPerPage: 10 },
    courses: { currentIndex: 0, itemsPerPage: 10 },
    tutorials: { currentIndex: 0, itemsPerPage: 5 }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    loadPage('home');
    setupProfileImage();
});

// Setup navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Load page content
            loadPage(page);
        });
    });
    
    // Set home as active by default
    document.querySelector('.nav-link[data-page="home"]').classList.add('active');
}

// Load page content - 更新 teaching case
function loadPage(page) {
    currentPage = page;
    const mainContent = document.getElementById('mainContent');
    
    // Reset carousel states when changing pages
    carouselStates = {
        projects: { currentIndex: 0, itemsPerPage: 5 },
        awards: { currentIndex: 0, itemsPerPage: 5 },
        services: { currentIndex: 0, itemsPerPage: 5 },
        preprints: { currentIndex: 0, itemsPerPage: 10 },
        publications: { currentIndex: 0, itemsPerPage: 10 },
        courses: { currentIndex: 0, itemsPerPage: 10 },
        tutorials: { currentIndex: 0, itemsPerPage: 5 }
    };
    
    switch(page) {
        case 'home':
            mainContent.innerHTML = generateHomePage();
            setupCarousels();
            break;
        case 'group':
            mainContent.innerHTML = generateGroupPage();
            break;
        case 'publications':
            mainContent.innerHTML = generatePublicationsPage();
            setupPublicationsCarousels();
            break;
        case 'teaching':
            mainContent.innerHTML = generateTeachingPage();
            setupTeachingCarousels();
            break;
    }
}

// Setup teaching carousels
function setupTeachingCarousels() {
    updateCarousel('courses');
    updateCarousel('tutorials');
}

// Setup publications carousels
function setupPublicationsCarousels() {
    updateCarousel('preprints');
    updateCarousel('publications');
}


// Generate Home Page
function generateHomePage() {
    return `
        <!-- Introduction -->
        <section class="intro-section">
            <p>${siteData.introduction.main}</p>
            <p class="highlight-text">${siteData.introduction.highlight}</p>
        </section>

        <!-- Recent Projects -->
        <section class="section-block">
            <div class="section-header">
                <h2 class="section-title">Recent Projects</h2>
                <div class="carousel-controls">
                    <button class="carousel-btn" onclick="previousPage('projects')">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-btn" onclick="nextPage('projects')">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
            <div class="carousel-container">
                <div class="project-list carousel-content" id="projectsCarousel"></div>
            </div>
            <div class="page-indicator" id="projectsIndicator"></div>
        </section>

        <!-- Selected Awards/Honors -->
        <section class="section-block">
            <div class="section-header">
                <h2 class="section-title">Selected Awards/Honors</h2>
                <div class="carousel-controls">
                    <button class="carousel-btn" onclick="previousPage('awards')">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-btn" onclick="nextPage('awards')">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
            <div class="carousel-container">
                <ul class="awards-list carousel-content" id="awardsCarousel"></ul>
            </div>
            <div class="page-indicator" id="awardsIndicator"></div>
        </section>

        <!-- Recent Service -->
        <section class="section-block">
            <div class="section-header">
                <h2 class="section-title">Recent Service</h2>
                <div class="carousel-controls">
                    <button class="carousel-btn" onclick="previousPage('services')">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-btn" onclick="nextPage('services')">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
            <div class="carousel-container">
                <ul class="service-list carousel-content" id="servicesCarousel"></ul>
            </div>
            <div class="page-indicator" id="servicesIndicator"></div>
        </section>
    `;
}

// Generate Group Page
function generateGroupPage() {
    const labDesc = groupData.labDescription;
    
    // Generate current members HTML
    const currentMembersHTML = groupData.currentMembers.map(member => {
        const coadvisedHTML = member.coadvised 
            ? `<div class="member-coadvised">${member.coadvised}</div>` 
            : '';
        
        return `
            <div class="team-member">
                <div class="member-photo">
                    <img src="${member.photo}" alt="${member.name}" onerror="handleMemberPhotoError(this, '${member.name}')">
                </div>
                <div class="member-name">${member.name}</div>
                <div class="member-role">${member.role}</div>
                ${coadvisedHTML}
            </div>
        `;
    }).join('');

    // Generate alumni HTML
    const alumniHTML = groupData.alumni.map(alum => {
        const coadvisedText = alum.coadvised ? `, ${alum.coadvised}` : '';
        
        return `
            <div class="alumni-item">
                <span class="alumni-name">${alum.name}</span>
                <span class="alumni-degree">(${alum.degree}${coadvisedText})</span>
                <span class="alumni-arrow">→</span>
                <span class="alumni-position">${alum.position}</span>
            </div>
        `;
    }).join('');

    return `
        <!-- Lab Description -->
        <section class="lab-description">
            <h2 class="lab-title">${labDesc.title}</h2>
            <p class="lab-content">${labDesc.content}</p>
            <p class="lab-content">${labDesc.mission}</p>
        </section>

        <!-- Current Postdocs and PhDs -->
        <section class="section-block">
            <h2 class="section-title">Current Postdocs and PhDs</h2>
            <div class="team-grid">
                ${currentMembersHTML}
            </div>
        </section>

        <!-- Alumni -->
        <section class="section-block">
            <h2 class="section-title">Alumni</h2>
            <div class="alumni-list">
                ${alumniHTML}
            </div>
        </section>
    `;
}

// Handle member photo errors
function handleMemberPhotoError(img, memberName) {
    img.style.display = 'none';
    const placeholder = document.createElement('div');
    placeholder.style.width = '100%';
    placeholder.style.height = '100%';
    placeholder.style.backgroundColor = 'var(--primary-color)';
    placeholder.style.display = 'flex';
    placeholder.style.alignItems = 'center';
    placeholder.style.justifyContent = 'center';
    placeholder.style.color = 'white';
    placeholder.style.fontSize = '36px';
    placeholder.style.fontWeight = 'bold';
    
    // Get initials from name
    const initials = memberName.split(' ').map(n => n[0]).join('');
    placeholder.textContent = initials;
    
    img.parentElement.appendChild(placeholder);
}

// Generate Publications Page
function generatePublicationsPage() {
    return `
        <div class="publications-container">
            <!-- Recent Preprints Section -->
            <section class="publications-section">
                <div class="publications-header">
                    <h2 class="publications-title">Recent Preprints</h2>
                    <div class="publications-meta">
                        <div class="carousel-controls publications-carousel-controls">
                            <button class="carousel-btn" onclick="previousPage('preprints')">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <button class="carousel-btn" onclick="nextPage('preprints')">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="carousel-container">
                    <div class="publication-list carousel-content" id="preprintsCarousel"></div>
                </div>
                <div class="publications-page-indicator" id="preprintsIndicator"></div>
            </section>

            <!-- Publications Section -->
            <section class="publications-section">
                <div class="publications-header">
                    <h2 class="publications-title">Publications (Google Scholar)</h2>
                    <div class="publications-meta">
                        <a href="#" class="publications-link">[Show Selected]</a>
                        <a href="#" class="publications-link">[Show All]</a>
                        <div class="carousel-controls publications-carousel-controls">
                            <button class="carousel-btn" onclick="previousPage('publications')">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <button class="carousel-btn" onclick="nextPage('publications')">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="carousel-container">
                    <div class="publication-list carousel-content" id="publicationsCarousel"></div>
                </div>
                <div class="publications-page-indicator" id="publicationsIndicator"></div>
            </section>
        </div>
    `;
}

// Generate Teaching Page
function generateTeachingPage() {
    return `
        <div class="teaching-container">
            <!-- Courses Section -->
            <section class="teaching-section">
                <div class="teaching-header">
                    <h2 class="teaching-title">Courses</h2>
                    <div class="carousel-controls teaching-carousel-controls">
                        <button class="carousel-btn" onclick="previousPage('courses')">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="carousel-btn" onclick="nextPage('courses')">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
                <div class="carousel-container">
                    <div class="course-list carousel-content" id="coursesCarousel"></div>
                </div>
                <div class="teaching-page-indicator" id="coursesIndicator"></div>
            </section>

            <!-- Tutorials Section -->
            <section class="teaching-section">
                <div class="teaching-header">
                    <h2 class="teaching-title">Tutorials</h2>
                    <div class="carousel-controls teaching-carousel-controls">
                        <button class="carousel-btn" onclick="previousPage('tutorials')">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="carousel-btn" onclick="nextPage('tutorials')">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
                <div class="carousel-container">
                    <div class="tutorial-list carousel-content" id="tutorialsCarousel"></div>
                </div>
                <div class="teaching-page-indicator" id="tutorialsIndicator"></div>
            </section>
        </div>
    `;
}

// Setup carousels
function setupCarousels() {
    updateCarousel('projects');
    updateCarousel('awards');
    updateCarousel('services');
}

// Update carousel content
function updateCarousel(type) {
    const state = carouselStates[type];
    const startIndex = state.currentIndex * state.itemsPerPage;
    const endIndex = startIndex + state.itemsPerPage;
    
    switch(type) {
        case 'projects':
            updateProjectsCarousel(startIndex, endIndex);
            break;
        case 'awards':
            updateAwardsCarousel(startIndex, endIndex);
            break;
        case 'services':
            updateServicesCarousel(startIndex, endIndex);
            break;
        case 'preprints':
            updatePreprintsCarousel(startIndex, endIndex);
            break;
        case 'publications':
            updatePublicationsCarousel(startIndex, endIndex);
            break;
        case 'courses':
            updateCoursesCarousel(startIndex, endIndex);
            break;
        case 'tutorials':
            updateTutorialsCarousel(startIndex, endIndex);
            break;
    }
    
    updatePageIndicator(type);
}

// Update projects carousel
function updateProjectsCarousel(start, end) {
    const container = document.getElementById('projectsCarousel');
    const items = siteData.recentProjects.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(project => {
            const linksHTML = project.links.map(link => 
                `<a href="${link.url}" class="project-link">${link.text}</a>`
            ).join(', ');
            
            return `
                <div class="project-item">
                    <span class="project-category">${project.category}</span>
                    ${linksHTML}
                </div>
            `;
        }).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update awards carousel
function updateAwardsCarousel(start, end) {
    const container = document.getElementById('awardsCarousel');
    const items = siteData.awards.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(award => 
            `<li class="award-item">${award}</li>`
        ).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update services carousel
function updateServicesCarousel(start, end) {
    const container = document.getElementById('servicesCarousel');
    const items = siteData.services.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(service => 
            `<li class="service-item">${service}</li>`
        ).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update preprints carousel
function updatePreprintsCarousel(start, end) {
    const container = document.getElementById('preprintsCarousel');
    const items = publicationsData.recentPreprints.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(pub => {
            const linksHTML = pub.links.map(link => 
                `<a href="${link.url}" class="pub-link">[${link.type}]</a>`
            ).join('');
            
            return `
                <div class="publication-item">
                    <div class="publication-title">${pub.title}</div>
                    <div class="publication-authors">${pub.authors}</div>
                    <div class="publication-footer">
                        <div class="publication-venue">${pub.venue}</div>
                        <div class="publication-links">${linksHTML}</div>
                    </div>
                </div>
            `;
        }).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update publications carousel
function updatePublicationsCarousel(start, end) {
    const container = document.getElementById('publicationsCarousel');
    const items = publicationsData.publications.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(pub => {
            const linksHTML = pub.links.map(link => 
                `<a href="${link.url}" class="pub-link">[${link.type}]</a>`
            ).join('');
            
            return `
                <div class="publication-item">
                    <div class="publication-title">${pub.title}</div>
                    <div class="publication-authors">${pub.authors}</div>
                    <div class="publication-footer">
                        <div class="publication-venue">${pub.venue}</div>
                        <div class="publication-links">${linksHTML}</div>
                    </div>
                </div>
            `;
        }).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update courses carousel
function updateCoursesCarousel(start, end) {
    const container = document.getElementById('coursesCarousel');
    const items = teachingData.courses.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(course => {
            return `
                <div class="course-item">
                    <div class="course-title-line">
                        <span class="course-code">${course.code}:</span> ${course.title}
                    </div>
                    <div class="course-details">
                        <span class="course-institution">${course.institution}:</span> 
                        <span class="course-term">${course.term}</span>
                    </div>
                </div>
            `;
        }).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update tutorials carousel
function updateTutorialsCarousel(start, end) {
    const container = document.getElementById('tutorialsCarousel');
    const items = teachingData.tutorials.slice(start, end);
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = items.map(tutorial => {
            const linksHTML = tutorial.links.map(link => 
                `<a href="${link.url}" class="tutorial-link">[${link.type}]</a>`
            ).join('');
            
            return `
                <div class="tutorial-item">
                    <div class="tutorial-title">${tutorial.title}</div>
                    <div class="tutorial-details">
                        <div class="tutorial-info">
                            <span class="tutorial-venue">at ${tutorial.venue}</span> 
                            <span class="tutorial-instructors">[${tutorial.instructors}]</span>
                        </div>
                        <div class="tutorial-links">${linksHTML}</div>
                    </div>
                </div>
            `;
        }).join('');
        container.style.opacity = '1';
    }, 200);
}

// Update page indicator - 添加新的类型处理
function updatePageIndicator(type) {
    const state = carouselStates[type];
    let totalItems;
    
    switch(type) {
        case 'projects':
            totalItems = siteData.recentProjects.length;
            break;
        case 'awards':
            totalItems = siteData.awards.length;
            break;
        case 'services':
            totalItems = siteData.services.length;
            break;
        case 'preprints':
            totalItems = publicationsData.recentPreprints.length;
            break;
        case 'publications':
            totalItems = publicationsData.publications.length;
            break;
        case 'courses':
            totalItems = teachingData.courses.length;
            break;
        case 'tutorials':
            totalItems = teachingData.tutorials.length;
            break;
    }
    
    const totalPages = Math.ceil(totalItems / state.itemsPerPage);
    const currentPage = state.currentIndex + 1;
    
    const indicator = document.getElementById(`${type}Indicator`);
    if (indicator) {
        indicator.textContent = `Page ${currentPage} of ${totalPages}`;
    }
}

// Navigation functions - 更新以支持新类型
function nextPage(type) {
    const state = carouselStates[type];
    let totalItems;
    
    switch(type) {
        case 'projects':
            totalItems = siteData.recentProjects.length;
            break;
        case 'awards':
            totalItems = siteData.awards.length;
            break;
        case 'services':
            totalItems = siteData.services.length;
            break;
        case 'preprints':
            totalItems = publicationsData.recentPreprints.length;
            break;
        case 'publications':
            totalItems = publicationsData.publications.length;
            break;
        case 'courses':
            totalItems = teachingData.courses.length;
            break;
        case 'tutorials':
            totalItems = teachingData.tutorials.length;
            break;
    }
    
    const totalPages = Math.ceil(totalItems / state.itemsPerPage);
    
    if (state.currentIndex < totalPages - 1) {
        state.currentIndex++;
        updateCarousel(type);
    }
}

function previousPage(type) {
    const state = carouselStates[type];
    
    if (state.currentIndex > 0) {
        state.currentIndex--;
        updateCarousel(type);
    }
}

// Profile image setup
function setupProfileImage() {
    const profileImage = document.getElementById('profileImage');
    profileImage.onerror = function() {
        this.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.style.width = '100%';
        placeholder.style.height = '100%';
        placeholder.style.backgroundColor = 'var(--primary-color)';
        placeholder.style.display = 'flex';
        placeholder.style.alignItems = 'center';
        placeholder.style.justifyContent = 'center';
        placeholder.style.color = 'white';
        placeholder.style.fontSize = '48px';
        placeholder.style.fontWeight = 'bold';
        placeholder.textContent = 'DY';
        this.parentElement.appendChild(placeholder);
    };
}

// Smooth scroll enhancement
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const nav = document.querySelector('.nav-menu');
    
    if (scrollPosition > 100) {
        nav.style.boxShadow = '0 2px 10px rgba(216, 96, 24, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
});