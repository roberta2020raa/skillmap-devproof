import Cabecalho from '../components/Cabecalho';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import AgentSection from '../components/AgentSection';
import HowItWorksSection from '../components/HowItWorksSection';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';

function LandingPage({ theme, toggleTheme }) {
  return (
    <div
      id="inicio"
      className="relative isolate overflow-clip
          before:absolute before:-top-55 before:-right-40 before:-z-10 before:size-155
          before:rounded-full before:border before:border-fundo before:bg-primaria/14 before:pointer-events-none
          after:absolute after:top-140 after:-left-55 after:-z-10 after:size-130
          after:rounded-full after:bg-secundaria/10 after:pointer-events-none"
    >
      <Cabecalho theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ProblemSection />
        <AgentSection />
        <HowItWorksSection />
      </main>
      <div className="relative isolate overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primaria/10 md:size-96 xl:size-[480px]"
        />
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}
export default LandingPage;
