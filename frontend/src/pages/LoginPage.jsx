import logo from '../assets/skillmap-icon-184.png';
import googleIcon from '../assets/google-icon.png';
import ThemeToggle from '../components/ThemeToggle';

function LoginPage({ theme, toggleTheme }) {
  return (
    <main className=" relative min-h-screen flex flex-col items-center justify-center p-6 gap-6 ">
      <div className="absolute top-4 right-4">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
      <div className="flex flex-col items-center justify-center shadow-sm w-full max-w-md p-4 gap-4 rounded-xl">
        <div className="flex flex-row items-center justify-center">
          <img src={logo} alt="" width="46" height="46" />
          <p className="font-extrabold">
            Skill <span className="text-primaria">Map</span>
          </p>
        </div>
        <h1 className="font-bold text-2xl sm:text-3xl text-center ">Acesse sua conta</h1>
        <p className="text-sm text-muted text-center">
          Entre com o Google ou informe seu nome de usuário para acessar seu diagnóstico
          profissional.
        </p>
      </div>

      <div className=" flex flex-col items-center justify-center w-full max-w-md gap-4 p-4 ">
        <button
          type="button"
          className="flex flex-row items-center justify-center w-full h-12 gap-3 rounded-lg border border-borda bg-white text-black font-medium cursor-pointer hover:bg-gray-300 transition-colors"
        >
          <img src={googleIcon} alt="" className="size-10" />
          Entrar com Google
        </button>

        {/* Divisor horizontal aqui */}
        <div className="flex items-center w-full gap-4">
          <div className="flex-1 h-px bg-borda" />

          <span className="text-muted text-sm">OU</span>

          <div className="flex-1 h-px bg-borda" />
        </div>

        <form className="flex flex-col w-full gap-2">
          <label htmlFor="nomeUsuario" className="text-texto text-sm font-medium">
            Nome de usuário
          </label>
          <input
            type="text"
            id="nomeUsuario"
            placeholder="Digite um nome de usuário"
            name="nomeUsuario"
            aria-describedby="nomeUsuarioDescricao"
            className="border border-borda w-full h-12 text-texto bg-card px-4 rounded-lg placeholder:text-muted focus:border-primaria focus:ring-2 focus:ring-primaria/30"
          />

          <p id="nomeUsuarioDescricao" className="text-sm text-muted text-left">
            Identificador utilizado para vincular seu perfil e histórico de análises.
          </p>
          <button
            type="submit"
            disabled={true}
            className="w-full h-12 bg-primaria disabled:opacity-50 disabled:cursor-not-allowed enabled:active:scale-95 text-black font-semibold rounded-lg mt-4 cursor-pointer enabled:hover:bg-primaria/90 transition duration-200 focus-visible:ring-2 focus-visible:ring-primaria"
          >
            Entrar no Skill Map
          </button>
        </form>
      </div>
    </main>
  );
}
export default LoginPage;
