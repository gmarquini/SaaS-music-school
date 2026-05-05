import { useState } from 'react'
import type { FormEvent } from 'react'
import '../styles/loginPage.css'
import { createSession, createUser } from '../services/logIn'

type User = {
  id: string
  name: string
  email: string
  role: string
}

type LoginComponentProps = {
  onLoginSuccess: (user: User) => void
}

export function LoginPage({ onLoginSuccess }: LoginComponentProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const isRegister = authMode === 'register'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (isRegister) {
      if (password !== confirmPassword) {
        alert('As senhas não conferem.')
        return
      }

      try {
        await createUser({ name, email, password })
        alert('Cadastro realizado com sucesso! Volte ao login para acessar.')
        setAuthMode('login')
      } catch {
        alert('Falha no cadastro. Verifique os dados e tente novamente.')
      }

      return
    }

    try {
      const { user } = await createSession({ email, password })
      onLoginSuccess(user)
    } catch {
      alert('Falha no login. Verifique seu email e senha.')
    }
  }

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Lado Esquerdo - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            <div className="trumpet-icon">
              <span>🎶</span>🎺
            </div>
            <h1>Sua escola de Música</h1>
            <p>No seu controle</p>
            <div className="brand-decorative">
              <div className="deco-line"></div>
              <span>Música para a vida.</span>
              <div className="deco-line"></div>
            </div>
          </div>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="login-form-container">
          <div className="form-header">
            <h2>{isRegister ? 'Criar conta' : 'Bem-vindo de volta'}</h2>
            <p>
              {isRegister
                ? 'Preencha os dados para criar sua conta'
                : 'Entre na sua conta para continuar'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {isRegister && (
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Seu nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="seu.email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '🫥'}
                </button>
              </div>
            </div>

            {isRegister && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar senha</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {!isRegister && (
              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Lembrar-me</span>
                </label>
                <a href="#" className="forgot-password">
                  Esqueci a senha
                </a>
              </div>
            )}

            <button type="submit" className="login-button">
              {isRegister ? 'Cadastrar' : 'Entrar'}
            </button>
          </form>

          <div className="divider">
            <span>{isRegister ? 'Já tem conta?' : 'Não tem conta?'}</span>
          </div>

          <button
            className="register-button"
            onClick={() => setAuthMode(isRegister ? 'login' : 'register')}
          >
            {isRegister ? 'Voltar ao login' : 'Criar uma conta'}
          </button>

          <div className="login-footer">
            <p>Ao continuar, você concorda com nossos Termos de Serviço</p>
          </div>
        </div>
      </div>
    </div>
  )
}
