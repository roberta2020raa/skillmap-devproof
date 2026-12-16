function DiagnosticCard() {
  return (
    <div className="bg-white text-black rounded-2xl lg:rounded-3xl w-full h-fit self-start lg:mt-18 p-3 sm:p-4 lg:p-6 ">
      <div className="flex flex-row flex-wrap gap-2 justify-between items-center">
        <h2 className="font-bold text-lg lg:text-xl">Diagnóstico</h2>
        <span className="bg-primaria/10 rounded-full text-primaria whitespace-nowrap shrink-0 font-medium text-xs px-3 py-1">
          exemplo fictício
        </span>
      </div>
      <p className="text-[#64748B] font-medium text-xs leading-normal lg:text-sm mt-2 lg:mt-3">
        Objetivo: desenvolvedora Full Stack com React, TypeScript, Node.js e PostgreSQL
      </p>
      <hr className="border-gray-200 border-t w-full my-3" />
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center">
        <p className="font-semibold text-sm lg:text-base ">
          <span
            aria-hidden="true"
            className="bg-primaria inline-block rounded-full size-2.5 mr-2"
          ></span>
          JavaScript moderno
        </p>
        <span className="bg-primaria/10 rounded-full text-primaria font-semibold whitespace-nowrap shrink-0 text-xs px-3 py-1">
          Evidência encontrada
        </span>
      </div>
      <hr className="border-gray-200 border-t w-full my-3" />
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center">
        <p className="font-semibold text-sm lg:text-base ">
          <span
            aria-hidden="true"
            className="bg-primaria inline-block rounded-full size-2.5 mr-2"
          ></span>
          APIs REST com Express
        </p>
        <span className="bg-primaria/10 rounded-full text-primaria font-semibold whitespace-nowrap shrink-0 text-xs px-3 py-1">
          Evidência encontrada
        </span>
      </div>

      <hr className="border-gray-200 border-t w-full my-3" />

      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center">
        <p className="font-semibold text-sm lg:text-base ">
          <span
            aria-hidden="true"
            className="bg-[#D4A017] inline-block rounded-full size-2.5 mr-2"
          ></span>
          React
        </p>
        <span className="bg-[#D4A017]/10 rounded-full text-[#D4A017] font-semibold  whitespace-nowrap shrink-0 text-xs px-3 py-1">
          Evidência parcial
        </span>
      </div>

      <hr className="border-gray-200 border-t w-full my-3" />

      <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center">
        <p className="font-semibold text-sm lg:text-base">
          <span
            aria-hidden="true"
            className="bg-[#E11D48] inline-block rounded-full size-2.5 mr-2"
          ></span>
          TypeScript
        </p>
        <span className="bg-[#E11D48]/10 rounded-full text-[#E11D48] font-semibold shrink-0 whitespace-nowrap text-xs px-3 py-1">
          Não identificada
        </span>
      </div>
      <hr className="border-gray-200 border-t w-full my-3" />

      <div className="grid grid-cols-3 gap-2">
        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">12</p>
          <p className="text-[#64748B] text-xs lg:text-sm">
            competências <span className="block">avaliadas</span>
          </p>
        </div>

        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">18</p>
          <p className="text-[#64748B] text-xs lg:text-sm">
            evidências
            <span className="block">encontradas</span>
          </p>
        </div>
        <div>
          <p className="text-black font-extrabold text-xl lg:text-2xl">4</p>
          <p className="text-[#64748B] text-xs lg:text-sm">
            repositórios<span className="block">analisados</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default DiagnosticCard;
