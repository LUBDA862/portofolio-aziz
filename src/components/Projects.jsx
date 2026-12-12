
import SectionTitle from "./SectionTittle";
import ProjectCard from "./ProjectCard";

export const projects = [
  {
    id: 1,
    title: "Smart Plant Watering & Monitoring System (Fuzzy Logic)",
    category: "Embedded System",
    description:
      "Sistem penyiraman dan monitoring tanaman otomatis berbasis logika fuzzy (2024, mata kuliah Sistem Cerdas Automasi) menggunakan sensor soil moisture dan DHT dengan pemantauan serta kontrol matikan pompa langsung dari aplikasi Blynk IoT.",
    image: "https://drive.google.com/thumbnail?id=1tH4bF_SR9uIFrgp0diVyyBOGXeuhIr_N&sz=w1000",
    gradient: "from-[#13223E] via-[#0C1526] to-orange-950/60",
    tags: ["2024", "Fuzzy Logic", "Blynk IoT", "Moisture & DHT"],
    link: "#projects",
    likes: 12,
  },
  {
    id: 2,
    title: "ESP32 Multi-Tool Network & RFID Device",
    category: "Network Security",
    description:
      "Prototipe alat pengujian jaringan dan akses terinspirasi Flipper Zero (mata kuliah Kejarkom) berbasis ESP32, RFID, dan LCD yang menyediakan menu Packet Monitor, Wi-Fi Analyzer, Beacon Spam, Deauth Detector, dan RFID Clone.",
    image: "https://drive.google.com/thumbnail?id=1vBd-7ZmzPArFtNen2ESuRxiLZaESrR2A&sz=w1000",
    gradient: "from-[#13223E] via-[#0C1526] to-orange-950/60",
    tags: ["ESP32", "RFID & LCD", "Packet Monitor", "Deauth & Beacon"],
    link: "#projects",
    likes: 8,
  },
  {
    id: 3,
    title: "Netflix Audience Review Multiclass NLP Analysis",
    category: "Intelligent Device",
    description:
      "Proyek kolaboratif tim (2024) untuk menganalisis dan mengklasifikasikan ulasan penonton Netflix secara multiclass menggunakan Natural Language Processing (NLP), dengan pelatihan model di Google Colab dan dukungan layanan IBM Cloud.",
    image: "https://drive.google.com/thumbnail?id=1ZK4MlsjB7rb7F9HufQK8G3koFbE5M0lN&sz=w1000",
    gradient: "from-[#13223E] via-[#0C1526] to-orange-950/60",
    tags: ["2024", "Multiclass NLP", "Google Colab", "IBM Cloud"],
    link: "#projects",
    likes: 5,
  },
];

export default function Projects({ items }) {
  const list = Array.isArray(items) && items.length > 0 ? items : projects;

  return (
    <section
      id="projects"
      className="bg-[#060B16] py-20 text-white sm:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow="Projects" title="Selected Works" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((project) => (
            <ProjectCard key={project.id ?? project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}