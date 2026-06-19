import type { ReactNode } from "react";

// The site key arrives as a prop because it's kept under a server-only env name (no NEXT_PUBLIC_ prefix), so client code can't read it from env.
export interface RecaptchaProviderProps {
  children: ReactNode;
  siteKey: string;
}
