"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { PERSONAS } from "@/lib/data";
import type { UserProfile } from "@/lib/types";
import { buildPortfolio, healthScore } from "@/lib/ai";

interface PersonaCtx {
  persona: UserProfile;
  setPersonaId: (id: string) => void;
  personas: UserProfile[];
  ai: ReturnType<typeof buildPortfolio>;
  health: ReturnType<typeof healthScore>;
}

const Ctx = createContext<PersonaCtx | null>(null);

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<string>("kumar");
  const persona = useMemo(
    () => PERSONAS.find((p) => p.id === id) ?? PERSONAS[0],
    [id]
  );
  const ai = useMemo(() => buildPortfolio(persona), [persona]);
  const health = useMemo(() => healthScore(persona, ai.breakdown), [persona, ai]);
  const value: PersonaCtx = {
    persona,
    setPersonaId: setId,
    personas: PERSONAS,
    ai,
    health,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePersona() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePersona must be inside PersonaProvider");
  return v;
}
