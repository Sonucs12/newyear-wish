import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "glow" | "soft" | "ghost";

const styles: Record<Variant, string> = {
  glow: "bg-gradient-to-r from-gold to-rose text-night-1 shadow-[0_0_32px_rgba(246,198,103,0.45)] hover:shadow-[0_0_46px_rgba(255,143,171,0.6)]",
  soft: "bg-white/10 text-cream ring-1 ring-white/20 hover:bg-white/15",
  ghost: "text-cream/80 hover:text-cream underline-offset-4 hover:underline",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode };

export function Button({ variant = "glow", className = "", children, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold transition duration-300 active:scale-95 disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
