import { useState } from "react";
import About from "./components/About";
import BMICalculator from "./components/BMICalculator";
import Contact from "./components/Contact";
import CTABand from "./components/CTABand";
import Facilities from "./components/Facilities";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import JoinModal from "./components/JoinModal";
import Membership from "./components/Membership";
import Navbar from "./components/Navbar";
import Programs from "./components/Programs";
import { BackToTop, ScrollProgress } from "./components/ScrollUtils";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Trainers from "./components/Trainers";
import WhyChooseUs from "./components/WhyChooseUs";
import WorkoutExplorer from "./components/WorkoutExplorer";

function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Pro");

  const openJoin = (plan) => {
    if (plan) setSelectedPlan(plan);
    setJoinOpen(true);
  };

  return (
    <>
      <ScrollProgress />
      <Navbar onJoinClick={() => openJoin()} />

      <main>
        <Hero onJoinClick={() => openJoin()} />
        <About />
        <Programs />
        <WhyChooseUs />
        <Trainers />
        <Membership onSelectPlan={openJoin} />
        <BMICalculator />
        <WorkoutExplorer />
        <Stats />
        <Facilities />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTABand onJoinClick={() => openJoin()} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <JoinModal open={joinOpen} defaultPlan={selectedPlan} onClose={() => setJoinOpen(false)} />
    </>
  );
}

export default App;
