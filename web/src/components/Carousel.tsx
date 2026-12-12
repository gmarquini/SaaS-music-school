import "../styles/carousel.css";
import calendar from "../assets/calendar-img.jpg";

export function Carousel() {
  const content = [
    {
      title: "Feature em desenvolvimento",
      content:
        "Logo teremos um calendário interativo. Não perca isso. Várias funcionalidades estão por vir para que você possa gerenciar sua escola com maior autonomia",
      imgPath: calendar,
    },
    {
      title: "Fique alerta para novidades",
      content:
        "O site está em desenvolvimento e logo teremos novidades. Fique atento para não perder nenhuma funcionalidade que vai facilitar a gestão da sua escola de música",
      imgPath: calendar,
    },
    {
      title: "Sua escola, mesmo que pequena, merece uma gestão completa",
      content:
        "Mesmo que sua escola seja pequena, você merece ter uma gestão completa. Com o nosso sistema, você terá controle total sobre suas aulas, alunos e finanças.",
      imgPath: calendar,
    },
  ];

  function renderContent() {
    return content.map((e) => {
      return (
        <div className="carousel-item" key={e.title}>
          <img src={e.imgPath} alt={e.title} />
          <div className="carousel-text">
            <h3>{e.title}</h3>
            <p>{e.content}</p>
          </div>
        </div>
      );
    });
  }

  return (
    <main className="carousel">
      <div className="carousel-viewport">
        <div className="carousel-track">{renderContent()}</div>
      </div>
    </main>
  );
}
