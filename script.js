// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguagePicker();
    setupSignupForm('volunteerForm', 'prenjSkyVolunteers');
    setupSignupForm('sponsorForm', 'prenjSkySponsors');
    loadParticipants();
    setupFormSubmission();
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
        date: '📅 Saturday 24 July 2027',
        registrationOpens: '🔓 Registration Opens January 1',
        registerNow: 'Register Now',
        raceCourses: 'Race Courses',
        greenCourse: 'Green Course – Fox',
        yellowCourse: 'Yellow Course – Lynx',
        blueCourse: 'Blue Course – Wolf',
        greenDescription: 'Perfect for trail running beginners and family participation. Scenic routes through the Prenj mountain foothills with well-marked paths and clear navigation.',
        yellowDescription: 'A challenging course for experienced trail runners. Technical terrain with varied elevation changes and stunning mountain views throughout the course.',
        blueDescription: 'The ultimate challenge for experienced mountain runners. Alpine terrain with extreme elevation gain and high altitude sections with breathtaking vistas.',
        earlyBird: 'Early bird',
        regular: 'Regular',
        buyEntryFee: 'Buy entry fee',
        courseDetails: 'Course details',
        km: 'KM',
        footer: '© 2027 Prenj Sky Mountain Race',
        heroSubtitle: 'Mountain Sky Race at Prenj Mountain',
        heroSlogan: 'Explore wild Herzegovina, untamed nature',
        heroLocation: '📍 Rujiste, Bosnia and Herzegovina',
        heroDates: 'Saturday 24 July 2027',
        heroDescription: 'Three days of mountain trail racing with three different courses: Green – Fox (beginner), Yellow – Lynx (intermediate), and Blue – Wolf (expert). Join us for an unforgettable experience in the stunning Prenj mountain.',
        elevation: 'Elevation',
        timeLimit: 'Time limit',
        start: 'Start',
        learnMore: 'Learn more',
        footerOrganizer: 'Organized by Mostarska Trail Liga',
        footerRegistration: 'Registration opens January 1, 2027',
        becomeVolunteer: 'Become a volunteer',
        becomeSponsor: 'Become a sponsor',
        volunteersBadge: 'Volunteers 2027',
        becomeVolunteerBadge: 'Become a volunteer!',
        sponsorsBadge: 'Sponsors 2027',
        becomeSponsorBadge: 'Become a sponsor!',
        joinTitle: 'Join the Prenj Sky team',
        volunteersTitle: 'Volunteers',
        volunteersText: 'Help us mark the courses, run aid stations and checkpoints, and welcome runners at the finish line.',
        sponsorsTitle: 'Sponsors',
        sponsorsText: 'Prenj Sky is made possible by companies and institutions that believe in mountain running in Bosnia and Herzegovina.',

        // Course pages
        navRoute: 'Route',
        navRaceInfo: 'Race info',
        navEquipment: 'Equipment',
        distance: 'Distance',
        elevationGain: 'Elevation gain',
        highestPoint: 'Highest point',
        lowestPoint: 'Lowest point',
        averageGrade: 'Average grade',
        totalElevationGain: 'Total elevation gain',
        hours: 'hours',
        chapterStart: 'Start · Rujište · 0 km',
        theRoute: 'The Route',
        backToRujiste: 'Back to Rujište',
        startFinish: 'Start & finish',
        lineDate: '<strong>Date:</strong> Saturday 24 July 2027',
        lineStartTime: '<strong>Start time:</strong> 08:00 AM',
        lineStartPoint: '<strong>Start point:</strong> Rujiste',
        lineFinishPoint: '<strong>Finish point:</strong> Rujiste',
        timeLimitsCutoffs: 'Time limits & cutoffs',
        bibPickup: 'Race bib pickup',
        bibLocation: '<strong>Rujiste Race HQ</strong><br>Mountain Trailhead Parking Area<br>Prenj, Mostar',
        bibDay: '<strong>Race Day:</strong> 06:00 AM - 07:30 AM<br>Arrive early to collect your bib and timing chip',
        bibDayBlue: '<strong>Race Day:</strong> 05:30 AM - 07:30 AM<br>Early arrival recommended for this challenging course',
        bibReceive: '<strong>What you\'ll receive:</strong><br>✓ Race bib with number<br>✓ Electronic timing chip<br>✓ Course map and information<br>✓ Race kit and merchandise',
        bibReceiveBlue: '<strong>What you\'ll receive:</strong><br>✓ Race bib with number<br>✓ Electronic timing chip<br>✓ Detailed course map<br>✓ Race kit and merchandise<br>✓ Course briefing materials',
        feeIncludes: 'Race fee includes',
        feeBib: '🏷️ Race bib & timing chip',
        feeWater: '💧 Water & aid stations',
        feeMedical: '🩹 Medical support',
        feeMedicalRescue: '🩹 Medical & rescue support',
        feeMedal: '🏅 Finisher medal',
        feeKit: '🎒 Race kit & merchandise',
        feePremiumKit: '🎒 Premium race kit',
        feeSnacks: '🍎 Post-race snacks',
        feeMeal: '🍎 Post-race meal',
        feeCertificate: '📜 Certificate of completion',
        feePhoto: '📸 Race photography',
        feeProPhoto: '📸 Professional race photography',
        pricing: 'Pricing',
        earlyBirdTitle: 'Early Bird',
        regularPrice: 'Regular Price',
        untilMarch: 'Until 30 March 2027',
        fromMarch: 'From 31 March 2027',
        downloadCourseFile: 'Download course file',
        gpxDescription: 'Download the course in GPX format for use with your GPS device or running app',
        downloadGpx: 'Download GPX File',
        gpxNote: 'Compatible with: Garmin, Strava, AllTrails, Apple Maps, Google Maps',
        obligatoryEquipment: 'Obligatory equipment',
        backToCourses: '← Back to Courses',
        eqShoes: 'Trail Running Shoes',
        eqShoesPremium: 'Premium Trail Running Shoes',
        eqHydration: 'Hydration Pack or Bottle',
        eqHydrationPack: 'Hydration Pack',
        eqBackpack: 'Backpack',
        eqBackpackLarge: 'Large Backpack',
        eqBib: 'Race Bib Number',
        eqPhone: 'Mobile Phone',
        eqFirstAid: 'Basic First Aid Kit',
        eqFirstAidFull: 'Comprehensive First Aid Kit',
        eqEnergy: 'Energy Supplements',
        eqEnergyFull: 'Substantial Energy Supplements',
        eqWeather: 'Weather Protection',
        eqHeadlamp: 'Headlamp',

        // Green course page
        greenTag: 'Beginner-Friendly Mountain Trail',
        greenHeroTitle: 'Green Course – Fox<span class="race-hero-when">Saturday 24 July 2027</span>',
        greenHeroSub: 'Rujište → Rujište · Start at 08:00 AM',
        greenRoute1: 'The Green Course offers a perfect introduction to mountain trail running. Designed for beginners and families, this scenic route winds through the beautiful Prenj mountain foothills with well-marked paths and clear navigation throughout.',
        greenCheckpoint: 'Checkpoint · 10 km',
        greenRoute2Title: 'Spectacular views',
        greenRoute2: 'Runners will experience moderate elevation changes with spectacular views of the surrounding landscape. The course is fully supported with water stations at regular intervals and medical staff stationed at key checkpoints. This is an ideal course for those wanting to experience mountain trail running in a safe and welcoming environment.',
        greenFinish: 'Finish · Rujište · 13 km',
        greenRoute3: 'Start and finish points are at Rujiste with the route following established trails that showcase the natural beauty and biodiversity of the Prenj region.',
        greenCutoff1: '<strong>Total time limit: 4 hours</strong><span>Must finish by 12:00 PM (started at 08:00 AM)</span>',
        greenCutoff2: '<strong>Checkpoint cutoff (10 km mark): 1 hour 30 minutes</strong><span>Runners not reaching this checkpoint by this time will be swept from course</span>',
        greenCutoff3: '<strong>Course closure: 12:00 PM (noon)</strong><span>All aid stations will close at this time regardless of time limit</span>',
        eqShoesGreen: 'Must be specifically designed for trail running with good ankle support and grip',
        eqHydrationGreen: 'Minimum 1 liter capacity. Personal hydration is essential',
        eqBackpackGreen: 'Lightweight pack (8-15L) to carry obligatory items and personal supplies',
        eqBibGreen: 'Must be worn visibly throughout the race for identification',
        eqPhoneGreen: 'Recommended for emergencies (preferably fully charged)',
        eqFirstAidGreen: 'Blister treatment, bandages, and any personal medications',

        // Yellow course page
        yellowTag: 'Intermediate Challenge Mountain Trail',
        yellowHeroTitle: 'Yellow Course – Lynx<span class="race-hero-when">Saturday 24 July 2027</span>',
        loopHeroSub: 'Rujište loop · Start at 08:00 AM',
        yellowRoute1: 'The Yellow Course is designed for experienced trail runners seeking a significant challenge. This technically demanding route features varied elevation changes with spectacular mountain views that reward the extra effort required.',
        yellowCheckpoint: 'Checkpoint · Sivadije · 10.9 km',
        yellowRoute2Title: 'Technical terrain',
        yellowRoute2: 'Runners will navigate technical terrain, including rocky sections and exposed ridges. The course showcases the stunning alpine landscape and geological formations unique to the Prenj region. With a substantial elevation gain, this course offers an excellent opportunity to test your mountain trail running abilities in a supported environment.',
        yellowFinish: 'Finish · Rujište · 20 km',
        yellowRoute3: 'Multiple aid stations are strategically positioned throughout the course, with experienced support staff and medical personnel at key checkpoints ensuring runner safety and wellbeing.',
        yellowCutoff1: '<strong>Total time limit: 7 hours</strong><span>Must finish by 03:00 PM (started at 08:00 AM)</span>',
        yellowCutoff2: '<strong>Checkpoint cutoff (10 km mark): 1 hour 45 minutes</strong><span>Runners not reaching this checkpoint by this time will be swept from course</span>',
        yellowCutoff3: '<strong>Course closure: 03:00 PM</strong><span>All aid stations will close at this time regardless of time limit</span>',
        eqShoesYellow: 'Must be specifically designed for trail running with excellent ankle support and aggressive grip',
        eqHydrationYellow: 'Minimum 1.5 liters capacity. Adequate hydration is critical on this course',
        eqBackpackYellow: 'Lightweight pack (15-20L) with good weight distribution for carrying supplies',
        eqBibYellow: 'Must be worn visibly throughout the race for identification and timing',
        eqPhoneYellow: 'Essential for emergencies (must be fully charged)',
        eqFirstAidYellow: 'Blister treatment, bandages, tape, pain relief, and any personal medications',
        eqEnergyYellow: 'Energy gels, bars, or similar fuel for maintaining performance on the longer course',

        // Blue course page
        blueTag: 'Expert Level Ultra-Trail Challenge',
        blueHeroTitle: 'Blue Course – Wolf<span class="race-hero-when">Saturday 24 July 2027</span>',
        blueRoute1: 'The Blue Course is the ultimate mountain trail running challenge. This extreme course is designed exclusively for experienced and highly trained runners. With over 2,100 meters of elevation gain across 33 kilometers, this race demands exceptional fitness, mental toughness, and trail running experience.',
        blueCheckpoint1: 'Checkpoint 1 · 11 km',
        blueRoute2Title: 'Alpine terrain',
        blueRoute2: 'The route traverses alpine terrain with exposed ridges, technical sections, and high-altitude passages. Runners will experience the full majesty of the Prenj mountain range, with sections above 2,000 meters elevation. The course includes challenging descents and demanding climbs that test even the most experienced ultra-runners.',
        blueCheckpoint2: 'Checkpoint 2 · 22 km',
        blueRoute3Title: 'Full support',
        blueRoute3: 'Comprehensive support is provided throughout the course with multiple aid stations, medical personnel at checkpoints, and experienced mountain rescue teams positioned strategically. This course is not recommended for beginners and requires previous experience in ultra-distance mountain trail running.',
        blueFinish: 'Finish · Rujište · 37 km',
        blueRoute4: 'Total time limit is 11 hours. Runners must finish by 07:00 PM (started at 08:00 AM).',
        blueCutoff1: '<strong>Total time limit: 11 hours</strong><span>Must finish by 07:00 PM (started at 08:00 AM)</span>',
        blueCutoff2: '<strong>Checkpoint 1 cutoff (11 km mark): 2 hours 15 minutes</strong><span>Runners not reaching this checkpoint by this time will be swept from course</span>',
        blueCutoff3: '<strong>Checkpoint 2 cutoff (22 km mark): 5 hours 30 minutes</strong><span>Runners not reaching this checkpoint by this time will be swept from course</span>',
        blueCutoff4: '<strong>Course closure: 07:00 PM</strong><span>All aid stations will close at this time regardless of time limit</span>',
        eqShoesBlue: 'Must be specifically designed for extreme terrain with maximum ankle support and grip',
        eqHydrationBlue: 'Minimum 2 liters capacity. Bladder-style hydration recommended. Multiple fill-ups required',
        eqBackpackBlue: '20-30L pack with excellent weight distribution and ventilation',
        eqBibBlue: 'Must be worn visibly throughout the entire race for identification and timing',
        eqPhoneBlue: 'Essential for emergencies (must be fully charged and kept in waterproof case)',
        eqFirstAidBlue: 'Blister treatment, bandages, tape, pain relief, anti-diarrheal, electrolyte supplements, tweezers',
        eqEnergyBlue: 'Multiple energy gels, bars, electrolyte drinks, salt tablets for extended performance',
        eqWeatherBlue: 'Lightweight rain jacket and additional layer for high altitude sections',
        eqHeadlampBlue: 'Essential if approaching 4 PM finish time near dusk with fresh batteries',

        // Info page
        raceInformation: 'Race Information',
        infoLocation: '📍 Location',
        infoLocationText: 'Start: Rujiste<br>Finish: Mostar<br>Mountain: Prenj<br>Bosnia and Herzegovina',
        infoDateReg: '📅 Date & Registration',
        infoDateRegText: 'Race: Saturday 24 July 2027<br>Registration Opens: January 1, 2027',
        infoCategories: '🏆 Categories',
        infoCategoriesText: '3 Course Options<br>Green, Yellow, Blue<br>All skill levels welcome',
        infoOrganizer: '✓ Organizer',
        infoOrganizerText: 'Mostarska Trail Liga<br>Official Race Partner<br>High Quality Standards',
        detailedCourseInfo: 'Detailed Course Information',
        infoGreenTitle: '🟢 Green Course – Fox',
        infoYellowTitle: '🟡 Yellow Course – Lynx',
        infoBlueTitle: '🔵 Blue Course – Wolf',
        dateTime: 'Date & Time',
        infoElevationGain: 'Elevation Gain',
        infoTimeLimit: 'Time Limit',
        difficulty: 'Difficulty',
        earlyBirdPrice: 'Early Bird Price',
        raceDateTime: 'Saturday 24 July 2027, 08:00 AM',
        fourHours: '4 hours',
        elevenHours: '11 hours',
        diffBeginnerFriendly: 'Beginner-Friendly',
        diffIntermediate: 'Intermediate',
        diffExpert: 'Expert',
        infoGreenDesc: 'Perfect for trail running beginners and family participation. Scenic routes through the Prenj mountain foothills with well-marked paths and clear navigation. Support stations at regular intervals throughout the course.',
        infoYellowDesc: 'A challenging course for experienced trail runners. Technical terrain with varied elevation changes, stunning mountain views throughout the course, and multiple aid stations and checkpoint support along the way.',
        infoBlueDesc: 'The ultimate challenge for experienced mountain runners. Alpine terrain with extreme elevation gain, high altitude sections with breathtaking vistas, and comprehensive support network along the entire route for safety.',

        // Participants page
        registeredParticipants: 'Registered Participants',
        totalParticipants: 'Total Participants',
        participantList: 'Participant List',
        colName: 'Name',
        colCountry: 'Country',
        colCourse: 'Course',
        noParticipants: 'No participants yet. Be the first to register!',
        courseLabelGreen: 'Green – Fox (Beginner)',
        courseLabelYellow: 'Yellow – Lynx (Intermediate)',
        courseLabelBlue: 'Blue – Wolf (Expert)',

        // Forms
        registerTitle: 'Register for Prenj Sky 2027',
        fullName: 'Full Name *',
        email: 'Email *',
        phone: 'Phone',
        phoneRequired: 'Phone *',
        age: 'Age *',
        country: 'Country *',
        selectCourse: 'Select Course *',
        chooseCourse: 'Choose a course...',
        optGreen: 'Green Course – Fox (Beginner)',
        optYellow: 'Yellow Course – Lynx (Intermediate)',
        optBlue: 'Blue Course – Wolf (Expert)',
        agreeTerms: 'I agree to the race terms and conditions',
        submitRegister: 'Register',
        registrationInfo: 'Registration Information',
        regInfoEarly: '<strong>Early Bird:</strong> Limited spots with early registration',
        regInfoGear: '<strong>Gear Requirements:</strong> Trail running shoes, hydration pack',
        regInfoKit: '<strong>Race Kit:</strong> Included with registration',
        regInfoSupport: '<strong>Support:</strong> Water stations at key points',
        regInfoTiming: '<strong>Timing:</strong> Electronic timing chips provided',
        registrationSuccess: '✓ Registration Successful!',
        fillRequired: 'Please fill in all required fields.',
        thankYou: '✓ Thank you! We will contact you soon.',
        sponsorTitle: 'Become a Prenj Sky sponsor',
        company: 'Company *',
        contactPerson: 'Contact person *',
        typeOfSupport: 'Type of support *',
        choose: 'Choose...',
        optFinancial: 'Financial sponsorship',
        optInKind: 'Products or services',
        optOther: 'Other',
        message: 'Message',
        whySponsor: 'Why sponsor Prenj Sky?',
        sponsorVisibility: '<strong>Visibility:</strong> Your brand at the start, finish and on the website',
        sponsorCommunity: '<strong>Community:</strong> Support mountain running in Bosnia and Herzegovina',
        sponsorPartnership: '<strong>Partnership:</strong> We will contact you to agree on the details',
        volunteerTitle: 'Become a Prenj Sky volunteer',
        helpWhere: 'Where would you like to help? *',
        chooseRole: 'Choose a role...',
        optMarking: 'Course marking',
        optAidStation: 'Aid station',
        optCheckpoint: 'Checkpoint',
        optStartFinish: 'Start & finish area',
        optAnywhere: 'Wherever I am needed',
        volunteeringAt: 'Volunteering at Prenj Sky',
        volMarking: '<strong>Course marking:</strong> Mark the trails before race day',
        volAid: '<strong>Aid stations:</strong> Serve water and food to runners',
        volCheckpoints: '<strong>Checkpoints:</strong> Record runners and keep them safe',
        volStartFinish: '<strong>Start &amp; finish:</strong> Welcome runners in Rujište'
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
        date: '📅 Subota, 24. jula 2027.',
        registrationOpens: '🔓 Registracija počinje 1. januara',
        registerNow: 'Registruj se sada',
        raceCourses: 'Trkačke staze',
        greenCourse: 'Zelena staza – Lisica',
        yellowCourse: 'Žuta staza – Ris',
        blueCourse: 'Plava staza – Vuk',
        greenDescription: 'Savršena za početnike u trail trčanju i za porodice. Slikovite staze kroz podnožje Prenja, s dobro označenim putevima i jasnom orijentacijom.',
        yellowDescription: 'Zahtjevna staza za iskusne trail trkače. Tehnički teren s čestim usponima i spustovima te prekrasnim planinskim pogledima duž cijele staze.',
        blueDescription: 'Vrhunski izazov za iskusne planinske trkače. Alpski teren s ekstremnim usponom i visokoplaninskim dionicama s pogledima koji oduzimaju dah.',
        earlyBird: 'Rana prijava',
        regular: 'Redovna cijena',
        buyEntryFee: 'Plati kotizaciju',
        courseDetails: 'Detalji staze',
        km: 'KM',
        footer: '© 2027 Prenj Sky planinska utrka',
        heroSubtitle: 'Planinska sky utrka na Prenju',
        heroSlogan: 'Istraži divlju Hercegovinu, neukroćenu prirodu',
        heroLocation: '📍 Rujište, Bosna i Hercegovina',
        heroDates: 'Subota, 24. juli 2027.',
        heroDescription: 'Tri dana planinskog trčanja na tri različite staze: Zelena – Lisica (početnici), Žuta – Ris (srednji nivo) i Plava – Vuk (iskusni). Pridružite nam se za nezaboravno iskustvo na prelijepoj planini Prenj.',
        elevation: 'Uspon',
        timeLimit: 'Vremenski limit',
        start: 'Start',
        learnMore: 'Saznaj više',
        footerOrganizer: 'Organizator: Mostarska Trail Liga',
        footerRegistration: 'Prijave počinju 1. januara 2027.',
        becomeVolunteer: 'Postani volonter',
        becomeSponsor: 'Postani sponzor',
        volunteersBadge: 'Volonteri 2027',
        becomeVolunteerBadge: 'Postani volonter!',
        sponsorsBadge: 'Sponzori 2027',
        becomeSponsorBadge: 'Postani sponzor!',
        joinTitle: 'Pridruži se Prenj Sky timu',
        volunteersTitle: 'Volonteri',
        volunteersText: 'Pomozi nam markirati staze, voditi okrepne stanice i kontrolne tačke te dočekati trkače na cilju.',
        sponsorsTitle: 'Sponzori',
        sponsorsText: 'Prenj Sky je moguć zahvaljujući kompanijama i institucijama koje vjeruju u planinsko trčanje u Bosni i Hercegovini.',

        // Course pages
        navRoute: 'Staza',
        navRaceInfo: 'Informacije o utrci',
        navEquipment: 'Oprema',
        distance: 'Dužina',
        elevationGain: 'Ukupni uspon',
        highestPoint: 'Najviša tačka',
        lowestPoint: 'Najniža tačka',
        averageGrade: 'Prosječan nagib',
        totalElevationGain: 'Ukupni uspon',
        hours: 'sati',
        chapterStart: 'Start · Rujište · 0 km',
        theRoute: 'Staza',
        backToRujiste: 'Povratak na Rujište',
        startFinish: 'Start i cilj',
        lineDate: '<strong>Datum:</strong> subota, 24. juli 2027.',
        lineStartTime: '<strong>Vrijeme starta:</strong> 08:00',
        lineStartPoint: '<strong>Mjesto starta:</strong> Rujište',
        lineFinishPoint: '<strong>Mjesto cilja:</strong> Rujište',
        timeLimitsCutoffs: 'Vremenski limiti i kontrolna vremena',
        bibPickup: 'Preuzimanje startnog broja',
        bibLocation: '<strong>Štab utrke Rujište</strong><br>Parking kod polazne tačke planinske staze<br>Prenj, Mostar',
        bibDay: '<strong>Dan utrke:</strong> 06:00 – 07:30<br>Dođite ranije da preuzmete startni broj i čip za mjerenje vremena',
        bibDayBlue: '<strong>Dan utrke:</strong> 05:30 – 07:30<br>Za ovu zahtjevnu stazu preporučujemo raniji dolazak',
        bibReceive: '<strong>Šta ćete dobiti:</strong><br>✓ Startni broj<br>✓ Elektronski čip za mjerenje vremena<br>✓ Mapu staze i informacije<br>✓ Startni paket i promotivne artikle',
        bibReceiveBlue: '<strong>Šta ćete dobiti:</strong><br>✓ Startni broj<br>✓ Elektronski čip za mjerenje vremena<br>✓ Detaljnu mapu staze<br>✓ Startni paket i promotivne artikle<br>✓ Materijale s brifinga o stazi',
        feeIncludes: 'Kotizacija uključuje',
        feeBib: '🏷️ Startni broj i čip za mjerenje vremena',
        feeWater: '💧 Voda i okrepne stanice',
        feeMedical: '🩹 Medicinska podrška',
        feeMedicalRescue: '🩹 Medicinska i spasilačka podrška',
        feeMedal: '🏅 Finišerska medalja',
        feeKit: '🎒 Startni paket i promotivni artikli',
        feePremiumKit: '🎒 Premium startni paket',
        feeSnacks: '🍎 Užina nakon utrke',
        feeMeal: '🍎 Obrok nakon utrke',
        feeCertificate: '📜 Certifikat o završetku utrke',
        feePhoto: '📸 Fotografije s utrke',
        feeProPhoto: '📸 Profesionalne fotografije s utrke',
        pricing: 'Cijene',
        earlyBirdTitle: 'Rana prijava',
        regularPrice: 'Redovna cijena',
        untilMarch: 'Do 30. marta 2027.',
        fromMarch: 'Od 31. marta 2027.',
        downloadCourseFile: 'Preuzmi datoteku staze',
        gpxDescription: 'Preuzmite stazu u GPX formatu za korištenje na GPS uređaju ili u aplikaciji za trčanje',
        downloadGpx: 'Preuzmi GPX datoteku',
        gpxNote: 'Kompatibilno sa: Garmin, Strava, AllTrails, Apple Maps, Google Maps',
        obligatoryEquipment: 'Obavezna oprema',
        backToCourses: '← Nazad na staze',
        eqShoes: 'Patike za trail trčanje',
        eqShoesPremium: 'Vrhunske patike za trail trčanje',
        eqHydration: 'Hidratacijski ruksak ili boca',
        eqHydrationPack: 'Hidratacijski ruksak',
        eqBackpack: 'Ruksak',
        eqBackpackLarge: 'Veliki ruksak',
        eqBib: 'Startni broj',
        eqPhone: 'Mobilni telefon',
        eqFirstAid: 'Osnovni pribor za prvu pomoć',
        eqFirstAidFull: 'Kompletan pribor za prvu pomoć',
        eqEnergy: 'Energetski dodaci',
        eqEnergyFull: 'Dovoljno energetskih dodataka',
        eqWeather: 'Zaštita od vremenskih uslova',
        eqHeadlamp: 'Čeona lampa',

        // Green course page
        greenTag: 'Planinska staza za početnike',
        greenHeroTitle: 'Zelena staza – Lisica<span class="race-hero-when">Subota, 24. juli 2027.</span>',
        greenHeroSub: 'Rujište → Rujište · Start u 08:00',
        greenRoute1: 'Zelena staza je savršen uvod u planinsko trail trčanje. Namijenjena početnicima i porodicama, ova slikovita staza vijuga kroz prelijepo podnožje Prenja, s dobro označenim putevima i jasnom orijentacijom cijelom dužinom.',
        greenCheckpoint: 'Kontrolna tačka · 10 km',
        greenRoute2Title: 'Spektakularni pogledi',
        greenRoute2: 'Trkače očekuju umjereni usponi i spustovi uz spektakularne poglede na okolni krajolik. Staza ima punu podršku: okrepne stanice s vodom u redovnim razmacima i medicinsko osoblje na ključnim kontrolnim tačkama. Ovo je idealna staza za one koji žele iskusiti planinsko trail trčanje u sigurnom i ugodnom okruženju.',
        greenFinish: 'Cilj · Rujište · 13 km',
        greenRoute3: 'Start i cilj su na Rujištu, a staza prati uhodane planinske puteve koji prikazuju prirodnu ljepotu i biološku raznolikost područja Prenja.',
        greenCutoff1: '<strong>Ukupni vremenski limit: 4 sata</strong><span>Cilj do 12:00 (start u 08:00)</span>',
        greenCutoff2: '<strong>Limit na kontrolnoj tački (10 km): 1 sat i 30 minuta</strong><span>Trkači koji do tada ne stignu do ove kontrolne tačke bit će povučeni sa staze</span>',
        greenCutoff3: '<strong>Zatvaranje staze: 12:00 (podne)</strong><span>Sve okrepne stanice zatvaraju se u to vrijeme bez obzira na vremenski limit</span>',
        eqShoesGreen: 'Moraju biti namijenjene trail trčanju, s dobrom potporom za skočni zglob i dobrim prianjanjem',
        eqHydrationGreen: 'Kapacitet najmanje 1 litar. Lična hidratacija je ključna',
        eqBackpackGreen: 'Lagani ruksak (8–15 L) za obaveznu opremu i lične potrepštine',
        eqBibGreen: 'Mora biti vidljiv tokom cijele utrke radi identifikacije',
        eqPhoneGreen: 'Preporučuje se za hitne slučajeve (po mogućnosti potpuno napunjen)',
        eqFirstAidGreen: 'Flasteri za žuljeve, zavoji i lični lijekovi',

        // Yellow course page
        yellowTag: 'Planinska staza srednje težine',
        yellowHeroTitle: 'Žuta staza – Ris<span class="race-hero-when">Subota, 24. juli 2027.</span>',
        loopHeroSub: 'Kružna staza Rujište · Start u 08:00',
        yellowRoute1: 'Žuta staza namijenjena je iskusnim trail trkačima koji traže ozbiljan izazov. Ova tehnički zahtjevna staza nudi raznolike uspone i spustove sa spektakularnim planinskim pogledima koji nagrađuju uloženi trud.',
        yellowCheckpoint: 'Kontrolna tačka · Sivadije · 10,9 km',
        yellowRoute2Title: 'Tehnički teren',
        yellowRoute2: 'Trkači će savladavati tehnički teren, uključujući kamenite dionice i izložene grebene. Staza prikazuje zadivljujući alpski krajolik i geološke formacije jedinstvene za područje Prenja. Sa značajnim usponom, ova staza je odlična prilika da uz punu podršku testirate svoje sposobnosti u planinskom trail trčanju.',
        yellowFinish: 'Cilj · Rujište · 20 km',
        yellowRoute3: 'Više okrepnih stanica strateški je raspoređeno duž staze, a iskusno osoblje i medicinski tim na ključnim kontrolnim tačkama brinu o sigurnosti i dobrobiti trkača.',
        yellowCutoff1: '<strong>Ukupni vremenski limit: 7 sati</strong><span>Cilj do 15:00 (start u 08:00)</span>',
        yellowCutoff2: '<strong>Limit na kontrolnoj tački (10 km): 1 sat i 45 minuta</strong><span>Trkači koji do tada ne stignu do ove kontrolne tačke bit će povučeni sa staze</span>',
        yellowCutoff3: '<strong>Zatvaranje staze: 15:00</strong><span>Sve okrepne stanice zatvaraju se u to vrijeme bez obzira na vremenski limit</span>',
        eqShoesYellow: 'Moraju biti namijenjene trail trčanju, s odličnom potporom za skočni zglob i agresivnim đonom',
        eqHydrationYellow: 'Kapacitet najmanje 1,5 litara. Dovoljna hidratacija je ključna na ovoj stazi',
        eqBackpackYellow: 'Lagani ruksak (15–20 L) s dobrom raspodjelom težine za nošenje potrepština',
        eqBibYellow: 'Mora biti vidljiv tokom cijele utrke radi identifikacije i mjerenja vremena',
        eqPhoneYellow: 'Neophodan za hitne slučajeve (mora biti potpuno napunjen)',
        eqFirstAidYellow: 'Flasteri za žuljeve, zavoji, traka, lijekovi protiv bolova i lični lijekovi',
        eqEnergyYellow: 'Energetski gelovi, pločice ili slična hrana za održavanje snage na dužoj stazi',

        // Blue course page
        blueTag: 'Ultra-trail izazov za iskusne',
        blueHeroTitle: 'Plava staza – Vuk<span class="race-hero-when">Subota, 24. juli 2027.</span>',
        blueRoute1: 'Plava staza je vrhunski izazov planinskog trail trčanja. Ova ekstremna staza namijenjena je isključivo iskusnim i dobro utreniranim trkačima. S više od 2.100 metara uspona na 33 kilometra, ova utrka zahtijeva izuzetnu kondiciju, mentalnu čvrstinu i iskustvo u trail trčanju.',
        blueCheckpoint1: 'Kontrolna tačka 1 · 11 km',
        blueRoute2Title: 'Alpski teren',
        blueRoute2: 'Staza prolazi alpskim terenom s izloženim grebenima, tehničkim dionicama i visokoplaninskim prolazima. Trkači će doživjeti svu veličanstvenost masiva Prenja, s dionicama iznad 2.000 metara nadmorske visine. Staza uključuje zahtjevne spustove i teške uspone koji će testirati i najiskusnije ultra trkače.',
        blueCheckpoint2: 'Kontrolna tačka 2 · 22 km',
        blueRoute3Title: 'Puna podrška',
        blueRoute3: 'Duž cijele staze osigurana je sveobuhvatna podrška: više okrepnih stanica, medicinsko osoblje na kontrolnim tačkama i iskusni timovi gorske službe spašavanja strateški raspoređeni na stazi. Ova staza se ne preporučuje početnicima i zahtijeva prethodno iskustvo u ultra planinskom trail trčanju.',
        blueFinish: 'Cilj · Rujište · 37 km',
        blueRoute4: 'Ukupni vremenski limit je 11 sati. Trkači moraju stići na cilj do 19:00 (start u 08:00).',
        blueCutoff1: '<strong>Ukupni vremenski limit: 11 sati</strong><span>Cilj do 19:00 (start u 08:00)</span>',
        blueCutoff2: '<strong>Limit na kontrolnoj tački 1 (11 km): 2 sata i 15 minuta</strong><span>Trkači koji do tada ne stignu do ove kontrolne tačke bit će povučeni sa staze</span>',
        blueCutoff3: '<strong>Limit na kontrolnoj tački 2 (22 km): 5 sati i 30 minuta</strong><span>Trkači koji do tada ne stignu do ove kontrolne tačke bit će povučeni sa staze</span>',
        blueCutoff4: '<strong>Zatvaranje staze: 19:00</strong><span>Sve okrepne stanice zatvaraju se u to vrijeme bez obzira na vremenski limit</span>',
        eqShoesBlue: 'Moraju biti namijenjene ekstremnom terenu, s maksimalnom potporom za skočni zglob i prianjanjem',
        eqHydrationBlue: 'Kapacitet najmanje 2 litra. Preporučuje se hidratacijska vrećica. Potrebno je više dopunjavanja',
        eqBackpackBlue: 'Ruksak od 20–30 L s odličnom raspodjelom težine i ventilacijom',
        eqBibBlue: 'Mora biti vidljiv tokom cijele utrke radi identifikacije i mjerenja vremena',
        eqPhoneBlue: 'Neophodan za hitne slučajeve (mora biti potpuno napunjen i u vodootpornoj futroli)',
        eqFirstAidBlue: 'Flasteri za žuljeve, zavoji, traka, lijekovi protiv bolova, lijekovi protiv proljeva, elektroliti, pinceta',
        eqEnergyBlue: 'Više energetskih gelova, pločica, elektrolitskih napitaka i tableta soli za dugotrajan napor',
        eqWeatherBlue: 'Lagana jakna za kišu i dodatni sloj odjeće za visokoplaninske dionice',
        eqHeadlampBlue: 'Neophodna ako u cilj stižete oko 16:00, pred sumrak; sa svježim baterijama',

        // Info page
        raceInformation: 'Informacije o utrci',
        infoLocation: '📍 Lokacija',
        infoLocationText: 'Start: Rujište<br>Cilj: Mostar<br>Planina: Prenj<br>Bosna i Hercegovina',
        infoDateReg: '📅 Datum i prijave',
        infoDateRegText: 'Utrka: subota, 24. juli 2027.<br>Prijave počinju: 1. januara 2027.',
        infoCategories: '🏆 Kategorije',
        infoCategoriesText: '3 staze<br>Zelena, žuta, plava<br>Dobrodošli su svi nivoi spremnosti',
        infoOrganizer: '✓ Organizator',
        infoOrganizerText: 'Mostarska Trail Liga<br>Službeni partner utrke<br>Visoki standardi kvaliteta',
        detailedCourseInfo: 'Detaljne informacije o stazama',
        infoGreenTitle: '🟢 Zelena staza – Lisica',
        infoYellowTitle: '🟡 Žuta staza – Ris',
        infoBlueTitle: '🔵 Plava staza – Vuk',
        dateTime: 'Datum i vrijeme',
        infoElevationGain: 'Ukupni uspon',
        infoTimeLimit: 'Vremenski limit',
        difficulty: 'Težina',
        earlyBirdPrice: 'Cijena rane prijave',
        raceDateTime: 'Subota, 24. juli 2027., 08:00',
        fourHours: '4 sata',
        elevenHours: '11 sati',
        diffBeginnerFriendly: 'Pogodna za početnike',
        diffIntermediate: 'Srednja',
        diffExpert: 'Za iskusne',
        infoGreenDesc: 'Savršena za početnike u trail trčanju i za porodice. Slikovite staze kroz podnožje Prenja, s dobro označenim putevima i jasnom orijentacijom. Okrepne stanice u redovnim razmacima duž cijele staze.',
        infoYellowDesc: 'Zahtjevna staza za iskusne trail trkače. Tehnički teren s čestim usponima i spustovima, prekrasni planinski pogledi duž cijele staze te više okrepnih stanica i kontrolnih tačaka na putu.',
        infoBlueDesc: 'Vrhunski izazov za iskusne planinske trkače. Alpski teren s ekstremnim usponom, visokoplaninske dionice s pogledima koji oduzimaju dah i sveobuhvatna mreža podrške duž cijele staze radi sigurnosti.',

        // Participants page
        registeredParticipants: 'Prijavljeni učesnici',
        totalParticipants: 'Ukupno učesnika',
        participantList: 'Lista učesnika',
        colName: 'Ime',
        colCountry: 'Država',
        colCourse: 'Staza',
        noParticipants: 'Još nema prijavljenih učesnika. Budi prvi!',
        courseLabelGreen: 'Zelena – Lisica (početnici)',
        courseLabelYellow: 'Žuta – Ris (srednji nivo)',
        courseLabelBlue: 'Plava – Vuk (iskusni)',

        // Forms
        registerTitle: 'Prijava za Prenj Sky 2027',
        fullName: 'Ime i prezime *',
        email: 'E-mail *',
        phone: 'Telefon',
        phoneRequired: 'Telefon *',
        age: 'Godine *',
        country: 'Država *',
        selectCourse: 'Odaberi stazu *',
        chooseCourse: 'Odaberi stazu...',
        optGreen: 'Zelena staza – Lisica (početnici)',
        optYellow: 'Žuta staza – Ris (srednji nivo)',
        optBlue: 'Plava staza – Vuk (iskusni)',
        agreeTerms: 'Slažem se s pravilima i uslovima utrke',
        submitRegister: 'Prijavi se',
        registrationInfo: 'Informacije o prijavi',
        regInfoEarly: '<strong>Rana prijava:</strong> Ograničen broj mjesta uz ranu prijavu',
        regInfoGear: '<strong>Obavezna oprema:</strong> Patike za trail trčanje, hidratacijski ruksak',
        regInfoKit: '<strong>Startni paket:</strong> Uključen u prijavu',
        regInfoSupport: '<strong>Podrška:</strong> Stanice s vodom na ključnim tačkama',
        regInfoTiming: '<strong>Mjerenje vremena:</strong> Elektronski čipovi su osigurani',
        registrationSuccess: '✓ Prijava uspješna!',
        fillRequired: 'Molimo popunite sva obavezna polja.',
        thankYou: '✓ Hvala! Uskoro ćemo vas kontaktirati.',
        sponsorTitle: 'Postani sponzor Prenj Sky utrke',
        company: 'Kompanija *',
        contactPerson: 'Kontakt osoba *',
        typeOfSupport: 'Vrsta podrške *',
        choose: 'Odaberi...',
        optFinancial: 'Finansijsko sponzorstvo',
        optInKind: 'Proizvodi ili usluge',
        optOther: 'Ostalo',
        message: 'Poruka',
        whySponsor: 'Zašto sponzorisati Prenj Sky?',
        sponsorVisibility: '<strong>Vidljivost:</strong> Vaš brend na startu, cilju i na web stranici',
        sponsorCommunity: '<strong>Zajednica:</strong> Podržite planinsko trčanje u Bosni i Hercegovini',
        sponsorPartnership: '<strong>Partnerstvo:</strong> Kontaktirat ćemo vas kako bismo dogovorili detalje',
        volunteerTitle: 'Postani volonter Prenj Sky utrke',
        helpWhere: 'Gdje želiš pomoći? *',
        chooseRole: 'Odaberi ulogu...',
        optMarking: 'Markiranje staze',
        optAidStation: 'Okrepna stanica',
        optCheckpoint: 'Kontrolna tačka',
        optStartFinish: 'Zona starta i cilja',
        optAnywhere: 'Gdje god je potrebno',
        volunteeringAt: 'Volontiranje na Prenj Sky utrci',
        volMarking: '<strong>Markiranje staze:</strong> Označavanje staza prije dana utrke',
        volAid: '<strong>Okrepne stanice:</strong> Posluživanje vode i hrane trkačima',
        volCheckpoints: '<strong>Kontrolne tačke:</strong> Evidentiranje trkača i briga o njihovoj sigurnosti',
        volStartFinish: '<strong>Start i cilj:</strong> Doček trkača na Rujištu'
    }
};

