import '../styles/loginComp.css'

type StudentComponentProps = {
  user: {
    id: string
    name: string
    email: string
    role: string
  }
  onLogout: () => void
}

function StudentComponent({ user, onLogout }: StudentComponentProps) {
  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-brand"></div>

        <div className="login-form-container">
          <div className="form-header">
            <h2>Painel do Estudante</h2>
            <p>Aprenda música aqui.</p>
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

export { StudentComponent }
