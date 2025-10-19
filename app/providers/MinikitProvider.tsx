"use client";
import { ReactNode, useEffect } from "react";
import { sdk } from "@farcaster/frame-sdk";

export function MinikitProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const initialize = async () => {
      // Call ready to hide splash screen
      await sdk.actions.ready();
    };
    initialize();
  }, []);

  return <>{children}</>;
}

