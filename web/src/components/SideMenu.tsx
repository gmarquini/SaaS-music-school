import { Outlet, useNavigate } from "react-router-dom";
import "../styles/sideMenu.css";

export function SideMenu() {
  const navigate = useNavigate();

  function handleClick(link: string) {
    navigate(`/${link}`);
  }
  return (
    <div className="side-menu">
      <aside>
        <ul>
          <li onClick={() => handleClick("/")}>Home</li>
          <li onClick={() => handleClick("/")}>Planos</li>
          <li onClick={() => handleClick("/")}>Criar Escola</li>
          <li onClick={() => handleClick("/")}>Calendário</li>
        </ul>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
