// =========================================================================
// GOVERNMENT ITI MADHUBANI SADAR - CENTRAL DATA & MEDIA CONTROL FILE
// =========================================================================
// IMPORTANT: Is file ko 'index.html' ke saath same folder me upload karein.
// Saari photos, videos aur PDFs 'media/' folder me upload karein.
// Purani kisi bhi file (logo.png, campus-banner.jpg, faculty-1.jpg...) ko
// rename karne ki zaroorat nahi hai!
// =========================================================================

const SITE_DATA = {
    // 1. BASIC INSTITUTE DETAILS & CONTACT
    institute: {
        nameEn: "GOVERNMENT ITI MADHUBANI SADAR",
        nameHi: "गवर्नमेंट आईटीआई मधुबनी सदर, बिहार",
        address: "Madhubani Sadar, Dist. Madhubani, Bihar - 847211",
        email: "principal.itimadhubani@bihar.gov.in",
        phone: "Academic & Admission Cell, Govt. ITI Madhubani Sadar",
        officeHours: "Monday – Saturday: 10:00 AM to 5:00 PM",
        heroSubtitle: "Government Industrial Training Institute (ITI) Madhubani Sadar is committed to delivering high-standard Craftsmen Training Scheme (CTS) education, modern workshop practice, and direct industry placement linkages across Bihar and India.",
        principalQuote: "Our mission at Government ITI Madhubani Sadar is to bridge the gap between rural youth potential and modern industrial demand through disciplined workshop training and technical excellence.",
        aboutPara1: "Established under the Youth Employment and Skill Development Department, Government of Bihar, <strong>Government ITI Madhubani Sadar</strong> stands as a premier technical training hub in the Mithila region. Operating under the guidelines of the Directorate General of Training (DGT) and National Council for Vocational Training (NCVT), the institute offers structured 1-year and 2-year engineering trades.",
        aboutPara2: "Along with core trade theory and intensive workshop practicals, trainees receive dedicated instruction in <strong>Workshop Calculation & Science (WCS)</strong>, <strong>Engineering Drawing (ED)</strong>, and <strong>Employability Skills (ES)</strong> to prepare them for both public sector technical recruitment (Indian Railways, SAIL, IOCL, BSPHCL) and private sector manufacturing."
    },

    // 1B. HERO BANNER SLIDER (3–4 Sliding Photos)
    // Aapki purani 'media/campus-banner.jpg' pehle slide par rahegi.
    // Baaki 3 photos is naam se 'media/' folder me upload kar dein—wo apne aap slide hongi!
    bannerSlides: [
        { file: "media/campus-banner.jpg", title: "Government ITI Madhubani Sadar Campus" },
        { file: "media/campus-banner-2.jpg", title: "Workshop & Practical Training" },
        { file: "media/campus-banner-3.jpg", title: "Smart Labs & Academic Block" },
        { file: "media/campus-banner-4.jpg", title: "Campus Events & Convocation" }
    ],

    // 2. TOP RUNNING NEWS TICKER (MARQUEE)
    marqueeUpdates: [
        "Pancham Dikshant Samaroh (5th Convocation Ceremony) 2026 successfully organized at Govt. ITI Madhubani Sadar.",
        "BCECEB ITICAT Admissions & Document Verification Guidelines for New Academic Session.",
        "NCVT AITT CBT Examination Hall Ticket & Practical Assessment Schedule Released."
    ],

    // 3. NOTICE BOARD & CIRCULARS
    notices: [
        {
            title: "Pancham Dikshant Samaroh (5th Convocation) 2026 - Certificate Distribution Notice",
            date: "Nov 2026",
            category: "event",
            isNew: true,
            summary: "All passed-out trainees of NCVT sessions are informed to collect their NTC certificates and medals from the administrative office.",
            details: "All passed-out trainees of Fitter, Electrician, Electronic Mechanic, ICTSM, Mechanic Diesel, and Welder trades are notified that National Trade Certificates (NTC) distributed during the 5th Convocation Ceremony are available at the Academic Section during working hours (10:00 AM - 5:00 PM). Please bring your NCVT Admit Card and ID proof.",
            pdfFile: ""
        },
        {
            title: "Internal Sessional Assessment & Workshop Practical File Submission",
            date: "Dec 2026",
            category: "exam",
            isNew: false,
            summary: "Mandatory attendance (minimum 80%) and practical job completion required prior to AITT CBT hall ticket generation.",
            details: "Trainees of all 1st and 2nd Year trades must submit their completed Practical Job Records, Engineering Drawing sheets, and Workshop Calculation assignments to their respective Trade Instructors before the sessional lock date on NCVT MIS.",
            pdfFile: ""
        },
        {
            title: "BCECEB ITICAT Counselling & Physical Document Verification Checklist",
            date: "Session 2026-28",
            category: "admission",
            isNew: false,
            summary: "Checklist of required original certificates (Matriculation, Caste, Residential, ITICAT Rank Card, Aadhaar) for newly allotted candidates.",
            details: "Candidates allotted seats at Government ITI Madhubani Sadar through BCECEB ITICAT counselling must report with: 1. ITICAT Admit Card & Rank Card, 2. Allotment Order, 3. Class 10th Marksheet & Certificate, 4. Caste & Residential Certificate, 5. SLC/CLC, 6. 6 Passport Size Photographs, 7. Aadhaar Card.",
            pdfFile: ""
        },
        {
            title: "PM National Apprenticeship Mela (PMNAM) Registration Drive",
            date: "Ongoing",
            category: "apprenticeship",
            isNew: false,
            summary: "All final year and passed-out trainees are advised to complete 100% profile verification on apprenticeshipindia.gov.in.",
            details: "Trainees seeking apprenticeship opportunities in Indian Railways, IOCL, NTPC, BHEL, and leading private manufacturing industries must register on the NAPS portal with verified Aadhaar and bank details.",
            pdfFile: ""
        }
    ],

    // 4. ADMINISTRATION (PRINCIPAL & VICE-PRINCIPAL)
    administration: [
        {
            role: "Principal",
            initials: "PCP",
            name: "Prabhat Chandra Prakash",
            subtitle: "Government ITI Madhubani Sadar",
            photo: "media/principal.jpg"
        },
        {
            role: "Vice-Principal",
            initials: "MF",
            name: "Md Faiyazullah",
            subtitle: "Government ITI Madhubani Sadar",
            photo: "media/vice-principal.jpg"
        }
    ],

    // 5. FACULTY & TRADE INSTRUCTORS DIRECTORY (14 SLOTS)
    faculty: [
        {
            name: "Trade Instructor 01",
            designation: "Instructor (Fitter)",
            department: "Mechanical Workshop",
            category: "Mechanical",
            photo: "media/faculty-1.jpg"
        },
        {
            name: "Trade Instructor 02",
            designation: "Instructor (Fitter)",
            department: "Mechanical Workshop",
            category: "Mechanical",
            photo: "media/faculty-2.jpg"
        },
        {
            name: "Trade Instructor 03",
            designation: "Instructor (Welder)",
            department: "Welding & Fabrication Shop",
            category: "Mechanical",
            photo: "media/faculty-3.jpg"
        },
        {
            name: "Trade Instructor 04",
            designation: "Instructor (Welder)",
            department: "Welding & Fabrication Shop",
            category: "Mechanical",
            photo: "media/faculty-4.jpg"
        },
        {
            name: "Trade Instructor 05",
            designation: "Instructor (Mechanic Diesel)",
            department: "Automobile & Engine Lab",
            category: "Mechanical",
            photo: "media/faculty-5.jpg"
        },
        {
            name: "Trade Instructor 06",
            designation: "Instructor (Mechanic Diesel)",
            department: "Automobile & Engine Lab",
            category: "Mechanical",
            photo: "media/faculty-6.jpg"
        },
        {
            name: "Trade Instructor 07",
            designation: "Instructor (Electrician)",
            department: "Electrical Machines Lab",
            category: "Electrical",
            photo: "media/faculty-7.jpg"
        },
        {
            name: "Trade Instructor 08",
            designation: "Instructor (Electrician)",
            department: "Electrical Wiring & Power Lab",
            category: "Electrical",
            photo: "media/faculty-8.jpg"
        },
        {
            name: "Trade Instructor 09",
            designation: "Instructor (Electronic Mechanic)",
            department: "Digital & PCB Lab",
            category: "Electrical",
            photo: "media/faculty-9.jpg"
        },
        {
            name: "Trade Instructor 10",
            designation: "Instructor (Electronic Mechanic)",
            department: "Instrumentation & SMD Lab",
            category: "Electrical",
            photo: "media/faculty-10.jpg"
        },
        {
            name: "Trade Instructor 11",
            designation: "Instructor (ICTSM)",
            department: "IT & Networking Smart Lab",
            category: "IT & Allied",
            photo: "media/faculty-11.jpg"
        },
        {
            name: "Trade Instructor 12",
            designation: "Instructor (ICTSM)",
            department: "Hardware & Server Lab",
            category: "IT & Allied",
            photo: "media/faculty-12.jpg"
        },
        {
            name: "Instructor 13",
            designation: "Instructor (WCS & Engg. Drawing)",
            department: "Allied Engineering Section",
            category: "IT & Allied",
            photo: "media/faculty-13.jpg"
        },
        {
            name: "Instructor 14",
            designation: "Instructor (Employability Skills)",
            department: "IT & Soft Skills Cell",
            category: "IT & Allied",
            photo: "media/faculty-14.jpg"
        }
    ],

    // 6. PHOTO & VIDEO GALLERY
    mediaGallery: [
        {
            type: "photo",
            icon: "fa-graduation-cap",
            file: "media/photo-1.jpg",
            title: "Pancham Dikshant Samaroh 2026",
            caption: "5th Convocation Ceremony honoring meritorious NCVT trade graduates with medals and certificates."
        },
        {
            type: "photo",
            icon: "fa-tools",
            file: "media/photo-2.jpg",
            title: "Fitter & Welder Workshop",
            caption: "Heavy machinery bay, precision fitting benches, and structural arc/gas welding booths."
        },
        {
            type: "photo",
            icon: "fa-charging-station",
            file: "media/photo-3.jpg",
            title: "Electrical & Electronics Lab",
            caption: "Equipped with industrial motor-generator sets, transformer benches, oscilloscopes, and PCB stations."
        },
        {
            type: "photo",
            icon: "fa-desktop",
            file: "media/photo-4.jpg",
            title: "IT & ICTSM Smart Lab",
            caption: "High-speed networked computer lab supporting ICTSM practicals, Employability Skills, and CBT mock tests."
        }
    ],

    // 7. TRADES OFFERED (WITH PDF LECTURE NOTES & INSTRUCTION VIDEOS)
    // Har trade ke andar 'pdfs' aur 'videos' list me apni files ya YouTube links add karein:
    // Example:
    //   pdfs: [ { title: "Safety & Hand Tools Notes", file: "media/fitter-notes-1.pdf" } ],
    //   videos: [ { title: "Bench Work Practical", file: "media/fitter-video-1.mp4" } ]
    //   (Ya YouTube link bhi daal sakte hain: file: "https://www.youtube.com/watch?v=..." )
    trades: [
        {
            name: "Fitter (फिटर)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-wrench",
            shortDesc: "Precision benchwork, filing, drilling, lathe machine operations, pipe fitting, hydraulics, pneumatics, and industrial machinery maintenance.",
            details: "Eligibility: Class 10th Pass (Matriculation). Core Skills: Precision measurement (Vernier Caliper, Micrometer), Bench Work, Sheet Metal, Arc & Gas Welding, Lathe Turning, Drilling, Milling, Assembly & Preventive Maintenance. Top Recruiters: Indian Railways (Technician/ALP), SAIL, BHEL, NTPC, Tata Motors.",
            pdfs: [
                { title: "Fitter 1st Year - Lecture Notes (PDF)", file: "media/fitter-notes-1.pdf" }
            ],
            videos: [
                { title: "Fitter Workshop Instruction Video", file: "media/fitter-video-1.mp4" }
            ]
        },
        {
            name: "Electrician (इलेक्ट्रीशियन)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-bolt",
            shortDesc: "Domestic and industrial wiring, AC/DC motors, transformers, switchgear, earthing systems, illumination, and power distribution maintenance.",
            details: "Eligibility: Class 10th Pass (Matriculation). Core Skills: Electrical Circuits, Domestic & Industrial Wiring, Transformer Winding & Testing, Induction & Synchronous Motors, Control Panels, Solar PV Installation. Top Recruiters: BSPHCL, PGCIL, Indian Railways, NTPC, DMRC.",
            pdfs: [
                { title: "Electrician 1st Year - Lecture Notes (PDF)", file: "media/electrician-notes-1.pdf" }
            ],
            videos: [
                { title: "Electrician Lab Instruction Video", file: "media/electrician-video-1.mp4" }
            ]
        },
        {
            name: "Electronic Mechanic (इलेक्ट्रॉनिक मैकेनिक)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-microchip",
            shortDesc: "Analog & digital electronics, SMD soldering, PCB assembly, microcontrollers, power supplies, inverters, and industrial automation instrumentation.",
            details: "Eligibility: Class 10th Pass (Matriculation). Core Skills: Semiconductor Devices, Digital Logic Circuits, Microcontroller Programming, SMD Rework, UPS/Inverter Servicing, Fiber Optics & Communication Systems. Top Recruiters: ISRO, DRDO, BEL, Indian Railways (S&T), Consumer Electronics Firms.",
            pdfs: [
                { title: "Electronic Mechanic - Lecture Notes (PDF)", file: "media/electronics-notes-1.pdf" }
            ],
            videos: [
                { title: "Electronic Mechanic Practical Video", file: "media/electronics-video-1.mp4" }
            ]
        },
        {
            name: "ICTSM (आईसीटीएसएम)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-network-wired",
            shortDesc: "Information & Communication Technology System Maintenance: PC hardware troubleshooting, OS administration, LAN/WAN networking, and server configuration.",
            details: "Eligibility: Class 10th Pass (Matriculation). Core Skills: Computer Hardware Assembly & Repair, Windows/Linux Server Administration, Structured Cabling, Routers & Switches, Network Security & Cloud Basics. Top Recruiters: IT Infrastructure Support, Banking & Telecom Support, Government e-Governance Centers.",
            pdfs: [
                { title: "ICTSM Trade - Lecture Notes (PDF)", file: "media/ictsm-notes-1.pdf" }
            ],
            videos: [
                { title: "ICTSM Lab Instruction Video", file: "media/ictsm-video-1.mp4" }
            ]
        },
        {
            name: "Mechanic Diesel (मैकेनिक डीजल)",
            duration: "1 Year",
            nsqf: "NSQF Level 3.5",
            icon: "fa-truck-monster",
            shortDesc: "Heavy and light diesel engine overhauling, CRDI fuel injection systems, turbochargers, cooling/lubrication circuits, and diagnostic scanning.",
            details: "Eligibility: Class 10th Pass (Matriculation). Core Skills: IC Engine Dismantling & Assembly, Fuel Injection Pump Calibration, CRDI & BS-VI Emission Systems, Heavy Earthmoving & Marine Engines. Top Recruiters: Indian Railways (Diesel Sheds), BRO, State Roadways, Ashok Leyland, Mahindra.",
            pdfs: [
                { title: "Mechanic Diesel - Lecture Notes (PDF)", file: "media/diesel-notes-1.pdf" }
            ],
            videos: [
                { title: "Mechanic Diesel Engine Video", file: "media/diesel-video-1.mp4" }
            ]
        },
        {
            name: "Welder (वेल्डर)",
            duration: "1 Year",
            nsqf: "NSQF Level 3.5",
            icon: "fa-fire",
            shortDesc: "Shielded Metal Arc Welding (SMAW), Oxy-Acetylene gas welding/cutting, MIG/MAG (GMAW), TIG (GTAW), structural fabrication, and weld NDT inspection.",
            details: "Eligibility: Class 8th / 10th Pass as per DGT norms. Core Skills: Arc & Gas Welding in all positions (1G-6G), MIG & TIG Welding, Pipe & Structural Truss Fabrication, Weld Defect Inspection. Top Recruiters: Indian Railways, Mazagon Dock, L&T, ONGC, Heavy Fabrication Plants.",
            pdfs: [
                { title: "Welder Trade - Lecture Notes (PDF)", file: "media/welder-notes-1.pdf" }
            ],
            videos: [
                { title: "Welder Safety & Practical Video", file: "media/welder-video-1.mp4" }
            ]
        }
    ]
};
