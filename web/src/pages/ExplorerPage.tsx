// O explorer é uma recepção após o login.

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { PlansComponent } from "../components/PlansComponent";
import { useNavigate } from "react-router-dom";
import "../styles/explorerPage.css";
import { SimpleButton } from "../components/SimpleButton";

export function ExplorerPage() {
  const authContext = useContext(AuthContext);
  const user = authContext?.user;
  const navigate = useNavigate();

  function toFindSchool() {
    navigate("/findSchool");
  }

  function toNewSchool() {
    navigate("/newSchool");
  }

  if (user?.subscriptionPlan === "basic") {
    return (
      <div>
        <div className="basic-plan-panel">
          <div className="explorer-menu">
            <header>
              <h2>Olá, {user?.name}</h2>
              <p>você está no plano básico.</p>
            </header>

            <SimpleButton onClick={toFindSchool}>
              Encontre escolas de música
            </SimpleButton>
          </div>
          <PlansComponent />
        </div>
      </div>
    );
  }
  if (user?.subscriptionPlan === "premium") {
    return (
      <div className="premium-plan-panel">
        <h1>Olá {user?.name}, você está no plano Premium.</h1>

        <SimpleButton onClick={toNewSchool}>Adicionar escola</SimpleButton>
      </div>
    );
  } else {
    return <div>Problema com o user</div>;
  }
}
