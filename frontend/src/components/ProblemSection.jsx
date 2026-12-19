import ProblemCard from './ProblemCard';
import { Search, List, TriangleAlert, ShieldCheck, Square } from 'lucide-react';

const problemas = [
  {
    id: 1,
    Icon: Search,
    titulo: 'O que aprender?',
    descricao: 'Listas infinitas de tecnologias, sem saber quais são fundamentais para o objetivo.',
  },
  {
    id: 2,
    Icon: List,
    titulo: 'Em que ordem?',
    descricao: 'Estudos sem prioridade: tempo gasto no complementar antes de dominar a base.',
  },
  {
    id: 3,
    Icon: TriangleAlert,
    titulo: 'Onde estão as lacunas?',
    descricao: 'Descobrir o que falta só na entrevista — quando já é tarde para corrigir.',
  },
  {
    id: 4,
    Icon: ShieldCheck,
    titulo: 'Como comprovar?',
    descricao: 'Saber fazer não basta: é preciso demonstrar com projetos e evidências técnicas.',
  },
  {
    id: 5,
    Icon: Square,
    titulo: 'Estudo vira evidência?',
    descricao: 'Transformar horas de estudo em projetos que o mercado consegue avaliar.',
  },
];

function ProblemSection() {
  return (
    <section
      id="problema"
      className="lg:min-h-screen bg-area-clara text-area-clara-texto px-4 py-12 md:px-8 md:py-16 xl:px-20 xl:py-20"
    >
      <div>
        <h2 className="text-2xl md:text-3xl xl:text-4xl font-extrabold max-w-3xl">
          Estudar muito e ainda não saber se está pronta para o mercado
        </h2>
        <p className=" text-sm md:text-base text-muted mt-2">
          Quem está começando em tecnologia costuma travar nas mesmas perguntas — e quase nunca
          encontra <span className="xl:block">uma resposta baseada no que já construiu.</span>
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8 xl:[&>article:nth-child(n+3)]:row-start-2">
        {problemas.map((problema) => (
          <ProblemCard
            key={problema.id}
            Icon={problema.Icon}
            titulo={problema.titulo}
            descricao={problema.descricao}
          />
        ))}
      </div>
    </section>
  );
}
export default ProblemSection;
