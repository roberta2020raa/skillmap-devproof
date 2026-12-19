import AgentCard from './AgentCard';
import { BrainCircuit, CodeXml, Radar } from 'lucide-react';
const agentes = [
  {
    id: 1,
    Icon: BrainCircuit,
    titulo: 'SkillMap Agent',
    descricao:
      'Interpreta o seu objetivo profissional e desenha o mapa do que precisa ser aprendido.',
    lista: [
      'Identifica as competências técnicas necessárias',
      'Separa conhecimentos fundamentais e complementares',
      'Organiza as prioridades de aprendizagem',
      'Produz o mapa de competências do objetivo',
    ],
  },

  {
    id: 2,
    Icon: CodeXml,
    titulo: 'DevProof Agent',

    descricao:
      'Investiga os seus repositórios públicos no GitHub em busca de evidências técnicas reais.',
    lista: [
      'Identifica linguagens, tecnologias e estrutura dos projetos',
      'Procura evidências de testes, documentação, segurança, APIs, banco de dados, Docker e CI/CD',
      'Associa cada competência às evidências encontradas',
      'Mostra o link do arquivo que fundamenta cada conclusão',
    ],
  },
  {
    id: 3,
    Icon: Radar,
    titulo: 'SkillRadar',
    descricao:
      'Compara suas competências com os requisitos das vagas e indica o que estudar para se preparar.',
    lista: [
      'Identifica os requisitos técnicos das vagas',
      'Compara requisitos com suas competências',
      'Identifica lacunas de conhecimento',
      'Orienta a preparação para oportunidades',
    ],
  },
];
function AgentSection() {
  return (
    <section
      id="agentes"
      className="bg-area-clara-dois text-black px-4 py-10 md:px-8 md:py-12 xl:px-20 xl:py-14"
    >
      <div>
        <h2 className="text-2xl md:text-3xl xl:text-4xl font-extrabold text-texto max-w-3xl">
          Três módulos inteligentes, uma jornada de evolução profissional.
        </h2>
        <p className="text-sm md:text-base text-slate-600 mt-2 max-w-4xl xl:max-w-5xl text-pretty">
          Descubra o que aprender, comprove suas competências e identifique sua compatibilidade com
          as oportunidades do mercado.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {agentes.map((agente) => (
          <AgentCard
            key={agente.id}
            Icon={agente.Icon}
            titulo={agente.titulo}
            descricao={agente.descricao}
            lista={agente.lista}
          />
        ))}
      </div>
      <div className="bg-black text-white rounded-[22px] w-full mt-6 p-5 md:p-6 flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8">
        <h3 className="text-lg font-extrabold shrink-0">Orquestrador</h3>
        <p className="text-[#F5F7FA] text-sm leading-relaxed lg:flex-1">
          Coordena os módulos inteligentes, cruza objetivos profissionais, evidências técnicas e
          requisitos das vagas, identifica lacunas e gera recomendações personalizadas —
          diferenciando fatos, inferências e recomendações.
        </p>
        <span className="bg-[#D9F4F3] text-black rounded-full px-4 py-3 text-xs font-semibold text-center text-balance max-w-full lg:shrink-0">
          Sem pontuação arbitrária de empregabilidade
        </span>
      </div>
    </section>
  );
}
export default AgentSection;
