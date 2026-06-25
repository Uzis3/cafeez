import './index.css';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Menu from './components/Menu';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Location from './components/Location';
import CTABand from './components/CTABand';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <TrustBar />
        <Menu />
        <About />
        <Gallery />
        <Reviews />
        <Location />
        <CTABand />
      </main>
      <Footer />
    </>
  );
}
