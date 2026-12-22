import { themeSettings } from "./setting";

import { createTheme } from "@mui/material";
import { createContext, useEffect, useMemo, useState } from "react";
import { useCookies } from "react-cookie";

import { cookieOptions } from "@/cookie/setting";

interface ColorModeContextProps {
  toggleColorMode: () => void;
}

/**
 * Context that lets a component switch between the light and the dark theme.
 */
export const ColorModeContext = createContext<ColorModeContextProps>({
  toggleColorMode: () => {},
});

/** Color mode of the theme. */
export type ThemeMode = "dark" | "light";

/**
 * Holds the theme mode, stores it in the `theme` cookie, and returns the MUI
 * theme with the switch function.
 */
export const useMode = (initTheme: ThemeMode = "light") => {
  const [mode, setMode] = useState<ThemeMode>(initTheme);
  const [, setCookie] = useCookies(["theme"]);

  useEffect(() => {
    setCookie("theme", mode, cookieOptions);
  }, [mode, setCookie]);

  const colorMode = useMemo<ColorModeContextProps>(() => {
    return {
      toggleColorMode: () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
      },
    };
  }, []);
  // const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return { theme, colorMode };
};
