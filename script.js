// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadParticipants();
    setupFormSubmission();
    initializeLanguagePicker();
});

// Language translations
const translations = {
    en: {
        home: 'Home',
        courses: 'Courses',
        register: 'Register',
        participants: 'Participants',
        info: 'Info',
        raceTitle: 'Prenj Sky 2027',
        mountainTrail: 'Mountain Trail Race at Prenj',
        location: '📍 Rujiste → Mostar',
        date: '📅 17 July 2027',
        registrationOpens: '🔓 Registration Opens January 1',
        registerNow: 'Register Now',
        raceCourses: 'Race Courses',
        greenCourse: 'Green Course',
        yellowCourse: 'Yellow Course',
        blueCourse: 'Blue Course',
        greenDescription: 'Perfect for trail running beginners and family participation. Scenic routes through the Prenj mountain foothills with well-marked paths and clear navigation. Support stations at regular intervals throughout the course.',
        yellowDescription: 'A challenging course for experienced trail runners. Technical terrain with varied elevation changes, stunning mountain views throughout the course, and multiple aid stations and checkpoint support along the way.',
        blueDescription: 'The ultimate challenge for experienced mountain runners. Alpine terrain with extreme elevation gain, high altitude sections with breathtaking vistas, and comprehensive support network along the entire route for safety.',
        earlyBird: 'Early bird · to 30 Mar',
        regular: 'Regular · 31 Mar+',
        buyEntryFee: 'Buy entry fee',
        courseDetails: 'Course details',
        km: 'KM',
        footer: '© 2027 Prenj Sky Mountain Race'
    },
    bs: {
        home: 'Početna',
        courses: 'Trkačke staze',
        register: 'Registracija',
        participants: 'Učesnici',
        info: 'Info',
        raceTitle: 'Prenj Sky 2027',
        mountainTrail: 'Planinska trkačka utrka na Prenj',
        location: '📍 Rujiste → Mostar',
        date: '📅 17. jula 2027',
        registrationOpens: '🔓 Registracija počinje 1. januara',
        registerNow: 'Registruj se sada',
        raceCourses: 'Trkačke staze',
        greenCourse: 'Zelena staza',
        yellowCourse: 'Žuta staza',
        blueCourse: 'Plava staza',
        greenDescription: 'Savršena za početnike i porodičnu participation. Scenski putevi kroz prednogore planine Prenj sa dobro označenim stazama i jasnom navigacijom. Stanice za podršku na redovnim intervalima tokom trkačke staze.',
        yellowDescription: 'Izazovna staza za iskusne trkače. Tehnički teren sa različitim visinama, fantastičnim planinama kroz vjetar, sa nekoliko stanica za pomoć i kontrolnih punktova.',
        blueDescription: 'Ultimativni izazov za iskusne planinare. Alpski teren sa ekstremnim nagibom, sekcije na velikom uzmaču sa zadivljujućim pogledima i komprehenzivnom mrežom podrške duž cijele rute.',
        earlyBird: 'Rana prijava · do 30. mart',
        regular: 'Regularno · 31. mart+',
        buyEntryFee: 'Kupi ulaznu kartu',
        courseDetails: 'Detalji staze',
        km: 'KM',
        footer: '© 2027 Prenj Sky Mountain Utrka'
    }
};

// Currency conversion
const prices = {
    green: { eur: 20, bam: 40 },
    greenRegular: { eur: 30, bam: 60 },
    yellow: { eur: 30, bam: 60 },
    yellowRegular: { eur: 40, bam: 80 },
    blue: { eur: 40, bam: 80 },
    blueRegular: { eur: 50, bam: 100 }
};

// Initialize language picker
function initializeLanguagePicker() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.dataset.lang;
            setLanguage(lang);
            
            // Update active button
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Set initial language from localStorage or default to English
    const savedLang = localStorage.getItem('prenjSkyLang') || 'en';
    setLanguage(savedLang);
    document.querySelector(`.lang-btn[data-lang="${savedLang}"]`).classList.add('active');
}

// Set language and update all content
function setLanguage(lang) {
    localStorage.setItem('prenjSkyLang', lang);
    updatePageContent(lang);
    updatePrices(lang);
}

