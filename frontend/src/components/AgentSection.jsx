import AgentCard from './AgentCard';
import { BrainCircuit, CodeXml } from 'lucide-react';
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
];
function AgentSection() {
  return (
    <section
      id="agentes"
      className="bg-[#ebf0f7] text-black px-4 py-10 md:px-8 md:py-12 xl:px-20 xl:py-14"
    >
      <div>
        <h2 className="text-2xl md:text-3xl xl:text-4xl font-extrabold max-w-3xl">
          Dois agentes especializados, um diagnóstico consolidado
        </h2>
        <p className="text-sm md:text-base text-[#64748B] mt-2 max-w-4xl xl:max-w-5xl text-pretty">
          Nada de chatbot genérico: cada agente tem uma responsabilidade clara, e toda conclusão
          aponta para a evidência que a fundamenta.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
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
          Coordena os dois agentes, compara competências necessárias com evidências encontradas,
          identifica lacunas e gera recomendações personalizadas — diferenciando fatos, inferências
          e recomendações.
        </p>
        <span className="bg-[#D9F4F3] text-black rounded-full px-4 py-3 text-xs font-semibold text-center text-balance max-w-full lg:shrink-0">
          Sem pontuação arbitrária de empregabilidade
        </span>
      </div>
    </section>
  );
}
export default AgentSection;
