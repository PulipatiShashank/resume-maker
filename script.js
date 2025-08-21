// Global variables
let experienceCount = 1;
let educationCount = 1;
let projectCount = 1;

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updatePreview();
});

// Set up all event listeners
function setupEventListeners() {
    // Personal information listeners
    const personalFields = ['fullName', 'email', 'phone', 'location', 'linkedin', 'website', 'summary'];
    personalFields.forEach(field => {
        const element = document.getElementById(field);
        if (element) {
            element.addEventListener('input', updatePreview);
        }
    });

    // Skills listener
    document.getElementById('skills').addEventListener('input', updatePreview);

    // Experience listeners
    setupDynamicListeners('experience');
    
    // Education listeners
    setupDynamicListeners('education');
    
    // Projects listeners
    setupDynamicListeners('projects');

    // Download button
    document.getElementById('downloadBtn').addEventListener('click', downloadPDF);
}

// Set up listeners for dynamic sections
function setupDynamicListeners(section) {
    const container = document.getElementById(`${section}Container`);
    const items = container.querySelectorAll(`.${section}-item`);
    
    items.forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', updatePreview);
            if (input.type === 'checkbox') {
                input.addEventListener('change', handleCurrentJobChange);
            }
        });
    });
}

// Handle "Currently working here" checkbox
function handleCurrentJobChange(e) {
    const item = e.target.closest('.experience-item');
    const endDateInput = item.querySelector('.endDate');
    
    if (e.target.checked) {
        endDateInput.disabled = true;
        endDateInput.value = '';
    } else {
        endDateInput.disabled = false;
    }
    updatePreview();
}

// Add new experience
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = createExperienceItem(experienceCount);
    container.appendChild(newItem);
    experienceCount++;
    setupDynamicListeners('experience');
}

// Remove experience
function removeExperience(index) {
    const item = document.querySelector(`[data-index="${index}"].experience-item`);
    if (item) {
        item.remove();
        updatePreview();
    }
}

// Create experience item HTML
function createExperienceItem(index) {
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.setAttribute('data-index', index);
    div.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="jobTitle" placeholder="Software Engineer">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="company" placeholder="Tech Corp">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Start Date</label>
                <input type="month" class="startDate">
            </div>
            <div class="form-group">
                <label>End Date</label>
                <input type="month" class="endDate">
                <label class="checkbox-label">
                    <input type="checkbox" class="currentJob"> Currently working here
                </label>
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="jobDescription" rows="3" placeholder="• Achieved X by doing Y
• Led a team of Z members..."></textarea>
        </div>
        <button type="button" class="remove-btn" onclick="removeExperience(${index})">Remove</button>
    `;
    return div;
}

// Add new education
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = createEducationItem(educationCount);
    container.appendChild(newItem);
    educationCount++;
    setupDynamicListeners('education');
}

// Remove education
function removeEducation(index) {
    const item = document.querySelector(`[data-index="${index}"].education-item`);
    if (item) {
        item.remove();
        updatePreview();
    }
}

// Create education item HTML
function createEducationItem(index) {
    const div = document.createElement('div');
    div.className = 'education-item';
    div.setAttribute('data-index', index);
    div.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>Degree</label>
                <input type="text" class="degree" placeholder="Bachelor of Science">
            </div>
            <div class="form-group">
                <label>Field of Study</label>
                <input type="text" class="field" placeholder="Computer Science">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Institution</label>
                <input type="text" class="institution" placeholder="University Name">
            </div>
            <div class="form-group">
                <label>Graduation Year</label>
                <input type="number" class="gradYear" min="1950" max="2030" placeholder="2023">
            </div>
        </div>
        <div class="form-group">
            <label>GPA (optional)</label>
            <input type="text" class="gpa" placeholder="3.8/4.0">
        </div>
        <button type="button" class="remove-btn" onclick="removeEducation(${index})">Remove</button>
    `;
    return div;
}

// Add new project
function addProject() {
    const container = document.getElementById('projectsContainer');
    const newItem = createProjectItem(projectCount);
    container.appendChild(newItem);
    projectCount++;
    setupDynamicListeners('projects');
}

