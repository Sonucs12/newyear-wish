import { Toast } from "@/components/graphics/Toast";
import { Heart } from "@/components/graphics/Heart";
import { Reveal } from "@/components/ui/Reveal";
import { wish } from "@/content/wish";

export function Closing() {
  return (
    <footer className="flex flex-col items-center px-6 pb-24 pt-16 text-center">
      <Reveal className="flex flex-col items-center">
        <Toast />
        <p className="shimmer-text mt-6 max-w-sm font-serif text-3xl leading-snug">{wish.closing}</p>
        <p className="mt-5 flex items-center gap-2 font-hand text-3xl text-rose">
          {wish.from.name} <Heart size={22} className="twinkle" />
        </p>
      </Reveal>
    </footer>
  );
}
