import "../styles/homePage.css";
import sheetImg from "../assets/sheet-img.jpg";
import pianoImg from "../assets/piano-img.jpg";
import violinImg from "../assets/violin-img.jpg";
import { PlansComponent } from "../components/PlansComponent";
import { useNavigate } from "react-router-dom";

export function Home() {
  const navigate = useNavigate();

  function navigateToLogin() {
    navigate("/login", { state: { defaultPage: "register" } });
  }

  return (
    <div className="main">
      <div className="hero">
        <h1>Sua escola de música no seu controle.</h1>
        <p>
          Agende aulas, cadastre alunos e professores, controle finanças e
          acompanhe tudo na tela.
        </p>
        <div className="hero-images">
          <img src={pianoImg} alt="imagem de partitura" className="piano-img" />
          <img src={sheetImg} alt="imagem de partitura" className="sheet-img" />
          <img
            src={violinImg}
            alt="imagem de partitura"
            className="violin-img"
          />
        </div>
        <button
          className="standard-button"
          type="button"
          onClick={navigateToLogin}
        >
          Faça seu cadastro grátis
        </button>

        <div className="plans">
          <PlansComponent />
        </div>
      </div>
    </div>
  );
}
