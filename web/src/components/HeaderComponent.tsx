import userIcon from '../assets/user-icon.svg'
import pianoIcon from '../assets/piano-icon.svg'
import { Outlet } from 'react-router-dom'
import '../styles/header.css'
import { useNavigate } from 'react-router-dom'

export function HeaderComponent() {
  const navigate = useNavigate()

  function navigateToHome() {
    navigate('/')
  }

  return (
    <div>
      <header>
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
          />
        </div>
      </header>

      <Outlet />
    </div>
  )
}
