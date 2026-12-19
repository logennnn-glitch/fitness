"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { PlanId } from "@/lib/site";
import { ReservationModal } from "./ReservationModal";

interface Ctx {
  open: (plan?: PlanId) => void;
}

const ReservationContext = createContext<Ctx>({ open: () => {} });

export function useReservation() {
  return useContext(ReservationContext);
}

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [plan, setPlan] = useState<PlanId>("annual");
  const [session, setSession] = useState(0);

  const open = useCallback((p?: PlanId) => {
    if (p) setPlan(p);
    setSession((n) => n + 1); // fresh form state on every open
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <ReservationContext.Provider value={value}>
      {children}
      <ReservationModal key={session} open={isOpen} plan={plan} onPlanChange={setPlan} onClose={() => setIsOpen(false)} />
    </ReservationContext.Provider>
  );
}
