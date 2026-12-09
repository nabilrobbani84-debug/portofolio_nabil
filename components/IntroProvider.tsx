"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "framer-motion";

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
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={{ introDone, completeIntro }}>
        {children}
      </IntroContext.Provider>
    </MotionConfig>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