// Look up a translation in the current language (falls back to English)
function tr(key) {
    const lang = localStorage.getItem('prenjSkyLang') || 'en';
    return (translations[lang] && translations[lang][key]) || translations.en[key];
}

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
    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === savedLang));
}

// Set language and update all content
function setLanguage(lang) {
    localStorage.setItem('prenjSkyLang', lang);
    updatePageContent(lang);
    updatePrices(lang);
    if (document.getElementById('participantsBody')) loadParticipants();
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

    // Elements with inline markup (<strong>, <br>): values are our own strings above
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.dataset.i18nHtml;
        if (t[key]) el.innerHTML = t[key];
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
                    ${tr('noParticipants')}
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
        'green': tr('courseLabelGreen'),
        'yellow': tr('courseLabelYellow'),
        'blue': tr('courseLabelBlue')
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
            alert(tr('fillRequired'));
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
        submitButton.textContent = tr('registrationSuccess');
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

// Volunteer and sponsor forms: saved in this browser, the same way race registrations are.
function setupSignupForm(formId, storageKey) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
        entries.push({ ...Object.fromEntries(new FormData(form)), timestamp: new Date().toISOString() });
        localStorage.setItem(storageKey, JSON.stringify(entries));
        form.reset();

        const button = form.querySelector('.submit-button');
        const originalText = button.textContent;
        button.textContent = tr('thankYou');
        button.style.background = '#27ae60';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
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
