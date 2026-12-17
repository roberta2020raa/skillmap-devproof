import StepCard from './StepCard';
import Badge from './badge';

const steps = [
  {
    number: 1,
    titulo: 'Informe seu objetivo',
    descricao: 'Descreva em linguagem natural onde você quer chegar profissionalmente.',
  },
  {
    number: 2,
    titulo: 'Conecte seu GitHub',
    descricao: 'Informe seu perfil público. Só repositórios públicos são analisados.',
  },
  {
    number: 3,
    titulo: 'Os agentes trabalham',
    descricao: 'SkillMap mapeia competências; DevProof busca evidências nos projetos.',
  },
  {
    number: 4,
    titulo: 'Receba o diagnóstico',
    descricao: 'Mapa de competências, lacunas, evidências e um plano de evolução realista.',
  },
];
function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className=" bg-gray-50 text-black px-4 py-12  md:px-8 md:py-16 xl:px-20 xl:py-20"
    >
      <div>
        <h2 className="text-black text-2xl md:text-3xl xl:text-4xl font-extrabold max-w-3xl">
          Como funciona
        </h2>
        <p className="text-sm md:text-base text-[#64748B] mt-2">
          Da meta ao plano de evolução em quatro passos.{' '}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 xl:gap-6 mt-8 ">
        {steps.map((step) => (
          <StepCard
            key={step.number}
            number={step.number}
            titulo={step.titulo}
            descricao={step.descricao}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2 lg:max-w-5xl md:gap-3 mt-8 ">
        <Badge>Nenhuma conclusão sem evidência</Badge>
        <Badge>Ausência de evidência ≠ ausência de conhecimento</Badge>
        <Badge>Sem promessa de contratação</Badge>
        <Badge>Privacidade e transparência</Badge>
      </div>
    </section>
  );
}
export default HowItWorksSection;