// Update all text content on the page
function updatePageContent(lang) {
    const t = translations[lang];
    if (!t) return;

    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = [t.home, t.courses, t.register, t.participants, t.info];
    navLinks.forEach((link, index) => {
        if (link.textContent) link.textContent = navTexts[index] || link.textContent;
    });

    // Update hero section
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key]) el.textContent = t[key];
    });

    // Update dynamic elements
    const raceDetailsSpans = document.querySelectorAll('.detail');
    if (raceDetailsSpans.length >= 3) {
        raceDetailsSpans[0].textContent = t.location;
        raceDetailsSpans[1].textContent = t.date;
        raceDetailsSpans[2].textContent = t.registrationOpens;
    }

    // Update buttons
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) ctaButton.textContent = t.registerNow;

    // Update course sections
    const courseTitles = document.querySelectorAll('.courses-list > .course-card-horizontal > .course-middle > h3');
    if (courseTitles.length >= 3) {
        courseTitles[0].textContent = t.greenCourse;
        courseTitles[1].textContent = t.yellowCourse;
        courseTitles[2].textContent = t.blueCourse;
    }

    // Update course descriptions
    const descriptions = document.querySelectorAll('.course-card-horizontal > .course-middle > .description');
    if (descriptions.length >= 3) {
        descriptions[0].textContent = t.greenDescription;
        descriptions[1].textContent = t.yellowDescription;
        descriptions[2].textContent = t.blueDescription;
    }

    // Update buttons
    const actionButtons = document.querySelectorAll('.course-action-buttons');
    actionButtons.forEach(btn => {
        const primary = btn.querySelector('.btn-primary');
        const secondary = btn.querySelector('.btn-secondary');
        if (primary) primary.textContent = t.buyEntryFee;
        if (secondary) secondary.textContent = t.courseDetails;
    });

    // Update "Race Courses" section title
    const coursesSectionTitle = document.querySelector('.courses > .container > h2');
    if (coursesSectionTitle) coursesSectionTitle.textContent = t.raceCourses;
}

// Update prices based on language
function updatePrices(lang) {
    const isBosnia = lang === 'bs';
    const currency = isBosnia ? 'BAM' : '€';
    
    const coursePrices = document.querySelectorAll('.pricing-vertical');
    
    coursePrices.forEach((pricingBox, courseIndex) => {
        const priceRows = pricingBox.querySelectorAll('.price-row');
        
        if (courseIndex === 0) { // Green
            if (priceRows[0]) {
                priceRows[0].querySelector('.price-amount-line').textContent = isBosnia ? '40 ' + currency : '€20';
            }
            if (priceRows[1]) {
                priceRows[1].querySelector('.price-amount-line').textContent = isBosnia ? '60 ' + currency : '€30';
            }
        } else if (courseIndex === 1) { // Yellow
            if (priceRows[0]) {
                priceRows[0].querySelector('.price-amount-line').textContent = isBosnia ? '60 ' + currency : '€30';
            }
            if (priceRows[1]) {
                priceRows[1].querySelector('.price-amount-line').textContent = isBosnia ? '80 ' + currency : '€40';
            }
        } else if (courseIndex === 2) { // Blue
            if (priceRows[0]) {
                priceRows[0].querySelector('.price-amount-line').textContent = isBosnia ? '80 ' + currency : '€40';
            }
            if (priceRows[1]) {
                priceRows[1].querySelector('.price-amount-line').textContent = isBosnia ? '100 ' + currency : '€50';
            }
        }
    });
}

