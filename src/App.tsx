import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useLocalStorage } from "react-use";
import { USER_LOCALSTORAGE } from "./constants";
import type { UserLocalStorageT } from "./types";
import { AuthPage, MainPage } from "./pages";

function App() {
  const [UserLocalStorageT] = useLocalStorage<UserLocalStorageT>(
    USER_LOCALSTORAGE,
    {
      e_mail: null,
      phone: null,
    }
  );
  return (
    <BrowserRouter>
      <Routes>
        {
          <Route
            path="/"
            element={UserLocalStorageT ? <MainPage /> : <AuthPage />}
          />
        }
      </Routes>
    </BrowserRouter>
  );
}

export default App;
