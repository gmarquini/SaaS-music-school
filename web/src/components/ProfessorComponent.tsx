import '../styles/loginComp.css'

type ProfessorComponentProps = {
  user: {
    id: string
    name: string
    email: string
    role: string
  }
  onLogout: () => void
}

function ProfessorComponent({ user, onLogout }: ProfessorComponentProps) {
  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-brand">
          <div className="brand-content">
            <div className="trumpet-icon">
              <span>🎶</span>🎺
            </div>
            <h1>Bem-vindo, {user.name}</h1>
            <p>
              Você está logado como <strong>Professor</strong>
            </p>
            <div className="brand-decorative">
              <div className="deco-line"></div>
              <span>{user.email}</span>
              <div className="deco-line"></div>
            </div>
          </div>
        </div>

        <div className="login-form-container">
          <div className="form-header">
            <h2>Painel do Professor</h2>
            <p>Ensine música aos seus alunos aqui.</p>
          </div>

          <div className="login-form user-page-content">
            <div className="form-group">
              <label>Nome</label>
              <p>{user.name}</p>
            </div>

            <div className="form-group">
              <label>Email</label>
              <p>{user.email}</p>
            </div>

            <div className="form-group">
              <label>Função</label>
              <p>{user.role}</p>
            </div>

            <button type="button" className="login-button" onClick={onLogout}>
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { ProfessorComponent }
