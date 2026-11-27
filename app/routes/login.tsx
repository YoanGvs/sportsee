import { useState } from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/login";
import { login } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Logo } from "../components/Logo";

// Titre de l'onglet du navigateur
export function meta({}: Route.MetaArgs) {
  return [{ title: "SportSee - Connexion" }];
}

// Style commun aux deux champs du formulaire
const inputClass =
  "h-[58px] w-full rounded-[10px] border-[0.5px] border-[#717171] bg-white px-4";

// Page de connexion : formulaire qui envoie les identifiants au backend
export default function Login() {
  // Inputs contrôlés : React garde la valeur des champs dans le state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { saveToken } = useAuth();

  // À l'envoi : on récupère le token, on le range, puis on va au dashboard
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Empêche le navigateur de recharger la page
    e.preventDefault();
    setError("");

    try {
      const data = await login(username, password);
      saveToken(data.token);
      navigate("/dashboard");
    } catch (err) {
      // Message levé par login() si les identifiants sont faux
      setError((err as Error).message);
    }
  }

  return (
    // Mobile first : une colonne, puis deux colonnes à partir de lg (1024 px)
    <main className="flex min-h-screen">
      <section className="flex w-full flex-col gap-16 px-6 py-10 lg:w-[632px] lg:shrink-0 lg:gap-[151px] lg:px-[100px] lg:py-[55px]">
        <Logo />

        <div className="flex w-full max-w-[398px] flex-col gap-10 rounded-[20px] bg-white px-10 pt-10 pb-20">
          <h1 className="text-[28px] font-semibold text-brand">
            Transformez
            <br />
            vos stats en résultats
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h2 className="text-[22px] font-medium">Se connecter</h2>

              <div className="flex flex-col gap-2">
                <label htmlFor="username" className="text-sm text-muted">
                  Identifiant
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-sm text-muted">
                  Mot de passe
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Le message n'apparaît que s'il y a une erreur */}
              {error && <p className="text-sm text-accent">{error}</p>}
            </div>

            <button
              type="submit"
              className="rounded-[10px] bg-brand py-4 font-medium text-[#e7e7e7]"
            >
              Se connecter
            </button>
          </form>

          {/* Pas de route backend pour ça : simple texte */}
          <p className="text-sm">Mot de passe oublié ?</p>
        </div>
      </section>

      {/* Photo cachée sur mobile, visible à partir de lg */}
      <section className="relative hidden flex-1 lg:block">
        <img
          src="/login-bg.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <p className="absolute right-6 bottom-[29px] rounded-full bg-white p-4 text-center text-xs text-brand">
          Analysez vos performances en un clin d'œil,
          <br />
          suivez vos progrès et atteignez vos objectifs.
        </p>
      </section>
    </main>
  );
}
