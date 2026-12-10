import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import AudiencePaths from './sections/AudiencePaths';
import Competitions from './sections/Competitions';
import Initiatives from './sections/Initiatives';
import Impact from './sections/Impact';
import LiveProjects from './sections/LiveProjects';
import CollegePartners from './sections/CollegePartners';
import Gallery from './sections/Gallery';
import FAQ from './sections/FAQ';
import JoinCTA from './sections/JoinCTA';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <AudiencePaths />
        <Competitions />
        <Initiatives />
        <Impact />
        <LiveProjects />
        <CollegePartners />
        <Gallery />
        <FAQ />
        <JoinCTA />
      </main>
      <Footer />
    </div>
  );
}
