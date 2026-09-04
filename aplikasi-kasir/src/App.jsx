import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ContactForm from './components/ContactForm';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <ServicesSection />
      <Team />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;