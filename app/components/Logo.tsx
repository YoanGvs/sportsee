import { LogoIcon } from "./LogoIcon";

// Logo complet : icône animée + nom de la marque (SVG de la maquette)
export function Logo() {
  return (
    <div className="flex items-center gap-[5px]">
      <LogoIcon />
      <img src="/sportsee.svg" alt="SportSee" width="133" height="23" />
    </div>
  );
}
