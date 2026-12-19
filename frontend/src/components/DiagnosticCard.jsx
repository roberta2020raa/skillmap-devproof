const competencias = [
  { id: 'js', nome: 'JavaScript moderno', status: 'encontrada' },
  { id: 'express', nome: 'APIs REST com Express', status: 'encontrada' },
  { id: 'react', nome: 'React', status: 'parcial' },
  { id: 'ts', nome: 'TypeScript', status: 'ausente' },
];

const variantes = {
  encontrada: {
    texto: 'Evidência encontrada',
    ponto: 'bg-primaria',
    etiqueta: 'bg-primaria/10 text-encontrada',
  },
  parcial: {
    texto: 'Evidência parcial',
    ponto: 'bg-secundaria',
    etiqueta: 'bg-secundaria/10 text-parcial',
  },
  ausente: {
    texto: 'Não identificada',
    ponto: 'bg-[#E11D48]',
    etiqueta: 'bg-[#E11D48]/10 text-ausente',
  },
};

function DiagnosticCard() {
  return (
    <div
      id="diagnostico"
      tabIndex={-1}
      role="region"
      aria-labelledby="titulo-diagnostico"
      className="scroll-mt-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaria bg-diagnostico text-black rounded-2xl lg:rounded-3xl w-full h-fit self-start lg:mt-18 p-3 sm:p-4 lg:p-6"
    >
      <div className="flex flex-row flex-wrap gap-2 justify-between items-center">
        <h2 id="titulo-diagnostico" className="font-extrabold text-lg lg:text-xl">
          Diagnóstico
        </h2>
        <span className="bg-primaria/10 rounded-full text-encontrada whitespace-nowrap shrink-0 font-normal text-xs px-3 py-1">
          exemplo fictício
        </span>
      </div>
      <p className="text-muted font-normal text-xs leading-normal lg:text-sm mt-2 lg:mt-3">
        Objetivo: desenvolvedora Full Stack com React, TypeScript, Node.js e PostgreSQL
      </p>
      <ul className="my-3 divide-y divide-gray-200 border-y border-gray-200">
        {competencias.map(({ id, nome, status }) => {
          const variante = variantes[status];
          return (
            <li
              key={id}
              className="flex flex-col items-start gap-2 py-3 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center"
            >
              <p className="font-extrabold text-sm lg:text-base">
                <span
                  aria-hidden="true"
                  className={`inline-block rounded-full size-2.5 mr-2 ${variante.ponto}`}
                />
                {nome}
              </p>
              <span
                className={`rounded-full font-extrabold whitespace-nowrap shrink-0 text-xs px-3 py-1 ${variante.etiqueta}`}
              >
                {variante.texto}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">12</p>
          <p className="text-muted text-xs lg:text-sm">
            competências <span className="block">avaliadas</span>
          </p>
        </div>

        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">18</p>
          <p className="text-muted text-xs lg:text-sm">
            evidências
            <span className="block">encontradas</span>
          </p>
        </div>
        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">4</p>
          <p className="text-muted text-xs lg:text-sm">
            repositórios<span className="block">analisados</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default DiagnosticCard;
