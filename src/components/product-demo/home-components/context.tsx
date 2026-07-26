import { createContext, useContext, useState, type ReactNode } from "react";

export type HomeState = "initial" | "typing" | "generating";

type HomeContextValue = {
  state: HomeState;
  setState: (state: HomeState) => void;
};

const HomeContext = createContext<HomeContextValue | null>(null);

export function useHome() {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHome must be used within Home");
  }
  return context;
}

export function HomeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HomeState>("initial");

  return (
    <HomeContext.Provider value={{ state, setState }}>
      {children}
    </HomeContext.Provider>
  );
}
