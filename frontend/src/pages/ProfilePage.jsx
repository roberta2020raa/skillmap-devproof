import AboutMe from '../components/AboutMe';
import GitHubProfile from '../components/GitHubProfile';
import ProfessionalGoals from '../components/ProfessionalGoals';
import { Link } from 'react-router';

function ProfilePage() {
  function handleSubmit(event) {
    event.preventDefault();
    console.log('Formulario enviado');
  }
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 gap-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-texto text-2xl font-extrabold ">Vamos conhecer seu objetivo</h1>
        <p className="text-muted">
          Conte onde você quer chegar para que possamos identificar as competências necessárias.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-3xl gap-3">
        <AboutMe />
        <ProfessionalGoals />
        <GitHubProfile />

        <div className=" flex flex-col sm:flex-row items-center justify-between cursor-pointer gap-4">
          <Link to="/login" className="border border-borda bg-card text-texto px-4 py-3 rounded-lg">
            Voltar
          </Link>
          <button
            type="submit"
            className="bg-primaria text-fundo px-6 py-3 rounded-lg font-semibold cursor-pointer"
          >
            Buscar meus repositórios
          </button>
        </div>
      </form>
    </main>
  );
}
export default ProfilePage;
