import { createContext } from "react";
import type { IUser, IAuthResponse } from "../types/index";

interface IAuthContext {
  user: IUser | null;
  token: string | null;
  login: (data: IAuthResponse) => void;
  logout: () => void;
}

export const AuthContext = createContext<IAuthContext | undefined>(undefined);