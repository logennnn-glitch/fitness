"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { useReservation } from "./ReservationProvider";

export function CommunityCTA() {
  const { open } = useReservation();
  return (
    <Button variant="dark" size="lg" className="mt-9" onClick={() => open()}>
      Join Now <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
    </Button>
  );
}
