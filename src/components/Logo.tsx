import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: number; // width and height of the icon part
  textColorClass?: string;
}

export default function Logo({
  className = "",
  showText = true,
  size = 120,
  textColorClass = "text-brand-pink",
}: LogoProps) {
  return (
    <div className={`flex flex-col items-center select-none ${className}`} id="brand-logo">
      {/* User provided transparent PNG Logo */}
      <img
        src="https://i.imgur.com/gYyO7ET.png"
        alt="Ísis Helena Pavarini Fonoaudiologia"
        referrerPolicy="no-referrer"
        className="object-contain transition-transform duration-300 hover:scale-105 mix-blend-multiply"
        style={{ height: `${size}px`, width: "auto", mixBlendMode: "multiply" }}
      />

      {showText && (
        <div className="text-center mt-2">
          {/* Elegant luxurious signature typography for the name matching the brand logo */}
          <h1 className={`font-allura text-5xl sm:text-6xl ${textColorClass} leading-tight font-normal`}>
            Ísis Helena Pavarini
          </h1>
          {/* Spaced sans-serif for the subtitle */}
          <p className="text-brand-green tracking-[0.25em] text-[10px] sm:text-[11px] uppercase font-bold mt-1 text-center pl-2">
            Fonoaudióloga
          </p>
        </div>
      )}
    </div>
  );
}