// Course details modal/expandable content
function toggleCourseDetails(courseId) {
    const courseDetails = {
        green: {
            name: 'Green Course - Beginner',
            distance: '15 km',
            elevation: '600 m',
            difficulty: 'Beginner',
            duration: '2-3 hours',
            description: 'Perfect for trail running beginners and family participation. This scenic route follows well-marked trails through beautiful mountain landscapes with multiple support stations.',
            highlights: [
                'Scenic mountain views',
                'Well-marked paths throughout',
                'Support stations every 3-4 km',
                'Suitable for first-time trail runners',
                'Family-friendly atmosphere'
            ]
        },
        yellow: {
            name: 'Yellow Course - Intermediate',
            distance: '25 km',
            elevation: '1200 m',
            difficulty: 'Intermediate',
            duration: '4-5 hours',
            description: 'A challenging course for experienced trail runners. Technical terrain with stunning mountain views and multiple checkpoints for safety and support.',
            highlights: [
                'Technical terrain sections',
                'Panoramic mountain views',
                'Multiple checkpoints',
                'Suitable for experienced runners',
                'Professional race atmosphere'
            ]
        },
        blue: {
            name: 'Blue Course - Expert',
            distance: '35 km',
            elevation: '1800 m',
            difficulty: 'Expert',
            duration: '6-8 hours',
            description: 'The ultimate challenge for experienced mountain runners. Alpine terrain at high altitude with technical sections and extreme mountain views.',
            highlights: [
                'Alpine terrain',
                'High altitude sections',
                'Extreme technical difficulty',
                'Expert runners only',
                'Breathtaking summit views'
            ]
        }
    };

    const details = courseDetails[courseId];
    if (!details) return;

    // Create modal content
    const modalContent = `
        <div class="modal-header">
            <h2>${details.name}</h2>
            <span class="close-modal" onclick="closeModal()">✕</span>
        </div>
        <div class="modal-body">
            <div class="details-grid">
                <div class="detail-item">
                    <strong>Distance:</strong>
                    <span>${details.distance}</span>
                </div>
                <div class="detail-item">
                    <strong>Elevation:</strong>
                    <span>${details.elevation}</span>
                </div>
                <div class="detail-item">
                    <strong>Difficulty:</strong>
                    <span>${details.difficulty}</span>
                </div>
                <div class="detail-item">
                    <strong>Est. Duration:</strong>
                    <span>${details.duration}</span>
                </div>
            </div>
            <div class="details-description">
                <h3>Course Description</h3>
                <p>${details.description}</p>
            </div>
            <div class="details-highlights">
                <h3>Course Highlights</h3>
                <ul>
                    ${details.highlights.map(h => `<li>✓ ${h}</li>`).join('')}
                </ul>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-primary" onclick="document.getElementById('course-' + '${courseId}').scrollIntoView({behavior: 'smooth'}); closeModal();">Select This Course</button>
            <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        </div>
    `;

    // Show modal
    const modal = document.getElementById('courseModal');
    modal.innerHTML = modalContent;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('courseModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('courseModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Local storage key for participants
const PARTICIPANTS_KEY = 'prenjsky2027_participants';

// Load participants from local storage and display them
function loadParticipants() {
    const participants = getParticipants();
    updateParticipantsDisplay(participants);
}

// Get participants from local storage
function getParticipants() {
    const stored = localStorage.getItem(PARTICIPANTS_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Save participants to local storage
function saveParticipants(participants) {
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants));
}

// Update the participants display
function updateParticipantsDisplay(participants) {
    // Update stats
    const totalParticipants = participants.length;
    const greenCount = participants.filter(p => p.course === 'green').length;
    const yellowCount = participants.filter(p => p.course === 'yellow').length;
    const blueCount = participants.filter(p => p.course === 'blue').length;

    document.getElementById('totalParticipants').textContent = totalParticipants;
    document.getElementById('greenCount').textContent = greenCount;
    document.getElementById('yellowCount').textContent = yellowCount;
    document.getElementById('blueCount').textContent = blueCount;

    // Update participants table
    const tbody = document.getElementById('participantsBody');
    
    if (participants.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px; color: #999;">
                    No participants yet. Be the first to register!
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = participants
        .map((participant, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHtml(participant.name)}</td>
                <td>${escapeHtml(participant.country)}</td>
                <td>
                    <span class="course-badge ${participant.course}">
                        ${getCourseLabel(participant.course)}
                    </span>
                </td>
            </tr>
        `)
        .join('');
}

// Get the course label from course code
function getCourseLabel(courseCode) {
    const labels = {
        'green': 'Green (Beginner)',
        'yellow': 'Yellow (Intermediate)',
        'blue': 'Blue (Expert)'
    };
    return labels[courseCode] || courseCode;
}

// Setup form submission
function setupFormSubmission() {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(form);
        const participant = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            age: formData.get('age'),
            country: formData.get('country'),
            course: formData.get('course'),
            timestamp: new Date().toISOString()
        };

        // Validate required fields
        if (!participant.name || !participant.email || !participant.age || !participant.country || !participant.course) {
            alert('Please fill in all required fields.');
            return;
        }

        // Add participant to list
        const participants = getParticipants();
        participants.push(participant);
        saveParticipants(participants);

        // Update display
        updateParticipantsDisplay(participants);

        // Show success message
        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        submitButton.textContent = '✓ Registration Successful!';
        submitButton.style.background = '#27ae60';

        // Reset form
        form.reset();

        // Scroll to participants section
        setTimeout(() => {
            document.getElementById('participants').scrollIntoView({ behavior: 'smooth' });
        }, 500);

        // Reset button after 3 seconds
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
        }, 3000);
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add smooth scrolling for navigation links (optional enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Demo data - Add some sample participants for testing (optional)
function addDemoParticipants() {
    const demoParticipants = [
        { name: 'Dino Mulaomerović', email: 'dino@example.com', phone: '+387', age: '28', country: 'Bosnia', course: 'blue', timestamp: new Date().toISOString() },
        { name: 'Amira Kalimović', email: 'amira@example.com', phone: '+387', age: '32', country: 'Bosnia', course: 'yellow', timestamp: new Date().toISOString() },
        { name: 'Marko Horvat', email: 'marko@example.com', phone: '+385', age: '25', country: 'Croatia', course: 'green', timestamp: new Date().toISOString() }
    ];
    
    saveParticipants(demoParticipants);
    loadParticipants();
}

// Uncomment the line below to add demo participants when first loading
// if (getParticipants().length === 0) addDemoParticipants();
