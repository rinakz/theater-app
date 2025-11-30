import { useState } from "react";
import { Login, Register } from "../../components";

export const AuthPage = () => {
  const [hasAccount, setHasAccount] = useState(true);
  return (
    <div>
      <h1>Добро пожаловать!</h1>
      {hasAccount ? (
        <div>
          <Login />
          <div onClick={() => setHasAccount(false)}>Зарегистрироваться</div>
        </div>
      ) : (
        <div>
          <h1>Добро пожаловать!</h1>
          <Register />
          <div onClick={() => setHasAccount(true)}>У меня есть аккаунт</div>
        </div>
      )}
    </div>
  );
};
