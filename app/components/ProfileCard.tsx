import type { UserInfo } from "../services/normalize";

// Carte d'identité de l'utilisateur : photo, nom, ancienneté, distance totale
export function ProfileCard({ user }: { user: UserInfo }) {
  // Date lisible en français, ex. "1 janvier 2025"
  const since = user.memberSince.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-white px-6 py-6 shadow-[0_4px_84px_-40px_#9da7fb66] lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-8">
      <div className="flex items-center gap-6 lg:gap-9">
        {/* Zoom doux au survol, coupé par le cadre (overflow-hidden) */}
        <div className="h-[117px] w-[104px] shrink-0 overflow-hidden rounded-lg">
          <img
            src={user.picture}
            alt={`Photo de ${user.firstName}`}
            className="size-full object-cover transition-transform duration-300 hover:scale-110 motion-reduce:transition-none"
          />
        </div>
        <div>
          <h2 className="text-xl font-medium">
            {user.firstName} {user.lastName}
          </h2>
          <p className="mt-2 text-sm text-muted">Membre depuis le {since}</p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-5">
        <span className="text-sm text-muted">Distance totale parcourue</span>
        <span className="flex items-center gap-3 rounded-lg bg-brand px-10 py-6 text-2xl font-semibold text-white">
          {/* Icône décorative, penchée comme sur la maquette */}
          <img src="/achievement.svg" alt="" width="38" height="38" className="-rotate-6" />
          {user.totalDistance} km
        </span>
      </div>
    </section>
  );
}
