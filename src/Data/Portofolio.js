import {FaEnvelope, FaGithub, FaLinkedin, FaInstagram, FaWhatsapp} from "react-icons/fa";

export const profile = {
  name: 'Muhammad Abdul Aziz',
  initials: 'LD',
  role: 'Independent Consultant',
  tagline: 'Trust Your Instincts grounded in practice, sharp enough to catch quiet issues early and keep things running steadily.',
  cvUrl: 'https://drive.google.com/file/d/1c6eRqNSFfIU3HTaLvosh5FAwtCSgfF_Q/view?usp=drivesdk',
  photo: '/FotoProfil.webp',
  about: [
    "I am Muhammad Abdul Aziz, a 2025 Computer Engineering graduate from Universitas Pendidikan Indonesia (UPI) Cibiru with a GPA of 3.75. Throughout my studies and hands-on projects, I have focused on building practical, reliable technology that bridges physical hardware with connected software systems.",
    "My core expertise spans three main areas: Intelligent Devices, Embedded Systems, and Computer & Network Security. Working close to hardware and network infrastructure requires more than just following technical manuals—it demands sharp troubleshooting intuition to spot anomalies early, optimize firmware behavior, and design resilient, well-protected networks.",
    "Guided by the principle Trust Your Instincts, I combine structured engineering analysis with technical intuition when solving complex problems. Whether prototyping smart embedded solutions or hardening network environments, I believe confident, well-tested decisions lead to systems that are stable, secure, and ready for real-world deployment.",
  ],
  stats: [
    {value: "3.75", label: "GPA Score"},
    {value: "3", label: "Tech Pillars"},
    {value: "2025", label: "Years Graduated"},
  ],
  focusArea:[
    {title: "Intelligent Devices", description: "Designing and prototyping connected devices that sense, process, and respond to real-world conditions with practical reliability."},
    {title: "Embedded System", description: "Developing and integrating firmware with hardware components so microcontrollers and devices run smoothly, efficiently, and predictably."},
    {title: "Network and Security Network", description: "Configuring structured computer networks and applying security awareness to keep data transmission stable, controlled, and protected."}
  ],
  domain:["IoT & Smart Hardware", "System Troubleshooting", "Hardware & Software", "Network Security", "Data Analysis"],
};

export const navLinks = [
  {id: "about", label: "About"},
  {id: "certificates", label: "Skills"},
  {id: "projects", label: "Projects"},
  {id: "contact", label: "Contact"},
]

export const skills = [
{
  title: "Intelligent Devices",
  deskription: "I have experience in designing and developing intelligent devices that can sense, process, and respond to their environment.",
  items:["Arduino", "Raspberry Pi", "ESP32"],
},
{
  title: "Embedded Systems",
  deskription: "I have experience in developing and programming embedded systems that can control and monitor various devices and systems.",
  items:["C/C++", "Python", "ARM Cortex"],
},
{
  title: "Network and Security Network",
  deskription: "I have experience in configuring and securing computer networks that can ensure reliable and secure communication between devices and systems.",
  items:["Cisco", "Mikrotik", "Linux"],
}
]

export const contacts = [
  {label:"Email", 
   handle:"muh.abdula862@gmail.com", 
   url:"mailto:muh.abdula862@gmail.com", 
   icon: FaEnvelope, 
   color:"hover:text-red-500"
  },
  {label:"Instagram", 
   handle:"@muh.abdula862", 
   url:"https://www.instagram.com/muh.abdula862/", 
   icon: FaInstagram, 
   color:"hover:text-blue-500"
  },
  {label:"Whatsapp", 
   handle:"0831-8593-2155", 
   url:"https://wa.me/083185932155", 
   icon: FaWhatsapp, 
   color:"hover:text-green-500"
  },
  {label:"Github", 
   handle:"@LUBDA862", 
   url:"https://github.com/lubda", 
   icon: FaGithub, 
   color:"hover:text-blue-500"
  },
  {label:"Linkedin", 
   handle:"@LUBDA862", 
   url:"https://www.linkedin.com/in/muhammad-abdul-aziz-a55603184/", 
   icon: FaLinkedin, 
   color:"hover:text-blue-500"
  },
]

export const certificates = [
  {
    id: 1,
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "Mikrotikls SIA",
    year: "2024",
    description:
      "Sertifikasi internasional kompetensi jaringan komputer meliputi konfigurasi MikroTik RouterOS, routing, firewall, manajemen bandwidth, dan keamanan jaringan (No. Sertifikat: 2408NA2753).",
    image: "https://drive.google.com/thumbnail?id=1QqJBQ07DTz7WpkcGIkKU1_UFBYZZhkNR&sz=w1000",
    driveLink: "https://drive.google.com/file/d/1GbgBg80QtVVnXN-zGXVNsqJRS4xKjI82/view?usp=drive_link",
    tags: ["MTCNA", "MikroTik", "Routing & Firewall"],
  },
  {
    id: 2,
    title: "Content Writer Internship Program",
    issuer: "Luarsekolah",
    year: "2025",
    description:
      "Menyelesaikan program magang Content Writer yang mencakup riset kata kunci, analisis kompetitor, pembuatan konten, copywriting, dan analisis audiens dengan nilai akhir 86.25.",
    image: "https://drive.google.com/thumbnail?id=1kQ4i3XNcoFI-GwsYGFtarRnvKXMLFita&sz=w1000",
    driveLink: "https://drive.google.com/file/d/1Bq3CRrK-47ErI8Z4gXNrHHE9Defpja7s/view?usp=drive_link",
    tags: ["Content Writing", "Keyword Analysis", "Copywriting"],
  },
  {
    id: 3,
    title: "IBM SkillsBuild for AI & Cybersecurity (MSIB Angkatan 6)",
    issuer: "PT Hacktivate Teknologi Indonesia (Hacktiv8)",
    year: "2024",
    description:
      "Studi Independen Bersertifikat (Februari – Juni 2024) yang mencakup konsep AI, NLP & Computer Vision, Machine Learning & Deep Learning di IBM Watsonx.ai, AI Ethics, serta Cybersecurity Offense & Defense.",
    image: "https://drive.google.com/thumbnail?id=1UMS-Ach0zfJ1HrbxMLNWQpsEdfBAZZiv&sz=w1000",
    driveLink: "https://drive.google.com/file/d/1CtHVzu8zYMUkOSUGI-wApCk8rkBBGhV_/view?usp=drive_link",
    tags: ["AI & Machine Learning", "Cybersecurity", "IBM Watsonx.ai"],
  },
];