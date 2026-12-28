"use client";

import { useEffect, useRef, useState } from "react";
import { FireworksCanvas, type FireworksHandle } from "@/components/graphics/FireworksCanvas";
import { StarField } from "@/components/graphics/StarField";
import { Closing } from "@/components/sections/Closing";
import { Gate } from "@/components/sections/Gate";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Letter } from "@/components/sections/Letter";
import { Goals } from "@/components/sections/Goals";
import { Questions } from "@/components/sections/Questions";
import { saveResponse } from "@/lib/responses";
import { Wishes } from "@/components/sections/Wishes";

export default function Page() {
  const [opened, setOpened] = useState(false);
  const fireworks = useRef<FireworksHandle>(null);

  // The page stays still until she opens the gate.
  useEffect(() => {
    document.documentElement.classList.toggle("locked", !opened);
    return () => document.documentElement.classList.remove("locked");
  }, [opened]);

  const open = () => {
    setOpened(true);
    fireworks.current?.show(6);
    void saveResponse({ opened: true });
  };

  return (
    <>
      <FireworksCanvas ref={fireworks} />
      <Gate open={opened} onOpen={open} />
      <Hero started={opened} />
      <main className="relative mx-auto max-w-2xl overflow-x-clip">
        <StarField className="opacity-60" />
        <Letter />
        <Journey />
        <Goals />
        <Wishes onWish={(x, y) => fireworks.current?.burst(x, y, 45)} />
        <Questions onPick={() => fireworks.current?.show(3)} />
        <Closing />
      </main>
    </>
  );
}
