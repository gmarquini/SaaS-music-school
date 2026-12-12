// O explorer é uma recepção após o login.

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/explorerPage.css";
import { BasicPlanExplorer } from "../components/BasicPlanExplorer";
import { PremiumPlanExplorer } from "../components/PremiumPlanExplorer";

export function ExplorerPage() {
  const authContext = useContext(AuthContext);
  const user = authContext?.user;

  function renderContent() {
    if (user?.subscriptionPlan === "basic") {
      return <BasicPlanExplorer />;
    }
    if (user?.subscriptionPlan === "premium") {
      return <PremiumPlanExplorer />;
    } else {
      return <div>Problema com o user</div>;
    }
  }

  return (
    <div className="explorer-page">
      <main>{renderContent()}</main>
    </div>
  );
}
