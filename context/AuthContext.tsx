"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

export interface UsuarioSesion {
  token: string;
  nombre: string;
  correo: string;
  rol: "ADMIN" | "VENDEDOR" | "CLIENTE";
}

interface AuthContextType {
  usuario: UsuarioSesion | null;
  cargando: boolean;
  login: (correo: string, password: string) => Promise<void>;
  registrar: (nombre: string, correo: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const sesionGuardada = localStorage.getItem("gym_sesion");
    if (sesionGuardada) {
      try {
        setUsuario(JSON.parse(sesionGuardada));
      } catch {
        localStorage.removeItem("gym_sesion");
      }
    }
    setCargando(false);
  }, []);

  const login = async (correo: string, password: string) => {
    const res = await fetch("http://localhost:8080/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, password }),
    });

    if (!res.ok) {
      throw new Error("Correo o contraseña incorrectos");
    }

    const data: UsuarioSesion = await res.json();
    setUsuario(data);
    localStorage.setItem("gym_sesion", JSON.stringify(data));
    router.push("/");
  };

  const registrar = async (nombre: string, correo: string, password: string) => {
    const res = await fetch("http://localhost:8080/api/v1/auth/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo, password }),
    });

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || "Error al registrar usuario");
    }

    const data: UsuarioSesion = await res.json();
    setUsuario(data);
    localStorage.setItem("gym_sesion", JSON.stringify(data));
    router.push("/");
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("gym_sesion");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}