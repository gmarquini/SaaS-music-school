import userIcon from "../assets/user-icon.svg";
import pianoIcon from "../assets/piano-icon.svg";
import { Outlet } from "react-router-dom";
import "../styles/header.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import avatar from "../assets/avatar photo.jpg";

export function HeaderComponent() {
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);

  function navigateToHome() {
    navigate("/");
  }

  function navigateToDashboard() {
    if (!authContext?.isAuthenticated) {
      navigate("/login", { state: { defaultPage: "login" } });
    } else {
      navigate("/dashboard");
    }
  }

  function navigateToExplorer() {
    if (!authContext?.isAuthenticated) {
      navigate("/login", { state: { defaultPage: "login" } });
    } else {
      navigate("/explorer");
    }
  }

  return (
    <div>
      <header className="main-header">
        <div className="logo clickable" onClick={navigateToHome}>
          <img src={pianoIcon} alt="" className="icon" />
          <div className="logo-name">
            Musical<br></br>Forest
          </div>
        </div>

        <div className="clickable" onClick={navigateToExplorer}>
          Explorar
        </div>

        <div className="login-register-box">
          <img
            src={authContext?.isAuthenticated ? avatar : userIcon} // TODO: Usar a foto do usuário (Não implementado no Backend ainda)
            alt="ícone de usuário"
            className="icon user-icon"
            onClick={navigateToDashboard}
          />
        </div>
      </header>

      <Outlet />
    </div>
  );
}