// Remove project
function removeProject(index) {
    const item = document.querySelector(`[data-index="${index}"].project-item`);
    if (item) {
        item.remove();
        updatePreview();
    }
}

// Create project item HTML
function createProjectItem(index) {
    const div = document.createElement('div');
    div.className = 'project-item';
    div.setAttribute('data-index', index);
    div.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>Project Name</label>
                <input type="text" class="projectName" placeholder="E-commerce Website">
            </div>
            <div class="form-group">
                <label>Technologies</label>
                <input type="text" class="projectTech" placeholder="React, Node.js, MongoDB">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="projectDescription" rows="2" placeholder="Brief description of the project and your role..."></textarea>
        </div>
        <div class="form-group">
            <label>Link (optional)</label>
            <input type="url" class="projectLink" placeholder="https://github.com/username/project">
        </div>
        <button type="button" class="remove-btn" onclick="removeProject(${index})">Remove</button>
    `;
    return div;
}

// Main update preview function
function updatePreview() {
    updatePersonalInfo();
    updateSummary();
    updateExperience();
    updateEducation();
    updateSkills();
    updateProjects();
}

// Update personal information in preview
function updatePersonalInfo() {
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const linkedin = document.getElementById('linkedin').value;
    const website = document.getElementById('website').value;

    // Update name
    document.getElementById('previewName').textContent = fullName;

    // Update contact info
    const contactInfo = document.getElementById('previewContact');
    let contactItems = [];

    if (email) {
        contactItems.push(`<span class="contact-item"><a href="mailto:${email}">${email}</a></span>`);
    }
    if (phone) {
        contactItems.push(`<span class="contact-item">${phone}</span>`);
    }
    if (location) {
        contactItems.push(`<span class="contact-item">${location}</span>`);
    }
    if (linkedin) {
        contactItems.push(`<span class="contact-item"><a href="${linkedin}" target="_blank">LinkedIn</a></span>`);
    }
    if (website) {
        contactItems.push(`<span class="contact-item"><a href="${website}" target="_blank">Portfolio</a></span>`);
    }

    contactInfo.innerHTML = contactItems.join('');
}

// Update professional summary
function updateSummary() {
    const summary = document.getElementById('summary').value;
    const summarySection = document.getElementById('previewSummarySection');
    const summaryElement = document.getElementById('previewSummary');

    if (summary.trim()) {
        summaryElement.textContent = summary;
        summarySection.style.display = 'block';
    } else {
        summarySection.style.display = 'none';
    }
}

// Update work experience
function updateExperience() {
    const experienceItems = document.querySelectorAll('.experience-item');
    const experienceSection = document.getElementById('previewExperienceSection');
    const experienceContainer = document.getElementById('previewExperience');

    let hasExperience = false;
    let experienceHTML = '';

    experienceItems.forEach(item => {
        const jobTitle = item.querySelector('.jobTitle').value;
        const company = item.querySelector('.company').value;
        const startDate = item.querySelector('.startDate').value;
        const endDate = item.querySelector('.endDate').value;
        const currentJob = item.querySelector('.currentJob').checked;
        const description = item.querySelector('.jobDescription').value;

        if (jobTitle || company) {
            hasExperience = true;
            const dateRange = formatDateRange(startDate, endDate, currentJob);
            
            experienceHTML += `
                <div class="experience-preview">
                    <div class="job-header">
                        <div>
                            <div class="job-title">${jobTitle || 'Job Title'}</div>
                            <div class="company-name">${company || 'Company Name'}</div>
                        </div>
                        <div class="date-range">${dateRange}</div>
                    </div>
                    ${description ? `<div class="job-description">${description}</div>` : ''}
                </div>
            `;
        }
    });

    if (hasExperience) {
        experienceContainer.innerHTML = experienceHTML;
        experienceSection.style.display = 'block';
    } else {
        experienceSection.style.display = 'none';
    }
}

// Update education
function updateEducation() {
    const educationItems = document.querySelectorAll('.education-item');
    const educationSection = document.getElementById('previewEducationSection');
    const educationContainer = document.getElementById('previewEducation');

    let hasEducation = false;
    let educationHTML = '';

    educationItems.forEach(item => {
        const degree = item.querySelector('.degree').value;
        const field = item.querySelector('.field').value;
        const institution = item.querySelector('.institution').value;
        const gradYear = item.querySelector('.gradYear').value;
        const gpa = item.querySelector('.gpa').value;

        if (degree || institution) {
            hasEducation = true;
            
            educationHTML += `
                <div class="education-preview">
                    <div class="education-header">
                        <div>
                            <div class="degree-title">${degree}${field ? ` in ${field}` : ''}</div>
                            <div class="institution-name">${institution}</div>
                        </div>
                        <div class="date-range">${gradYear || 'Year'}</div>
                    </div>
                    ${gpa ? `<div style="font-size: 0.9rem; color: #666; margin-top: 5px;">GPA: ${gpa}</div>` : ''}
                </div>
            `;
        }
    });

    if (hasEducation) {
        educationContainer.innerHTML = educationHTML;
        educationSection.style.display = 'block';
    } else {
        educationSection.style.display = 'none';
    }
}

// Update skills
function updateSkills() {
    const skillsText = document.getElementById('skills').value;
    const skillsSection = document.getElementById('previewSkillsSection');
    const skillsContainer = document.getElementById('previewSkills');

    if (skillsText.trim()) {
        const skills = skillsText.split(',').map(skill => skill.trim()).filter(skill => skill);
        const skillsHTML = skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
        
        skillsContainer.innerHTML = `<div class="skills-container">${skillsHTML}</div>`;
        skillsSection.style.display = 'block';
    } else {
        skillsSection.style.display = 'none';
    }
}

// Update projects
function updateProjects() {
    const projectItems = document.querySelectorAll('.project-item');
    const projectsSection = document.getElementById('previewProjectsSection');
    const projectsContainer = document.getElementById('previewProjects');

    let hasProjects = false;
    let projectsHTML = '';

    projectItems.forEach(item => {
        const projectName = item.querySelector('.projectName').value;
        const projectTech = item.querySelector('.projectTech').value;
        const projectDescription = item.querySelector('.projectDescription').value;
        const projectLink = item.querySelector('.projectLink').value;

        if (projectName || projectDescription) {
            hasProjects = true;
            
            projectsHTML += `
                <div class="project-preview">
                    <div class="project-header">
                        <div>
                            <div class="project-title">${projectName || 'Project Name'}</div>
                            ${projectTech ? `<div class="project-tech">${projectTech}</div>` : ''}
                        </div>
                    </div>
                    ${projectDescription ? `<div class="project-description">${projectDescription}</div>` : ''}
                    ${projectLink ? `<div class="project-link"><a href="${projectLink}" target="_blank">${projectLink}</a></div>` : ''}
                </div>
            `;
        }
    });

    if (hasProjects) {
        projectsContainer.innerHTML = projectsHTML;
        projectsSection.style.display = 'block';
    } else {
        projectsSection.style.display = 'none';
    }
}

// Format date range for display
function formatDateRange(startDate, endDate, isCurrent) {
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const date = new Date(dateStr + '-01');
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    };

    const start = formatDate(startDate);
    const end = isCurrent ? 'Present' : formatDate(endDate);

    if (start && end) {
        return `${start} - ${end}`;
    } else if (start) {
        return start;
    } else if (end && end !== 'Present') {
        return end;
    } else {
        return '';
    }
}

// Create clean HTML structure for PDF
function createPDFContent() {
    // Get all form data
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const linkedin = document.getElementById('linkedin').value;
    const website = document.getElementById('website').value;
    const summary = document.getElementById('summary').value;
    const skills = document.getElementById('skills').value;

    // Build contact info
    let contactHTML = '';
    if (email) contactHTML += '<span style="color: #000; margin-right: 20px;">Email: ' + email + '</span>';
    if (phone) contactHTML += '<span style="color: #000; margin-right: 20px;">Phone: ' + phone + '</span>';
    if (location) contactHTML += '<span style="color: #000; margin-right: 20px;">Location: ' + location + '</span>';
    if (linkedin) contactHTML += '<span style="color: #000; margin-right: 20px;">LinkedIn: LinkedIn</span>';
    if (website) contactHTML += '<span style="color: #000; margin-right: 20px;">Website: Portfolio</span>';

    // Build experience section
    let experienceHTML = '';
    const experienceItems = document.querySelectorAll('.experience-item');
    experienceItems.forEach(item => {
        const jobTitle = item.querySelector('.jobTitle').value;
        const company = item.querySelector('.company').value;
        const startDate = item.querySelector('.startDate').value;
        const endDate = item.querySelector('.endDate').value;
        const currentJob = item.querySelector('.currentJob').checked;
        const description = item.querySelector('.jobDescription').value;
        
        if (jobTitle || company) {
            // Format date range locally
            let dateRange = '';
            if (startDate || endDate) {
                const formatDate = (dateStr) => {
                    if (!dateStr) return '';
                    const date = new Date(dateStr + '-01');
                    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
                };
                const start = formatDate(startDate);
                const end = currentJob ? 'Present' : formatDate(endDate);
                if (start && end) {
                    dateRange = start + ' - ' + end;
                } else if (start) {
                    dateRange = start;
                }
            }
            
            experienceHTML += 
                '<div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #ddd;">' +
                    '<div style="display: flex; justify-content: space-between; margin-bottom: 5px;">' +
                        '<div>' +
                            '<div style="font-weight: bold; color: #000; font-size: 14px;">' + (jobTitle || 'Job Title') + '</div>' +
                            '<div style="color: #000; font-size: 12px;">' + (company || 'Company') + '</div>' +
                        '</div>' +
                        '<div style="color: #000; font-size: 12px; font-style: italic;">' + dateRange + '</div>' +
                    '</div>' +
                    (description ? '<div style="color: #000; font-size: 11px; margin-top: 5px;">' + description.replace(/\n/g, '<br>') + '</div>' : '') +
                '</div>';
        }
    });

    // Build education section
    let educationHTML = '';
    const educationItems = document.querySelectorAll('.education-item');
    educationItems.forEach(item => {
        const degree = item.querySelector('.degree').value;
        const field = item.querySelector('.field').value;
        const institution = item.querySelector('.institution').value;
        const gradYear = item.querySelector('.gradYear').value;
        const gpa = item.querySelector('.gpa').value;
        
        if (degree || institution) {
            const degreeText = degree + (field ? ' in ' + field : '');
            educationHTML += 
                '<div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #ddd;">' +
                    '<div style="display: flex; justify-content: space-between; margin-bottom: 5px;">' +
                        '<div>' +
                            '<div style="font-weight: bold; color: #000; font-size: 14px;">' + (degreeText || 'Degree') + '</div>' +
                            '<div style="color: #000; font-size: 12px;">' + (institution || 'Institution') + '</div>' +
                        '</div>' +
                        '<div style="color: #000; font-size: 12px;">' + (gradYear || '') + '</div>' +
                    '</div>' +
                    (gpa ? '<div style="color: #000; font-size: 11px;">GPA: ' + gpa + '</div>' : '') +
                '</div>';
        }
    });

    // Build skills section
    let skillsHTML = '';
    if (skills.trim()) {
        const skillsList = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
        skillsHTML = skillsList.map(skill => 
            '<span style="background: #f5f5f5; color: #000; padding: 3px 8px; border-radius: 12px; font-size: 11px; margin-right: 8px; margin-bottom: 5px; display: inline-block; border: 1px solid #ccc;">' + skill + '</span>'
        ).join('');
    }

    // Build projects section
    let projectsHTML = '';
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        const projectName = item.querySelector('.projectName').value;
        const projectTech = item.querySelector('.projectTech').value;
        const projectDescription = item.querySelector('.projectDescription').value;
        const projectLink = item.querySelector('.projectLink').value;
        
        if (projectName || projectDescription) {
            projectsHTML += 
                '<div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #ddd;">' +
                    '<div style="font-weight: bold; color: #000; font-size: 14px;">' + (projectName || 'Project Name') + '</div>' +
                    (projectTech ? '<div style="color: #000; font-size: 12px; margin-bottom: 3px;">' + projectTech + '</div>' : '') +
                    (projectDescription ? '<div style="color: #000; font-size: 11px; margin-top: 5px;">' + projectDescription.replace(/\n/g, '<br>') + '</div>' : '') +
                    (projectLink ? '<div style="color: #000; font-size: 11px; margin-top: 3px;">' + projectLink + '</div>' : '') +
                '</div>';
        }
    });

    // Create complete HTML
    let html = '<div style="font-family: Arial, sans-serif; color: #000; background: #fff; padding: 20px; line-height: 1.4;">';
    
    // Header
    html += '<div style="text-align: center; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 2px solid #000;">';
    html += '<h1 style="color: #000; font-size: 24px; margin-bottom: 8px; font-weight: bold;">' + fullName + '</h1>';
    html += '<div style="color: #000; font-size: 12px;">' + contactHTML + '</div>';
    html += '</div>';
    
    // Summary
    if (summary) {
        html += '<div style="margin-bottom: 20px;">';
        html += '<h3 style="color: #000; font-size: 16px; font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #000; padding-bottom: 3px;">Professional Summary</h3>';
        html += '<p style="color: #000; font-size: 11px; margin: 0;">' + summary + '</p>';
        html += '</div>';
    }
    
    // Experience
    if (experienceHTML) {
        html += '<div style="margin-bottom: 20px;">';
        html += '<h3 style="color: #000; font-size: 16px; font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #000; padding-bottom: 3px;">Work Experience</h3>';
        html += experienceHTML;
        html += '</div>';
    }
    
    // Education
    if (educationHTML) {
        html += '<div style="margin-bottom: 20px;">';
        html += '<h3 style="color: #000; font-size: 16px; font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #000; padding-bottom: 3px;">Education</h3>';
        html += educationHTML;
        html += '</div>';
    }
    
    // Skills
    if (skillsHTML) {
        html += '<div style="margin-bottom: 20px;">';
        html += '<h3 style="color: #000; font-size: 16px; font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #000; padding-bottom: 3px;">Skills</h3>';
        html += '<div>' + skillsHTML + '</div>';
        html += '</div>';
    }
    
    // Projects
    if (projectsHTML) {
        html += '<div style="margin-bottom: 20px;">';
        html += '<h3 style="color: #000; font-size: 16px; font-weight: bold; margin-bottom: 8px; border-bottom: 1px solid #000; padding-bottom: 3px;">Projects</h3>';
        html += projectsHTML;
        html += '</div>';
    }
    
    html += '</div>';
    return html;
}

// Download PDF functionality - COMPLETELY NEW APPROACH
function downloadPDF() {
    const downloadBtn = document.getElementById('downloadBtn');
    
    // Show loading state
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = 'Generating PDF...';
    downloadBtn.disabled = true;

    // Create a temporary div with clean HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = createPDFContent();
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    tempDiv.style.top = '0';
    document.body.appendChild(tempDiv);
    
    // Get user's name for filename
    const userName = document.getElementById('fullName').value || 'Resume';
    const filename = `${userName.replace(/\s+/g, '_')}_Resume.pdf`;

    const opt = {
        margin: [15, 15, 15, 15],
        filename: filename,
        image: { 
            type: 'jpeg', 
            quality: 1.0 
        },
        html2canvas: { 
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff'
        },
        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait'
        }
    };

    // Generate PDF from the clean HTML
    html2pdf().set(opt).from(tempDiv.firstChild).save().then(() => {
        // Remove temporary div
        document.body.removeChild(tempDiv);
        
        // Reset button state
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
    }).catch((error) => {
        console.error('Error generating PDF:', error);
        
        // Remove temporary div
        if (document.body.contains(tempDiv)) {
            document.body.removeChild(tempDiv);
        }
        
        downloadBtn.innerHTML = 'Error - Try Again';
        downloadBtn.disabled = false;
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
        }, 2000);
    });
}

// Utility function to debounce input events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add debounced update for better performance
const debouncedUpdate = debounce(updatePreview, 300);

// Replace immediate update calls with debounced ones for input events
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updatePreview(); // Initial load

    // Override input listeners with debounced version
    const allInputs = document.querySelectorAll('input, textarea');
    allInputs.forEach(input => {
        if (input.type !== 'checkbox') {
            input.addEventListener('input', debouncedUpdate);
        }
    });
}); 