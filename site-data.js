// =========================================================================
// GOVERNMENT ITI MADHUBANI SADAR - CENTRAL DATA & FOLDER CONTROL FILE (v7)
// =========================================================================

const SITE_DATA = {
    institute: {
        nameEn: "GOVERNMENT ITI MADHUBANI SADAR",
        nameHi: "गवर्नमेंट आईटीआई मधुबनी सदर, बिहार",
        address: "Madhubani Sadar, Dist. Madhubani, Bihar - 847211",
        email: "principal.itimadhubani@bihar.gov.in",
        phone: "Academic & Admission Cell, Govt. ITI Madhubani Sadar",
        officeHours: "Monday – Saturday: 10:00 AM to 5:00 PM",
        heroSubtitle: "Government ITI Madhubani Sadar offers 6 NCVT regular trades and 8 TATA-affiliated short-term Industry 4.0 courses with modern workshops and digital attendance tracking.",
        principalQuote: "Our mission at Government ITI Madhubani Sadar is to bridge the gap between rural youth potential and modern industrial demand through disciplined workshop training and technical excellence."
    },

    bannerSlides: [
        { file: "media/campus-banner.jpg", title: "Government ITI Madhubani Sadar Campus" },
        { file: "media/campus-banner-2.jpg", title: "Workshop & Practical Training" },
        { file: "media/campus-banner-3.jpg", title: "TATA Technologies Lab" },
        { file: "media/campus-banner-4.jpg", title: "Campus Events & Convocation" }
    ],

    marqueeUpdates: [
        "Admissions open for TATA-affiliated 8 Short-Term Industry 4.0 Courses.",
        "Daily student attendance portal is now live — minimum 80% attendance is mandatory for AITT CBT exams.",
        "Pancham Dikshant Samaroh (5th Convocation Ceremony) 2026 successfully organized at Govt. ITI Madhubani Sadar."
    ],

    // Live Google Form link paste karein real-time student self-attendance ke liye
    attendance: {
        googleFormUrl: "https://forms.google.com",
        records: [
            { rollNo: "FIT-26-01", name: "Rahul Kumar", trade: "Fitter", present: 22, total: 24 },
            { rollNo: "FIT-26-02", name: "Amit Kumar", trade: "Fitter", present: 18, total: 24 },
            { rollNo: "ELC-26-01", name: "Suresh Prasad", trade: "Electrician", present: 23, total: 24 },
            { rollNo: "WLD-26-01", name: "Vikash Yadav", trade: "Welder", present: 20, total: 24 },
            { rollNo: "ICT-26-01", name: "Priya Kumari", trade: "ICTSM", present: 24, total: 24 },
            { rollNo: "TAT-EV-01", name: "Ravi Shankar", trade: "Electric Vehicle (EV) Technician", present: 19, total: 20 }
        ]
    },

    notices: [
        { title: "Pancham Dikshant Samaroh (5th Convocation) 2026", date: "Nov 2026", category: "event", isNew: true, summary: "NTC certificate & medal distribution notice for passed-out trainees.", details: "All passed-out trainees may collect NTC certificates from the Academic Section (10:00 AM - 5:00 PM) with admit card and ID proof.", pdfFile: "" },
        { title: "TATA Short-Term Courses Batch Registration", date: "Dec 2026", category: "admission", isNew: true, summary: "8 short-term skill courses in collaboration with TATA Technologies.", details: "Interested trainees can register at the TATA Center of Excellence desk with Aadhaar card and latest marksheet.", pdfFile: "" },
        { title: "AITT CBT & Internal Sessional Attendance Notice", date: "Dec 2026", category: "exam", isNew: false, summary: "Minimum 80% attendance required for hall ticket generation.", details: "All 1st and 2nd Year trainees must maintain 80% attendance and submit practical job files on time.", pdfFile: "" }
    ],

    administration: [
        { role: "Principal", initials: "PCP", name: "Prabhat Chandra Prakash", subtitle: "Government ITI Madhubani Sadar", photo: "media/principal.jpg" },
        { role: "Vice-Principal", initials: "MF", name: "Md Faiyazullah", subtitle: "Government ITI Madhubani Sadar", photo: "media/vice-principal.jpg" }
    ],

    faculty: [
        { name: "Trade Instructor 01", designation: "Instructor (Fitter)", department: "Mechanical Workshop", category: "Mechanical", photo: "media/faculty-1.jpg" },
        { name: "Trade Instructor 02", designation: "Instructor (Fitter)", department: "Mechanical Workshop", category: "Mechanical", photo: "media/faculty-2.jpg" },
        { name: "Trade Instructor 03", designation: "Instructor (Welder)", department: "Welding Shop", category: "Mechanical", photo: "media/faculty-3.jpg" },
        { name: "Trade Instructor 04", designation: "Instructor (Welder)", department: "Welding Shop", category: "Mechanical", photo: "media/faculty-4.jpg" },
        { name: "Trade Instructor 05", designation: "Instructor (Mechanic Diesel)", department: "Automobile Lab", category: "Mechanical", photo: "media/faculty-5.jpg" },
        { name: "Trade Instructor 06", designation: "Instructor (Mechanic Diesel)", department: "Automobile Lab", category: "Mechanical", photo: "media/faculty-6.jpg" },
        { name: "Trade Instructor 07", designation: "Instructor (Electrician)", department: "Electrical Lab", category: "Electrical", photo: "media/faculty-7.jpg" },
        { name: "Trade Instructor 08", designation: "Instructor (Electrician)", department: "Electrical Lab", category: "Electrical", photo: "media/faculty-8.jpg" },
        { name: "Trade Instructor 09", designation: "Instructor (Electronic Mechanic)", department: "Electronics Lab", category: "Electrical", photo: "media/faculty-9.jpg" },
        { name: "Trade Instructor 10", designation: "Instructor (Electronic Mechanic)", department: "Electronics Lab", category: "Electrical", photo: "media/faculty-10.jpg" },
        { name: "Trade Instructor 11", designation: "Instructor (ICTSM)", department: "IT Smart Lab", category: "IT & Allied", photo: "media/faculty-11.jpg" },
        { name: "Trade Instructor 12", designation: "Instructor (ICTSM)", department: "IT Smart Lab", category: "IT & Allied", photo: "media/faculty-12.jpg" },
        { name: "Instructor 13", designation: "Instructor (WCS & ED)", department: "Allied Section", category: "IT & Allied", photo: "media/faculty-13.jpg" },
        { name: "Instructor 14", designation: "Instructor (Employability Skills)", department: "Soft Skills Cell", category: "IT & Allied", photo: "media/faculty-14.jpg" }
    ],

    trades: [
        { name: "Fitter (फिटर)", duration: "2 Years", icon: "fa-wrench", shortDesc: "Benchwork, lathe machining, pipe fitting, hydraulics & maintenance.", details: "Eligibility: 10th Pass. Core NCVT Fitter curriculum with workshop practicals.", videos: [{ title: "Lecture 01 - Safety & Tools", file: "media/trades/fitter/videos/lecture-1.mp4" }], pdfs: [{ title: "Fitter Notes (PDF)", file: "media/trades/fitter/pdfs/notes-1.pdf" }], photos: [{ title: "Fitter Workshop", file: "media/trades/fitter/photos/photo-1.jpg" }], notices: [] },
        { name: "Electrician (इलेक्ट्रीशियन)", duration: "2 Years", icon: "fa-bolt", shortDesc: "Wiring, motors, transformers, switchgear & solar PV.", details: "Eligibility: 10th Pass. Core NCVT Electrician curriculum.", videos: [{ title: "Lecture 01 - Electrical Safety", file: "media/trades/electrician/videos/lecture-1.mp4" }], pdfs: [{ title: "Electrician Notes (PDF)", file: "media/trades/electrician/pdfs/notes-1.pdf" }], photos: [{ title: "Electrical Lab", file: "media/trades/electrician/photos/photo-1.jpg" }], notices: [] },
        { name: "Electronic Mechanic (इलेक्ट्रॉनिक मैकेनिक)", duration: "2 Years", icon: "fa-microchip", shortDesc: "Analog/digital electronics, SMD soldering, PCB & automation.", details: "Eligibility: 10th Pass. Core NCVT Electronic Mechanic curriculum.", videos: [{ title: "Lecture 01 - SMD Basics", file: "media/trades/electronics/videos/lecture-1.mp4" }], pdfs: [{ title: "Electronics Notes (PDF)", file: "media/trades/electronics/pdfs/notes-1.pdf" }], photos: [{ title: "Electronics Lab", file: "media/trades/electronics/photos/photo-1.jpg" }], notices: [] },
        { name: "ICTSM (आईसीटीएसएम)", duration: "2 Years", icon: "fa-network-wired", shortDesc: "PC hardware, OS administration, LAN/WAN networking & servers.", details: "Eligibility: 10th Pass. Core NCVT ICTSM curriculum.", videos: [{ title: "Lecture 01 - PC Hardware", file: "media/trades/ictsm/videos/lecture-1.mp4" }], pdfs: [{ title: "ICTSM Notes (PDF)", file: "media/trades/ictsm/pdfs/notes-1.pdf" }], photos: [{ title: "IT Smart Lab", file: "media/trades/ictsm/photos/photo-1.jpg" }], notices: [] },
        { name: "Mechanic Diesel (मैकेनिक डीजल)", duration: "1 Year", icon: "fa-truck-monster", shortDesc: "Diesel engine overhauling, CRDI fuel injection & turbochargers.", details: "Eligibility: 10th Pass. Core NCVT Mechanic Diesel curriculum.", videos: [{ title: "Lecture 01 - 4-Stroke Engine", file: "media/trades/diesel/videos/lecture-1.mp4" }], pdfs: [{ title: "Diesel Notes (PDF)", file: "media/trades/diesel/pdfs/notes-1.pdf" }], photos: [{ title: "Diesel Lab", file: "media/trades/diesel/photos/photo-1.jpg" }], notices: [] },
        { name: "Welder (वेल्डर)", duration: "1 Year", icon: "fa-fire", shortDesc: "SMAW arc, gas, MIG/MAG, TIG welding & fabrication.", details: "Eligibility: 8th/10th Pass. Core NCVT Welder curriculum.", videos: [{ title: "Lecture 01 - Welding Safety", file: "media/trades/welder/videos/lecture-1.mp4" }], pdfs: [{ title: "Welder Notes (PDF)", file: "media/trades/welder/pdfs/notes-1.pdf" }], photos: [{ title: "Welding Booth", file: "media/trades/welder/photos/photo-1.jpg" }], notices: [] }
    ],

    // 8 TATA-AFFILIATED SHORT-TERM COURSES (Apne college ke exact naam yahan edit kar sakte hain)
    tataCourses: [
        { name: "Industrial Robotics & Automation", duration: "Short-Term", icon: "fa-robot", shortDesc: "Robotic arm operation, sensors, actuators & industrial automation.", details: "TATA Technologies Center of Excellence short-term module on Industrial Robotics.", videos: [], pdfs: [], photos: [], notices: [{ title: "New Batch Starting Soon", date: "Dec 2026", details: "Contact TATA Lab coordinator for batch timing." }] },
        { name: "CNC Programming & Machining", duration: "Short-Term", icon: "fa-cogs", shortDesc: "G-code/M-code programming, CNC turning & milling operations.", details: "Hands-on CNC machining and simulation training affiliated with TATA.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "Advanced Welding (TIG / MIG / Robotic)", duration: "Short-Term", icon: "fa-fire-alt", shortDesc: "Modern industrial TIG, MIG & automated welding techniques.", details: "Advanced fabrication & welding certification course.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "Electric Vehicle (EV) Technician", duration: "Short-Term", icon: "fa-charging-station", shortDesc: "EV battery management (BMS), motors, controllers & diagnostics.", details: "Short-term skill program on modern electric vehicle servicing.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "Industrial Electrical & PLC", duration: "Short-Term", icon: "fa-bolt", shortDesc: "PLC ladder logic, VFD drives, SCADA & control panel wiring.", details: "Industrial electrical automation and PLC programming course.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "CAD / CAM & 3D Modeling", duration: "Short-Term", icon: "fa-cube", shortDesc: "3D product design, drafting, assembly & CNC toolpath generation.", details: "Hands-on design engineering course using modern CAD/CAM software.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "IoT & Smart Manufacturing", duration: "Short-Term", icon: "fa-wifi", shortDesc: "Industry 4.0 sensors, microcontrollers & smart factory monitoring.", details: "Introduction to Industrial Internet of Things (IIoT) and smart systems.", videos: [], pdfs: [], photos: [], notices: [] },
        { name: "Mechatronics & Hydraulics", duration: "Short-Term", icon: "fa-tools", shortDesc: "Pneumatic/hydraulic circuits, sensors & electromechanical maintenance.", details: "Integrated mechanical, electrical & control maintenance training.", videos: [], pdfs: [], photos: [], notices: [] }
    ],

    activities: [
        { title: "Republic Day 2026", date: "26 Jan 2026", icon: "fa-flag", cover: "media/activities/republic-day/photos/1.jpg", description: "Flag hoisting, parade and cultural program.", photos: [{ title: "Flag Hoisting", file: "media/activities/republic-day/photos/1.jpg" }], videos: [] },
        { title: "Pancham Dikshant Samaroh 2026", date: "Nov 2026", icon: "fa-graduation-cap", cover: "media/activities/convocation-2026/photos/1.jpg", description: "5th Convocation Ceremony and medal distribution.", photos: [{ title: "Medal Distribution", file: "media/activities/convocation-2026/photos/1.jpg" }], videos: [] },
        { title: "Independence Day", date: "15 Aug 2026", icon: "fa-award", cover: "media/activities/independence-day/photos/1.jpg", description: "Independence Day celebration and tree plantation.", photos: [{ title: "Celebration", file: "media/activities/independence-day/photos/1.jpg" }], videos: [] },
        { title: "Vishwakarma Puja", date: "17 Sep 2026", icon: "fa-tools", cover: "media/activities/vishwakarma-puja/photos/1.jpg", description: "Puja celebration and workshop model exhibition.", photos: [{ title: "Workshop Exhibition", file: "media/activities/vishwakarma-puja/photos/1.jpg" }], videos: [] }
    ]
};
