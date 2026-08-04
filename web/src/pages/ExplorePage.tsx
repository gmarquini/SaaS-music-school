// O explorer é uma recepção após o login.

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export function ExplorePage() {
  const authContext = useContext(AuthContext);
  const user = authContext?.user;

  if (user?.subscriptionPlan === "basic") {
    return (
      <div>
        <div className="basic-plan-panel">
          <title>Olá {user?.name}, você está no plano basic.</title>
          Faça upgrade para o plano Premium e tenha acesso a recursos
          adicionais. Clique aqui.
          <div>Chat</div>
          <div>Materiais</div>
        </div>
      </div>
    );
  }

  if (user?.subscriptionPlan === "premium") {
    return (
      <div className="premium-plan-panel">
        <div>Olá {user?.name}, você está no plano Premium.</div>
      </div>
    );
  }
}
