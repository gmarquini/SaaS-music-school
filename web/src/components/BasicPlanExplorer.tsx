import { useContext } from "react";
import { PlansComponent } from "./PlansComponent";
import { SimpleButton } from "./SimpleButton";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function BasicPlanExplorer() {
  const authContext = useContext(AuthContext);
  const user = authContext?.user;

  const navigate = useNavigate();

  function toFindSchool() {
    navigate("/findSchool");
  }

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
