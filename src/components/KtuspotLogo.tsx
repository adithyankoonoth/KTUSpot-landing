import React from "react";

interface KtuspotLogoProps {
  showSlogan?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  className?: string;
}

export function KtuspotLogo({
  showSlogan = false,
  size = "md",
  tone = "dark",
  className = "",
}: KtuspotLogoProps) {
  const sizes = {
    sm: {
      pillText: "text-[13px]",
      ktuPad: "px-2 py-0.5",
      spotPad: "px-2 py-0.5",
      slogan: "text-[8.5px]",
    },
    md: {
      pillText: "text-[15px]",
      ktuPad: "px-2.5 py-0.5",
      spotPad: "px-2.5 py-0.5",
      slogan: "text-[9.5px]",
    },
    lg: {
      pillText: "text-[20px]",
      ktuPad: "px-3.5 py-1",
      spotPad: "px-3.5 py-1",
      slogan: "text-[11px]",
    },
  }[size];

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <span
        className={`inline-flex items-center overflow-hidden rounded-[9px] border border-[#2a5e8c]/35 bg-white font-black tracking-tight leading-none shadow-[0_2px_10px_rgba(42,94,140,0.16)] ${sizes.pillText}`}
      >
        <span className={`bg-[#5da3f5] text-[#071428] ${sizes.ktuPad}`}>
          KTU
        </span>
        <span className={`bg-white text-[#071428] ${sizes.spotPad}`}>
          SPOT
        </span>
      </span>
      {showSlogan && (
        <span
          className={`mt-1 font-semibold tracking-tight ${
            tone === "light" ? "text-white/85" : "text-[#09172e]/70"
          } ${sizes.slogan}`}
        >
          Everything Students Need
        </span>
      )}
    </span>
  );
}
