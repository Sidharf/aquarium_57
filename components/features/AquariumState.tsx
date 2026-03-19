"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { tankConfig } from "@/data/mock";

type Ctx = {
  filterOn: boolean;
  setFilterOn: (v: boolean) => void;
  toggleFilter: () => void;
  blueFishExcitedUntil: number;
  triggerBlueFishExcited: () => void;
};

const AquariumCtx = createContext<Ctx | null>(null);

export function AquariumProvider({ children }: { children: React.ReactNode }) {
  const [filterOn, setFilterOn] = useState(true);
  const [blueFishExcitedUntil, setBlueFishExcitedUntil] = useState(0);

  const toggleFilter = useCallback(() => setFilterOn((v) => !v), []);

  const triggerBlueFishExcited = useCallback(() => {
    setBlueFishExcitedUntil(
      performance.now() + tankConfig.blueFish.wriggleDurationSec * 1000
    );
  }, []);

  const value = useMemo(
    () => ({
      filterOn,
      setFilterOn,
      toggleFilter,
      blueFishExcitedUntil,
      triggerBlueFishExcited,
    }),
    [filterOn, toggleFilter, blueFishExcitedUntil, triggerBlueFishExcited]
  );

  return (
    <AquariumCtx.Provider value={value}>{children}</AquariumCtx.Provider>
  );
}

export function useAquarium() {
  const c = useContext(AquariumCtx);
  if (!c) throw new Error("useAquarium requires AquariumProvider");
  return c;
}
