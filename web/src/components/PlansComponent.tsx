import "../styles/plansComp.css";

type SubscriptionPlan = "basic" | "premium";

type PlansProps = {
  subscriptionPlan?: SubscriptionPlan;
};

export function PlansComponent(props?: PlansProps) {
  if (props?.subscriptionPlan === "basic" || !props?.subscriptionPlan) {
    return (
      <div>
        <div className="contract-plan">
          <h2>
            Contrate agora mesmo,<br></br> e tenha todo o controle da sua escola
          </h2>
          <h3>Escolas de até 5 alunos tem acesso grátis!</h3>
          <p>Sem burocracia, só entrar e usar</p>
          <button className="standard-button">Contrate já</button>
        </div>
      </div>
    );
  }

  if (props?.subscriptionPlan === "premium") {
    return (
      <div>
        <div className="contract-plan">
          <h2>Sua escola está crescendo?</h2>
          <h3>Quer expandir seu negócio?</h3>
          <p>
            Gerencie seus planos e contrate o que for mais vantajoso para você.
          </p>
          <button className="standard-button">Acesse novos planos</button>
        </div>
      </div>
    );
  } else {
    return;
  }
}
