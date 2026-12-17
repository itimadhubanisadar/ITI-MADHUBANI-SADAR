// =========================================================================
// GOVERNMENT ITI MADHUBANI SADAR - CENTRAL DATA & FOLDER CONTROL FILE (v6)
// =========================================================================

const SITE_DATA = {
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

    // HERO BANNER SLIDER (Purani media/campus-banner.jpg Slide 1 par hi rahegi)
    bannerSlides: [
        { file: "media/campus-banner.jpg", title: "Government ITI Madhubani Sadar Campus" },
        { file: "media/campus-banner-2.jpg", title: "Workshop & Practical Training" },
        { file: "media/campus-banner-3.jpg", title: "Smart Labs & Academic Block" },
        { file: "media/campus-banner-4.jpg", title: "Campus Events & Convocation" }
    ],

    marqueeUpdates: [
        "Pancham Dikshant Samaroh (5th Convocation Ceremony) 2026 successfully organized at Govt. ITI Madhubani Sadar.",
        "BCECEB ITICAT Admissions & Document Verification Guidelines for New Academic Session.",
        "NCVT AITT CBT Examination Hall Ticket & Practical Assessment Schedule Released."
    ],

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

    administration: [
        { role: "Principal", initials: "PCP", name: "Prabhat Chandra Prakash", subtitle: "Government ITI Madhubani Sadar", photo: "media/principal.jpg" },
        { role: "Vice-Principal", initials: "MF", name: "Md Faiyazullah", subtitle: "Government ITI Madhubani Sadar", photo: "media/vice-principal.jpg" }
    ],

    faculty: [
        { name: "Trade Instructor 01", designation: "Instructor (Fitter)", department: "Mechanical Workshop", category: "Mechanical", photo: "media/faculty-1.jpg" },
        { name: "Trade Instructor 02", designation: "Instructor (Fitter)", department: "Mechanical Workshop", category: "Mechanical", photo: "media/faculty-2.jpg" },
        { name: "Trade Instructor 03", designation: "Instructor (Welder)", department: "Welding & Fabrication Shop", category: "Mechanical", photo: "media/faculty-3.jpg" },
        { name: "Trade Instructor 04", designation: "Instructor (Welder)", department: "Welding & Fabrication Shop", category: "Mechanical", photo: "media/faculty-4.jpg" },
        { name: "Trade Instructor 05", designation: "Instructor (Mechanic Diesel)", department: "Automobile & Engine Lab", category: "Mechanical", photo: "media/faculty-5.jpg" },
        { name: "Trade Instructor 06", designation: "Instructor (Mechanic Diesel)", department: "Automobile & Engine Lab", category: "Mechanical", photo: "media/faculty-6.jpg" },
        { name: "Trade Instructor 07", designation: "Instructor (Electrician)", department: "Electrical Machines Lab", category: "Electrical", photo: "media/faculty-7.jpg" },
        { name: "Trade Instructor 08", designation: "Instructor (Electrician)", department: "Electrical Wiring & Power Lab", category: "Electrical", photo: "media/faculty-8.jpg" },
        { name: "Trade Instructor 09", designation: "Instructor (Electronic Mechanic)", department: "Digital & PCB Lab", category: "Electrical", photo: "media/faculty-9.jpg" },
        { name: "Trade Instructor 10", designation: "Instructor (Electronic Mechanic)", department: "Instrumentation & SMD Lab", category: "Electrical", photo: "media/faculty-10.jpg" },
        { name: "Trade Instructor 11", designation: "Instructor (ICTSM)", department: "IT & Networking Smart Lab", category: "IT & Allied", photo: "media/faculty-11.jpg" },
        { name: "Trade Instructor 12", designation: "Instructor (ICTSM)", department: "Hardware & Server Lab", category: "IT & Allied", photo: "media/faculty-12.jpg" },
        { name: "Instructor 13", designation: "Instructor (WCS & Engg. Drawing)", department: "Allied Engineering Section", category: "IT & Allied", photo: "media/faculty-13.jpg" },
        { name: "Instructor 14", designation: "Instructor (Employability Skills)", department: "IT & Soft Skills Cell", category: "IT & Allied", photo: "media/faculty-14.jpg" }
    ],

    // ---------------------------------------------------------------------
    // COLLEGE ACTIVITIES & EVENTS (Har activity ka alag folder: media/activities/<event>/)
    // ---------------------------------------------------------------------
    activities: [
        {
            title: "Republic Day 2026 (गणतंत्र दिवस)",
            date: "26 Jan 2026",
            icon: "fa-flag",
            cover: "media/activities/republic-day/photos/1.jpg",
            description: "Flag hoisting, parade, cultural programs and prize distribution at Govt. ITI Madhubani Sadar.",
            photos: [
                { title: "Flag Hoisting Ceremony", file: "media/activities/republic-day/photos/1.jpg" },
                { title: "Trainees & Staff Group Photo", file: "media/activities/republic-day/photos/2.jpg" }
            ],
            videos: [
                { title: "Republic Day Highlights Video", file: "media/activities/republic-day/videos/1.mp4" }
            ]
        },
        {
            title: "Pancham Dikshant Samaroh 2026",
            date: "Nov 2026",
            icon: "fa-graduation-cap",
            cover: "media/activities/convocation-2026/photos/1.jpg",
            description: "5th Convocation Ceremony honoring meritorious NCVT trade graduates with medals and certificates.",
            photos: [
                { title: "Medal Distribution", file: "media/activities/convocation-2026/photos/1.jpg" },
                { title: "Stage & Chief Guest Address", file: "media/activities/convocation-2026/photos/2.jpg" }
            ],
            videos: [
                { title: "Convocation Ceremony Video", file: "media/activities/convocation-2026/videos/1.mp4" }
            ]
        },
        {
            title: "Independence Day (स्वतंत्रता दिवस)",
            date: "15 Aug 2026",
            icon: "fa-award",
            cover: "media/activities/independence-day/photos/1.jpg",
            description: "Independence Day celebration, tree plantation drive and patriotic cultural performances.",
            photos: [
                { title: "Flag Hoisting", file: "media/activities/independence-day/photos/1.jpg" }
            ],
            videos: []
        },
        {
            title: "Vishwakarma Puja & Workshop Exhibition",
            date: "17 Sep 2026",
            icon: "fa-tools",
            cover: "media/activities/vishwakarma-puja/photos/1.jpg",
            description: "Annual Vishwakarma Puja celebration and live working-model project exhibition by all trades.",
            photos: [
                { title: "Workshop Decoration & Puja", file: "media/activities/vishwakarma-puja/photos/1.jpg" }
            ],
            videos: []
        }
    ],

    // ---------------------------------------------------------------------
    // TRADES WITH NESTED FOLDERS: videos/ | pdfs/ | photos/ | notices
    // ---------------------------------------------------------------------
    trades: [
        {
            name: "Fitter (फिटर)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-wrench",
            shortDesc: "Precision benchwork, filing, drilling, lathe machine operations, pipe fitting, hydraulics, pneumatics, and industrial machinery maintenance.",
            details: "Eligibility: Class 10th Pass. Core Skills: Precision measurement, Bench Work, Sheet Metal, Arc & Gas Welding, Lathe Turning, Drilling, Milling, Assembly & Maintenance.",
            videos: [
                { title: "Lecture 01 - Safety & Hand Tools", file: "media/trades/fitter/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "Fitter 1st Year - Safety Notes (PDF)", file: "media/trades/fitter/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "Fitter Workshop Bench", file: "media/trades/fitter/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "Fitter Practical Job Submission", date: "Dec 2026", details: "All Fitter 1st & 2nd Year trainees must submit their completed job files and vernier caliper practical records.", pdfFile: "" }
            ]
        },
        {
            name: "Electrician (इलेक्ट्रीशियन)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-bolt",
            shortDesc: "Domestic and industrial wiring, AC/DC motors, transformers, switchgear, earthing systems, illumination, and power distribution maintenance.",
            details: "Eligibility: Class 10th Pass. Core Skills: Electrical Circuits, Domestic & Industrial Wiring, Transformer Winding, Motors, Control Panels, Solar PV.",
            videos: [
                { title: "Lecture 01 - Electrical Safety", file: "media/trades/electrician/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "Electrician 1st Year - Circuit Notes (PDF)", file: "media/trades/electrician/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "Electrical Lab Setup", file: "media/trades/electrician/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "Electrician Lab Safety Rules", date: "Dec 2026", details: "Rubber mats, insulated shoes, and proper PPE are mandatory before working on live panels.", pdfFile: "" }
            ]
        },
        {
            name: "Electronic Mechanic (इलेक्ट्रॉनिक मैकेनिक)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-microchip",
            shortDesc: "Analog & digital electronics, SMD soldering, PCB assembly, microcontrollers, power supplies, inverters, and industrial automation.",
            details: "Eligibility: Class 10th Pass. Core Skills: Semiconductor Devices, Digital Logic Circuits, Microcontrollers, SMD Rework, UPS/Inverter Servicing.",
            videos: [
                { title: "Lecture 01 - SMD Soldering Basics", file: "media/trades/electronics/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "Electronic Mechanic Notes (PDF)", file: "media/trades/electronics/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "Electronics & PCB Lab", file: "media/trades/electronics/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "PCB Soldering Practical Schedule", date: "Dec 2026", details: "Bring your SMD component kit and observation notebook to Lab Room 2.", pdfFile: "" }
            ]
        },
        {
            name: "ICTSM (आईसीटीएसएम)",
            duration: "2 Years",
            nsqf: "NSQF Level 4",
            icon: "fa-network-wired",
            shortDesc: "PC hardware troubleshooting, OS administration, LAN/WAN networking, and server configuration.",
            details: "Eligibility: Class 10th Pass. Core Skills: Hardware Assembly, Windows/Linux Administration, Structured Cabling, Routers & Switches, Network Security.",
            videos: [
                { title: "Lecture 01 - PC Hardware Overview", file: "media/trades/ictsm/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "ICTSM Networking Notes (PDF)", file: "media/trades/ictsm/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "ICTSM Smart Computer Lab", file: "media/trades/ictsm/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "CBT Mock Test Schedule", date: "Dec 2026", details: "75-question NCVT CBT pattern mock test will be conducted in the IT Smart Lab.", pdfFile: "" }
            ]
        },
        {
            name: "Mechanic Diesel (मैकेनिक डीजल)",
            duration: "1 Year",
            nsqf: "NSQF Level 3.5",
            icon: "fa-truck-monster",
            shortDesc: "Heavy and light diesel engine overhauling, CRDI fuel injection systems, turbochargers, cooling/lubrication circuits.",
            details: "Eligibility: Class 10th Pass. Core Skills: IC Engine Dismantling & Assembly, Fuel Injection Pump Calibration, CRDI & BS-VI Emission Systems.",
            videos: [
                { title: "Lecture 01 - 4-Stroke Diesel Engine", file: "media/trades/diesel/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "Mechanic Diesel Notes (PDF)", file: "media/trades/diesel/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "Diesel Engine Workshop", file: "media/trades/diesel/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "Engine Overhauling Practical Notice", date: "Dec 2026", details: "Trainees must wear workshop aprons during engine dismantling sessions.", pdfFile: "" }
            ]
        },
        {
            name: "Welder (वेल्डर)",
            duration: "1 Year",
            nsqf: "NSQF Level 3.5",
            icon: "fa-fire",
            shortDesc: "Shielded Metal Arc Welding (SMAW), Oxy-Acetylene gas welding/cutting, MIG/MAG, TIG, and structural fabrication.",
            details: "Eligibility: Class 8th/10th Pass. Core Skills: Arc & Gas Welding (1G-6G), MIG & TIG Welding, Pipe & Structural Truss Fabrication, NDT Inspection.",
            videos: [
                { title: "Lecture 01 - Arc Welding Safety", file: "media/trades/welder/videos/lecture-1.mp4" }
            ],
            pdfs: [
                { title: "Welder Trade Notes (PDF)", file: "media/trades/welder/pdfs/notes-1.pdf" }
            ],
            photos: [
                { title: "Welding Booth & Fabrication", file: "media/trades/welder/photos/photo-1.jpg" }
            ],
            notices: [
                { title: "Welding Project Exhibition Notice", date: "Dec 2026", details: "Submit your welding joint specimens and small-scale structural bridge models for internal grading.", pdfFile: "" }
            ]
        }
    ]
};
