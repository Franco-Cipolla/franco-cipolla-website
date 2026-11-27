import React from 'react'
import { useNavigate } from 'react-router-dom'

/* Abwärtskompatibel: alle bisherigen Aufrufe funktionieren unverändert.
   Neu (alles optional):
   - to:       Ziel der Navigation. Standard "/website-analyse". Mit to={null} wird NICHT
               navigiert (z. B. auf der Landingpage selbst, wo nur zum Formular gescrollt wird).
   - icon:     Element hinter dem Text (z. B. <FaArrowRight />)
   - pad:      Innenabstand, Standard "px-4 py-2"
   - location: Name für das Tracking-Event */
const CTA1 = ({
  bg = "bg-transparent", // gleich mit Tailwind-Klasse starten
  color = "text-[#000814]",
  text = "🔍 Kostenlose Website-Analyse",
  onClick,
  hover = "hover:text-[#001D3D]",
  text2 = "text-base",
  pad = "px-4 py-2",
  icon = null,
  to = "/website-analyse",
  location = "CTA1",
}) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) onClick();

    if (window.gtag) {
      window.gtag("event", "cta_click", {
        label: "Kostenlose Website-Analyse",
        location,
      });
    }
    if (window.plausible) window.plausible("cta_click", { props: { location } });

    if (to) navigate(to);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${bg} ${color} ${text2} ${pad} ${icon ? "inline-flex items-center justify-center gap-2" : ""} rounded shadow-md border-2 transform hover:-translate-y-1 ease-in border-[#003566] cursor-pointer ${hover} hover:border-[#001D3D] transition`}
    >
      {text}
      {icon}
    </button>
  )
}

export default CTA1
