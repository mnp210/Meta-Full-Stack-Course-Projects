import { AlertProvider } from './context/AlertContext.jsx';
import Header from './components/Header.jsx';
import LandingSection from './components/LandingSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ContactMeSection from './components/ContactMeSection.jsx';
import Footer from './components/Footer.jsx';
import AlertDialog from './components/AlertDialog.jsx';

export default function App() {
  return (
    <AlertProvider>
      <div className="portfolio-app">
        <Header />
        <main>
          <LandingSection />
          <ProjectsSection />
          <ContactMeSection />
        </main>
        <Footer />
        <AlertDialog />
      </div>
    </AlertProvider>
  );
}
