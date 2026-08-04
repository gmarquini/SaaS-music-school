import userIcon from "../assets/user-icon.svg";
import pianoIcon from "../assets/piano-icon.svg";
import { Outlet } from "react-router-dom";
import "../styles/header.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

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

  return (
    <div>
      <header className="main-header">
        <div className="logo" onClick={navigateToHome}>
          <img src={pianoIcon} alt="" className="icon" />
          <div className="logo-name">
            Musical<br></br>Mente
          </div>
        </div>
        <div className="login-register-box">
          <img
            src={userIcon}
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
