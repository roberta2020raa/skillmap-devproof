import DiagnosticCard from './DiagnosticCard';

function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 md:px-8 xl:px-20 pt-4 pb-10 md:pb-12 xl:pb-16">
      <div>
        <p className="text-primaria font-principal uppercase text-center text-xs border-2 mb-6 border-primaria inline-block rounded-full px-3 py-3">
          para estudantes e quem está em transição de carreira
        </p>
        <h1 className="text-texto font-extrabold text-[clamp(1.75rem,8vw,1.875rem)] leading-tight md:text-5xl lg:text-[clamp(2.75rem,4.1vw,3.75rem)] lg:leading-none">
          Aprenda. Construa.
          <span className="block">
            <span className="text-primaria">Comprove.</span> Evolua.
          </span>
        </h1>
        <p className="text-texto font-normal text-lg mt-6 leading-relaxed max-w-lg">
          O SkillMap + DevProof transforma conhecimento em competências comprováveis: mapeia o que o
          seu objetivo profissional exige e analisa as evidências técnicas dos seus repositórios
          públicos no GitHub.
        </p>
        <div className="flex flex-col lg:flex-row  gap-4 mt-8">
          <a
            href="#"
            className=" bg-primaria text-black text-center font-semibold text-sm px-4 py-4 rounded-xl cursor-pointer hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
          >
            Iniciar minha análise
          </a>
          <a
            href="#diagnostico"
            className=" bg-texto text-black text-center font-semibold text-sm px-4 py-4 rounded-xl cursor-pointer hover:opacity-80 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
          >
            Ver um diagnóstico de exemplo
          </a>
        </div>
        <p className="text-gray-400 text-sm font-normal mt-6 max-w-xl">
          Diagnóstico demonstrativo com dados de exemplo &middot; Sem cadastro nesta versão
        </p>
      </div>

      <DiagnosticCard />
    </section>
  );
}
export default Hero;
