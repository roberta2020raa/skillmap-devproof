function StepCard({ number, titulo, descricao }) {
  return (
    <article className="bg-white border border-gray-200 rounded-xl p-4 md:p-6 h-auto">
      <p className="bg-primaria w-8 h-8 rounded-full flex items-center justify-center font-bold mb-4">
        {number}
      </p>
      <h3 className="text-base md:text-lg font-bold text-black leading-tight">{titulo}</h3>
      <p className="text-sm md:text-base font-normal text-[#64748B] mt-2 leading-relaxed">
        {descricao}
      </p>
    </article>
  );
}
export default StepCard;
