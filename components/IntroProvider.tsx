"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface IntroContextType {
  introDone: boolean;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextType>({
  introDone: true,
  completeIntro: () => {},
});

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <IntroContext.Provider value={{ introDone, completeIntro }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
