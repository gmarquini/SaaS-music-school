import { useContext } from "react";
import { PlansComponent } from "./PlansComponent";
import { SimpleButton } from "./SimpleButton";
import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

export function PremiumPlanExplorer() {
  const authContext = useContext(AuthContext);
  const user = authContext?.user;

  // const navigate = useNavigate();

  function toCreateSchool() {
    alert("Não implementado");
  }

  return (
    <div>
      <div className="premium-plan-panel">
        <div className="explorer-menu">
          <header>
            <h2>Olá, {user?.name}</h2>
            <p>você está no plano Premium.</p>
          </header>

          <SimpleButton onClick={toCreateSchool}>
            Crie sua escola de música
          </SimpleButton>
        </div>
        <PlansComponent subscriptionPlan={user?.subscriptionPlan} />
      </div>
    </div>
  );
}
