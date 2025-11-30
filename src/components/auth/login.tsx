import React, { useState } from "react";
import { supabase } from "../../supabase-сlient";
import { useLocalStorage } from "react-use";
import type { UserLocalStorageT } from "../../types";
import { USER_LOCALSTORAGE } from "../../constants";

export const Login = () => {
  const [setUserLocalStorage] = useLocalStorage<UserLocalStorageT>(
    USER_LOCALSTORAGE,
    {
      e_mail: null,
      phone: null,
    }
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log(error);
      setError("Ошибка авторизации");
    } else {
      setSuccessMessage("Пользователь успешно авторизован!");
      setUserLocalStorage({ email: data.user.email, phone: data.user.phone });
    }
  };

  return (
    <div>
      <h2>Авторизация</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Пароль:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Войти</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
    </div>
  );
};
