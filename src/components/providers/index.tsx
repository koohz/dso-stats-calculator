import { FC, PropsWithChildren } from "react";
import { ThemeProvider } from "./theme-provider";

import { Toaster } from "../ui/sonner";

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
  return (
    <ThemeProvider
      attribute='class'
      defaultTheme='system'
      enableSystem
      disableTransitionOnChange>
      {children}
      <Toaster />
    </ThemeProvider>
  );
};
