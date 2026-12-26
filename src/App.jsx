import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { FileWarning, X } from 'lucide-react';
import { About } from './components/About';
import { CinematicPreloader } from './components/CinematicPreloader';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollToTop } from './components/ScrollToTop';
import { Skills } from './components/Skills';
import { StatsCounter } from './components/StatsCounter';
import { handleResumeDownload } from './utils/resumeDownload';

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [resumeToast, setResumeToast] = useState('');

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const onDownloadResume = () => {
    handleResumeDownload((expectedPath) => {
      setResumeToast(
        `Resume PDF not found at "${expectedPath}". Place your PDF file in public/resume/Amrish_Shukla_Resume.pdf to enable direct download.`
      );
      setTimeout(() => setResumeToast(''), 7000);
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      {showPreloader && (
        <CinematicPreloader onComplete={handlePreloaderComplete} />
      )}
      <div className="min-h-screen bg-[#060B18] text-slate-100">
        <CustomCursor />
        <Navbar />

      <main>
        <Hero onDownloadResume={onDownloadResume} />
        <StatsCounter />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact onDownloadResume={onDownloadResume} />
      </main>

      <Footer />

      <ScrollToTop />

      {/* Graceful Resume Missing Notification */}
      {resumeToast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-start gap-3 rounded-2xl border border-blue-400/35 bg-[#0B1530]/95 p-4 text-xs leading-relaxed text-slate-200 shadow-2xl backdrop-blur-xl"
        >
          <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <p className="flex-1">{resumeToast}</p>
          <button
            type="button"
            onClick={() => setResumeToast('')}
            aria-label="Dismiss notification"
            className="cursor-pointer text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      </div>
    </MotionConfig>
  );
}

export default App;
