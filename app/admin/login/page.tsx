"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function login() {
    if (password === "admin123") {
      localStorage.setItem("admin-auth", "true");
      router.push("/admin");
    } else {
      setError("Неверный пароль");
    }
  }

  return (
    <main className="adminLoginPage">
      <div className="adminLoginCard">
        <p>THEATRE ADMIN</p>
        <h1>Вход в панель</h1>

        <input
          type="password"
          placeholder="Пароль администратора"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <span>{error}</span>}

        <button type="button" onClick={login}>
          Войти
        </button>
      </div>
    </main>
  );
}