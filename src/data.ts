export interface ProfileData {
  name: string;
  nameBn: string;
  title: string;
  titleBn: string;
  institution: string;
  institutionBn: string;
  email: string;
  phone: string;
  address: string;
  addressBn: string;
  officeHours: string;
  officeHoursBn: string;
  aboutText: string;
  aboutTextBn: string;
  academicMission: string;
  academicMissionBn: string;
  academicVision: string;
  academicVisionBn: string;
  degrees: Array<{
    degree: string;
    degreeBn: string;
    institution: string;
    institutionBn: string;
    year: string;
    result: string;
    resultBn: string;
    achievements: string[];
    achievementsBn: string[];
  }>;
  skills: Array<{
    name: string;
    category: string;
    level: number; // 0-100
  }>;
  experiences: Array<{
    role: string;
    roleBn: string;
    institution: string;
    institutionBn: string;
    period: string;
    periodBn: string;
    responsibilities: string[];
    responsibilitiesBn: string[];
  }>;
  projects: Array<{
    title: string;
    titleBn: string;
    description: string;
    descriptionBn: string;
    tech: string[];
    link?: string;
  }>;
  galleryVideos: Array<{
    title: string;
    type: "teaching" | "event" | "lab";
    embedUrl: string;
  }>;
}

export const sabyasachiProfile: ProfileData = {
  name: "Sabyasachi Bairagi",
  nameBn: "সব্যসাচী বৈরাগী",
  title: "Lecturer (ICT)",
  titleBn: "প্রভাষক (আইসিটি)",
  institution: "Dumuria College, Khulna",
  institutionBn: "ডুমুরিয়া কলেজ, খুলনা",
  email: "sachi.lecturer@gmail.com",
  phone: "+8801717585094",
  address: "Department of ICT, Dumuria College, Dumuria, Khulna, Bangladesh",
  addressBn: "আইসিটি বিভাগ, ডুমুরিয়া কলেজ, ডুমুরিয়া, খুলনা, বাংলাদেশ",
  officeHours: "Saturday - Thursday, 09:00 AM - 03:00 PM",
  officeHoursBn: "শনিবার - বৃহস্পতিবার, সকাল ০৯:০০ - দুপুর ০৩:০০",
  aboutText: "Sabyasachi Bairagi is a passionate and student-centric ICT Lecturer (Information and Communication Technology) at Dumuria College, Khulna, Bangladesh. Over the past decade, he has played a pivotal role in digital education reform, training thousands of young minds in the fundamentals of computing, algorithm structures, web technologies (HTML, CSS), and database management systems (SQL). Driven by the vision of a digitally empowered Bangladesh, Sabyasachi merges academic theories with modern software engineering concepts. He is actively involved in training workshops, developing content for digital classrooms, and maintaining the institutional automation systems.",
  aboutTextBn: "সব্যসাচী বৈরাগী হলেন ডুমুরিয়া কলেজ, খুলনা-এর একজন অত্যন্ত নিবেদিতপ্রাণ এবং শিক্ষার্থীবান্ধব তথ্য ও যোগাযোগ প্রযুক্তি (ICT) বিষয়ের প্রভাষক। গত প্রায় এক দশক ধরে তিনি তৃণমূল পর্যায়ে ডিজিটাল শিক্ষা সংস্কারে গুরুত্বপূর্ণ ভূমিকা পালন করছেন এবং হাজার হাজার তরুণ শিক্ষার্থীকে কম্পিউটিংয়ের মৌলিক বিষয়াবলি, অ্যালগরিদম কাঠামো, ওয়েব প্রযুক্তি (HTML/CSS) এবং ডেটাবেজ ম্যানেজমেন্ট সিস্টেম (SQL) শিক্ষাদানে অনুপ্রাণিত করছেন। একটি সমৃদ্ধ ও ডিজিটালি সাবলম্বী বাংলাদেশ গড়ে তুলতে তিনি প্রাতিষ্ঠানিক সিলেবাসের পাশাপাশি আধুনিক সফটওয়্যার ইঞ্জিনিয়ারিংয়ের ধারণা নিয়ে কাজ করেন। এছাড়াও তিনি বিভিন্ন প্রশিক্ষণ কর্মশালা পরিচালনা, ই-লার্নিং কন্টেন্ট তৈরি এবং কলেজের প্রাতিষ্ঠানিক ডিজিটাল ডাটাবেজ সুরক্ষায় সম্পৃক্ত রয়েছেন।",
  academicMission: "To simplify complex computer science and tech concepts for college students, bridging the gap between root-level education and high-tier industry standards through digital teaching innovations.",
  academicMissionBn: "কলেজ স্তরের শিক্ষার্থীদের কাছে জটিল কম্পিউটার সায়েন্স ও আইসিটি তত্ত্বসমূহ অত্যন্ত সহজভাবে উপস্থাপন করা এবং ডিজিটাল শিক্ষাদানের মাধ্যমে তৃণমূলের শিক্ষার্থীদের আধুনিক ইন্ডাস্ট্রির উপযোগী করে তোলা।",
  academicVision: "To empower every student with computational thinking skills and tech literacy, cultivating a future-ready generation of innovative software developers, administrators, and digitally ethical citizens.",
  academicVisionBn: "প্রতিটি শিক্ষার্থীকে কম্পিউটেশনাল চিন্তাভাবনা ও তথ্যপ্রযুক্তিতে দক্ষ করে গড়ে তোলা, যাতে তারা আগামী দিনের উদ্ভাবনী সফটওয়্যার ডেভেলপার, প্রযুক্তিবিদ ও সুনাগরিক হিসেবে আত্মপ্রকাশ করতে পারে।",
  
  degrees: [
    {
      degree: "Master of Science (M.Sc.) in Computer Science and Engineering",
      degreeBn: "এম.এস.সি. কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
      institution: "Khulna University, Khulna",
      institutionBn: "খুলনা বিশ্ববিদ্যালয়, খুলনা",
      year: "2012",
      result: "First Class with Distinction",
      resultBn: "সম্মানসহ প্রথম শ্রেণী",
      achievements: [
        "Specialized in Advanced Web Engineering and Educational Technologies.",
        "Published research exploration on ICT integration in rural secondary education."
      ],
      achievementsBn: [
        "অ্যাডভান্সড ওয়েব ইঞ্জিনিয়ারিং ও এডুকেশনাল টেকনোলজির ওপর বিশেষ গবেষণা সম্পন্ন।",
        "গ্রামীণ মাধ্যমিক স্তরে আইসিটি শিক্ষা নিয়ে প্রবন্ধ প্রকাশ।"
      ]
    },
    {
      degree: "Bachelor of Science (B.Sc.) in Computer Science and Engineering",
      degreeBn: "বি.এস.সি. কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
      institution: "Khulna University, Khulna",
      institutionBn: "খুলনা বিশ্ববিদ্যালয়, খুলনা",
      year: "2010",
      result: "CGPA 3.82 out of 4.00",
      resultBn: "সিজিপিএ ৩.৮২ (৪.০০ এর মধ্যে)",
      achievements: [
        "Dean's Award Recipient for Academic Merit.",
        "Champion of Inter-Departmental Web Development Olympiad."
      ],
      achievementsBn: [
        "মেধার স্বীকৃতিস্বরূপ ডিনস অ্যাওয়ার্ড অর্জন।",
        "আন্তঃবিভাগীয় ওয়েব ডেভেলপমেন্ট অলিম্পিয়াডে চ্যাম্পিয়ন।"
      ]
    }
  ],

  skills: [
    { name: "ICT Teaching & Pedagogy", category: "Academic", level: 95 },
    { name: "Presentation & Graphic Design", category: "Academic", level: 88 },
    { name: "HTML5 / CSS3", category: "Web Technology", level: 95 },
    { name: "JavaScript (ES6+)", category: "Web Technology", level: 90 },
    { name: "PHP & Laravel Framework", category: "Web Technology", level: 85 },
    { name: "MySQL & SQL Querying", category: "Database", level: 88 },
    { name: "AI Tools & Prompt Engineering", category: "Modern Tech", level: 90 },
    { name: "Software Development", category: "Modern Tech", level: 82 }
  ],

  experiences: [
    {
      role: "Lecturer (ICT)",
      roleBn: "প্রভাষক (আইসিটি)",
      institution: "Dumuria College, Khulna, Bangladesh",
      institutionBn: "ডুমুরিয়া কলেজ, খুলনা, বাংলাদেশ",
      period: "2013 - Present",
      periodBn: "২০১৩ - বর্তমান",
      responsibilities: [
        "Conducting interactive lectures in Information and Communication Technology (ICT) for Intermediate/HSC students.",
        "Overseeing the institution's primary computer laboratories, organizing technical workshops and digital literacy campaigns.",
        "Pioneering Dumuria College's Digital Admission portal and digital profile management systems.",
        "Preparing high-quality digital slides, multi-media content, and visual learning aids aligned with national curricula."
      ],
      responsibilitiesBn: [
        "উচ্চ মাধ্যমিক (HSC) পর্যায়ের শিক্ষার্থীদের তথ্য ও যোগাযোগ প্রযুক্তি (ICT) বিষয়ের ক্লাসরুম লেকচার গ্রহণ ও মূল্যায়ন।",
        "কলেজের আইসিটি কম্পিউটার ল্যাবরেটরি দক্ষতার সাথে পরিচালনা এবং শিক্ষার্থীদের নিয়ে প্রযুক্তিভিত্তিক ক্যাম্পেইন আয়োজন।",
        "ডুমুরিয়া কলেজের ডিজিটাল ভর্তি পোর্টাল ও প্রাতিষ্ঠানিক ডিজিটাল প্রোফাইল সিস্টেমের কারিগরি উন্নয়ন।",
        "জাতীয় শিক্ষাক্রমের আলোকে দৃষ্টিনন্দন মাল্টিমিডিয়া স্লাইড এবং ডিজিটাল লার্নিং মেটেরিয়াল তৈরি।"
      ]
    },
    {
      role: "Academic Coordinator & IT Consultant",
      roleBn: "একাডেমিক কো-অর্ডিনেটর এবং আইটি পরামর্শক",
      institution: "Education Board Digital Learning Initiatives (Part-time)",
      institutionBn: "শিক্ষা বোর্ড ডিজিটাল লার্নিং কার্যক্রম (খণ্ডকালীন)",
      period: "2018 - 2021",
      periodBn: "২০১৮ - ২০২১",
      responsibilities: [
        "Trained 100+ rural school and college teachers on implementing AI Tools and Interactive Slides in pedagogy.",
        "Contributed to building standard mock exams and test-creation databases.",
        "Developed web-based learning modules used during online learning transitions."
      ],
      responsibilitiesBn: [
        "১০০-এরও বেশি গ্রামীণ স্কুল-কলেজের শিক্ষকদের ক্লাসরুমে কৃত্রিম বুদ্ধিমত্তা (AI) এবং ইন্টারেক্টিভ স্লাইড ব্যবহারের প্রশিক্ষণ প্রদান।",
        "ডিজিটাল এক্সাম ডাটাবেজ এবং আদর্শ প্রশ্নব্যাংক তৈরিতে ভূমিকা পালন।",
        "অনলাইন শিক্ষার ক্রান্তিলগ্নে ওয়েব-বেসড শিক্ষা মডিউল তৈরি।"
      ]
    }
  ],

  projects: [
    {
      title: "Dumuria College Digital Student Record (DCDSR)",
      titleBn: "ডুমুরিয়া কলেজ ডিজিটাল স্টুডেন্ট রেকর্ড (DCDSR)",
      description: "A fast, fully localized student management system in PHP & Laravel allowing administrators to update grades, manage attendance logs, and compile HSC exam summaries safely.",
      descriptionBn: "PHP এবং Laravel দিয়ে তৈরি ডুমুরিয়া কলেজের নিজস্ব স্টুডেন্ট রেকর্ড সিস্টেম, যা দিয়ে সহজেই শিক্ষার্থীদের হাজিরা ও বোর্ড পরীক্ষার রেজাল্ট ট্র্যাকিং করা সম্ভব।",
      tech: ["Laravel", "MySQL", "Tailwind CSS", "AOS"],
      link: "#"
    },
    {
      title: "Bangla Grammar Learning App (BGLA)",
      titleBn: "বাংলা ব্যাকরণ শিখন অ্যাপ (BGLA)",
      description: "An interactive, visual web app designed to teach intermediate students Bangla grammatical rules through animated cards, quizzes, and structured paths.",
      descriptionBn: "শিক্ষার্থীদের সহজে বাংলা ব্যাকরণ শেখানোর উপযোগী একটি ওয়েব প্ল্যাটফর্ম, যাতে রয়েছে ইন্টারেক্টিভ কুইজ ও চমৎকার অ্যানিমেশন।",
      tech: ["React.js", "Tailwind CSS", "Motion"],
      link: "#"
    },
    {
      title: "HSC ICT Online Companion",
      titleBn: "উচ্চ মাধ্যমিক আইসিটি অনলাইন সহায়িকা",
      description: "A online sandbox website where students can run standard HTML5 templates, simulate basic gates, and evaluate CSS scripts directly on their smartphones.",
      descriptionBn: "উচ্চ মাধ্যমিক পর্যায়ের শিক্ষার্থীদের জন্য একটি অনলাইন পোর্টাল যেখানে মোবাইলের মাধ্যমেই HTML কোড রান করা ও বেসিক গেট সিমুলেশন করা সম্ভব।",
      tech: ["HTML5", "CSS3", "JavaScript"],
      link: "#"
    }
  ],

  galleryVideos: [
    {
      title: "Inauguration of Smart ICT Lab - Dumuria College",
      type: "lab",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Standard high-quality placeholder for profile
    },
    {
      title: "Conducting HSC Seminar on HTML & CSS Elements",
      type: "teaching",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ]
};
