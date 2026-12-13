import { useState } from 'react';
import BrochureModal from './components/BrochureModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GrowthCorridor from './components/GrowthCorridor';
import Hero from './components/Hero';
import ImageModal from './components/ImageModal';
import Navbar from './components/Navbar';
import OngoingProjects from './components/OngoingProjects';
import SiteProgressGallery from './components/SiteProgressGallery';
import VillaShowcase from './components/VillaShowcase';

export default function App() {
  const [modalItem, setModalItem] = useState(null);
  const [brochureProject, setBrochureProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <OngoingProjects
          onOpenModal={setModalItem}
          onDownloadBrochure={setBrochureProject}
        />
        <VillaShowcase onOpenModal={setModalItem} />
        <SiteProgressGallery onOpenModal={setModalItem} />
        <GrowthCorridor onOpenModal={setModalItem} />
        <ContactSection />
      </main>
      <Footer />
      <ImageModal item={modalItem} onClose={() => setModalItem(null)} />
      <BrochureModal
        project={brochureProject}
        onClose={() => setBrochureProject(null)}
      />
    </div>
  );
}
