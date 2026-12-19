import StepCard from './StepCard';
import Badge from './Badge';

const steps = [
  {
    number: 1,
    titulo: 'Configure seu perfil',
    descricao:
      'Futuramente, você poderá entrar com o Google e informar seu objetivo profissional e seu perfil público do GitHub.',
  },
  {
    number: 2,
    titulo: 'Mapeie suas competências',
    descricao:
      'O SkillMap identifica os conhecimentos necessários para alcançar seu objetivo profissional.',
  },
  {
    number: 3,
    titulo: 'Comprove seus conhecimentos',
    descricao:
      'O DevProof analisa seus repositórios públicos e identifica evidências técnicas reais.',
  },
  {
    number: 4,
    titulo: 'Evolua e explore oportunidades',
    descricao:
      'Receba seu diagnóstico, identifique lacunas e analise sua compatibilidade com vagas através do SkillRadar.',
  },
];
function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className=" bg-area-clara text-area-clara-texto px-4 py-12 md:px-8 md:py-16 xl:px-20 xl:py-20"
    >
      <div>
        <h2 className="text-area-clara-texto text-2xl md:text-3xl xl:text-4xl font-extrabold max-w-3xl">
          Como funciona
        </h2>
        <p className="text-sm md:text-base text-area-clara-muted mt-2">
          Da meta ao plano de evolução em quatro passos.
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
