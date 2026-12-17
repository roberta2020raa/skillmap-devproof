import Cabecalho from '../components/Cabecalho';
import Hero from '../components/hero';
import ProblemSection from '../components/ProblemSection';
import AgentSection from '../components/AgentSection';
import HowItWorksSection from '../components/HowItWorksSection';

function LandingPage() {
  return (
    <>
      <div
        className="
      relative
      isolate
      overflow-hidden
       
    min-h-screen
    before:w-155
    before:h-155
    before:-top-55
    before:-right-40
    before:bg-primaria/14
    before:rounded-full
    before:absolute
    before:-z-10
    before:content-['']
    before:pointer-events-none
    before:border
    before:border-fundo

    after:w-130
    after:h-130
    after:-left-55
    after:top-140
    after:bg-secundaria/10
    after:absolute
    after:-z-10
    after:rounded-full
    after:pointer-events-none
    after:content-['']
"
      >
        <Cabecalho />
        <Hero />
      </div>

      <ProblemSection />
      <AgentSection />
      <HowItWorksSection />
    </>
  );
}
export default LandingPage;
