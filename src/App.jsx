import Navbar from "./components/Navbar";
import SectionTitle from "./components/SectionTittle";
import Hero from "./components/Hero";
import About from "./components/About";
import { profile, navLinks, skills, contacts, certificates} from "./Data/Portofolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Project from "./components/Projects";
import Footer from "./components/Footer";

export default function App(){
  return(
    <>
      <Navbar initials={profile.initials} links={navLinks}/>
        <Hero profile={profile}/>
        <About profile={profile}/>
        <Skills skills={skills} certificates={certificates} />
        <Project/>
        <Contact contacts={contacts}/>
        <Footer name={profile.name || "Muhammad Abdul Aziz"} />
    </>
  );
}