import { LogoIcon } from "./LogoIcon";

// Pied de page commun aux pages privées
export function Footer() {
  return (
    <footer className="mt-16 flex flex-col gap-2 bg-white px-6 py-3 text-sm lg:flex-row lg:justify-between lg:px-24">
      <p>
        ©Sportsee <span className="ml-2">Tous droits réservés</span>
      </p>
      <nav className="flex items-center gap-4">
        <a href="#">Conditions générales</a>
        <a href="#">Contact</a>
        {/* Rappel de la marque en fin de page, comme sur la maquette */}
        <LogoIcon />
      </nav>
    </footer>
  );
}
