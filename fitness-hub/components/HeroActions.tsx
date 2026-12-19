"use client";

import { ArrowRight } from "lucide-react";
import { Button, ButtonLink } from "./ui/Button";
import { useReservation } from "./ReservationProvider";

export function HeroActions() {
  const { open } = useReservation();
  return (
    <>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button size="lg" onClick={() => open("annual")}>
          Claim Presale Spot <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Button>
        <ButtonLink href="#workouts" variant="outline" size="lg">
          Explore Workouts
        </ButtonLink>
      </div>
      <p className="mt-6 inline-flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.06em] text-steel-300">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wa" />
        </span>
        Limited Founding Spots Remaining
      </p>
    </>
  );
}
