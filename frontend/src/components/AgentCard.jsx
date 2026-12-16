function AgentCard({ Icon, titulo, descricao, lista }) {
  return (
    <article className="bg-white border border-gray-200 rounded-[22px] p-4 md:p-6">
      {Icon && (
        <div className="w-12 h-12 text-primaria bg-primaria/10 rounded-lg flex items-center justify-center mb-3">
          <Icon aria-hidden="true" />
        </div>
      )}
      <h3 className="text-base md:text-lg font-bold text-black leading-tight">{titulo}</h3>
      <p className="text-sm md:text-base font-normal text-[#64748B] mt-2 leading-snug">
        {descricao}
      </p>
      <ul className="list-disc list-outside border-t border-gray-200 divide-y divide-gray-200 mt-3 text-sm">
        {lista.map((item) => (
          <li key={item} className="marker:text-primaria marker:text-base ml-4 py-1.5">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
export default AgentCard;
