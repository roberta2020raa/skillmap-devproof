import DiagnosticCard from './DiagnosticCard';
import { Link } from 'react-router';

function Hero() {
  return (
    // No desktop, desconta os 46px da marca e os 32px de padding do cabeçalho.
    <section className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[calc(100vh-78px)] content-start gap-8 px-4 md:px-8 xl:px-20 py-4">
      <div>
        <p className="text-primaria font-principal uppercase text-center text-xs border-2 mb-6 border-primaria inline-block rounded-full px-3 py-3">
          para estudantes e quem está em transição de carreira
        </p>
        <h1 className="text-texto font-extrabold text-3xl max-[330px]:text-[1.75rem] md:text-5xl lg:text-[min(3rem,4.3vw)] xl:text-[min(3.75rem,4.17vw)]">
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
          <Link
            to="/login"
            className=" bg-primaria text-black text-center font-extrabold text-sm px-4 py-4 rounded-xl cursor-pointer hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
          >
            Iniciar minha análise
          </Link>
          <a
            href="#diagnostico"
            className=" bg-texto text-black text-center font-extrabold text-sm px-4 py-4 rounded-xl cursor-pointer hover:opacity-80 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
          >
            Ver um diagnóstico de exemplo
          </a>
        </div>
        <p className="text-gray-400 text-sm font-normal mt-6 max-w-xl">
          Acesso demonstrativo · Somente repositórios públicos · Nenhuma conclusão sem evidências
        </p>
      </div>

      <DiagnosticCard />
    </section>
  );
}
export default Hero;
