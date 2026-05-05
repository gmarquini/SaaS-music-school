import '../styles/notFoundPage.css'
import musicBear from '../assets/musicBear.png'
import { useNavigate } from 'react-router'

export function NotFoundPage() {
  const navigate = useNavigate()

  function navigateToHome() {
    navigate('/')
  }
  return (
    <div className="not-found-page">
      <h1>Página não encontrada (404)</h1>
      <img src={musicBear} alt="" />
      <p onClick={navigateToHome}>Voltar ao início</p>
    </div>
  )
}
