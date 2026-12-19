import { ShieldCheck } from 'lucide-react';

function GitHubProfile() {
  return (
    <section className="w-full bg-card border border-borda rounded-xl p-4 md:p-6">
      <h2 className="text-base font-semibold text-texto mb-4">3. Perfil público do GitHub</h2>

      <div className=" flex flex-col gap-2">
        <label htmlFor="urlGitHub" className="text-sm font-medium text-texto">
          URL do perfil público
        </label>
        <input
          type="url"
          id="urlGitHub"
          name="urlGitHub"
          required={true}
          placeholder="https://github.com/seu-usuario"
          aria-describedby="gitHubDescricao"
          className="w-full h-12 px-4 rounded-lg border border-borda bg-fundo text-texto focus:border-primaria focus:ring-2 focus:ring-primaria/30 placeholder:text-muted"
        />
      </div>
      <div className=" flex flex-row items-center">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primaria  " />
        <p id="gitHubDescricao" className="text-xs font-medium text-muted">
          Analisamos somente repositórios públicos. Nenhum código privado ou token de escrita é
          solicitado.
        </p>
      </div>
    </section>
  );
}

export default GitHubProfile;
