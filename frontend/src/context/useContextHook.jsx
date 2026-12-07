import { useContext } from "react";
import { HeroContext } from "./heroContext.js";

export const useContextHook = () => useContext(HeroContext);
