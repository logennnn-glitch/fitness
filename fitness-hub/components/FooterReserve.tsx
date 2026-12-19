"use client";

import { Button } from "./ui/Button";
import { useReservation } from "./ReservationProvider";

export function FooterReserve() {
  const { open } = useReservation();
  return (
    <Button size="lg" onClick={() => open()}>
      Claim Presale Spot
    </Button>
  );
}
