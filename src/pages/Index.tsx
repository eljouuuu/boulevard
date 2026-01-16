import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Menu from '@/components/Menu';
import Lounge from '@/components/Lounge';
import Hospitality from '@/components/Hospitality';
import WhoItsFor from '@/components/WhoItsFor';
import Reviews from '@/components/Reviews';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="grain">
      <Navbar />
      <Hero />
      <Experience />
      <Menu />
      <Lounge />
      <Hospitality />
      <WhoItsFor />
      <Reviews />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
