import { Link } from 'react-router';

function CtaSection() {
  return (
    <section
      aria-labelledby="titulo-cta"
      className="flex flex-col items-center justify-center text-center px-4 py-12 md:px-8 md:py-16 xl:px-20 xl:py-20"
    >
      <h2 id="titulo-cta" className="text-white text-2xl md:text-3xl xl:text-4xl font-extrabold">
        Descubra o que seus projetos já comprovam
      </h2>
      <p className="text-auxiliar text-sm mt-4">
        Leva poucos minutos e o diagnóstico mostra exatamente onde focar em seguida.
      </p>
      <Link
        to="/login"
        className="bg-white text-black text-sm rounded-lg mt-8 px-8 py-3 font-semibold cursor-pointer  hover:bg-primaria hover:text-black  transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaria"
      >
        Iniciar minha análise
      </Link>
    </section>
  );
}
export default CtaSection;
