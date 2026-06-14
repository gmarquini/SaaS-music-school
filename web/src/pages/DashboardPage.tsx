import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getCourses } from '../services/api'
import type { Course } from '../services/api'
import '../styles/dashboard.css'
import { OptionsComponent } from '../components/OptionsComponent'
import { useNavigate } from 'react-router-dom'

export function DashboardPage() {
  const authContext = useContext(AuthContext)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  function NavigateToCoursePage() {
    navigate('/course')
  }

  function NavigateToNewCoursePage() {
    navigate('/newCoursePage')
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses()
        setCourses(data)
      } catch (error) {
        console.error('Erro ao buscar cursos:', error)
      } finally {
        setLoading(false)
      }
    }

    if (authContext?.isAuthenticated) {
      fetchCourses()
    }
  }, [authContext?.isAuthenticated])

  if (!authContext?.isAuthenticated) {
    return <div>Carregando...</div>
  }

  const { user } = authContext

  const renderDashboardContent = () => {
    switch (user.role) {
      case 'manager': {
        return (
          <div className="dashboard-content">
            <OptionsComponent />
            <h2>Bem-vindo, {user.name} (Gerente)</h2>
            <div className="stats">
              <div className="stat-card">
                <h3>Total de Cursos</h3>
                <p>{courses.length}</p>
              </div>
              <div className="stat-card">
                <h3>Professores</h3>
                <p>{new Set(courses.map((c) => c.teacher.id)).size}</p>
              </div>
              <div className="stat-card">
                <h3>Alunos</h3>
                <p>
                  {
                    new Set(courses.flatMap((c) => c.students.map((s) => s.id)))
                      .size
                  }
                </p>
              </div>
            </div>
            <div className="courses-list">
              <header className="courses-header">
                <h3>Cursos</h3>
                <button
                  className="standard-button"
                  onClick={NavigateToNewCoursePage}
                >
                  Adicionar curso
                </button>
              </header>
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="course-item"
                  onClick={NavigateToCoursePage}
                >
                  <h4>{course.name}</h4>
                  <p>Professor: {course.teacher.name}</p>
                  <p>Instrumento: {course.instrument}</p>
                  <p>Preço: R$ {course.price}</p>
                  <p>Alunos: {course.students.length}</p>
                </div>
              ))}
            </div>
          </div>
        )
      }
      case 'teacher': {
        const teacherCourses = courses.filter((c) => c.teacher.id === user.id)
        return (
          <div className="dashboard-content">
            <h2>Bem-vindo, {user.name} (Professor)</h2>
            <div className="stats">
              <div className="stat-card">
                <h3>Meus Cursos</h3>
                <p>{teacherCourses.length}</p>
              </div>
              <div className="stat-card">
                <h3>Total de Alunos</h3>
                <p>
                  {teacherCourses.reduce(
                    (acc, c) => acc + c.students.length,
                    0
                  )}
                </p>
              </div>
            </div>
            <div className="courses-list">
              <h3>Meus Cursos</h3>
              {teacherCourses.map((course) => (
                <div key={course.id} className="course-item">
                  <h4>{course.name}</h4>
                  <p>Instrumento: {course.instrument}</p>
                  <p>Preço: R$ {course.price}</p>
                  <p>Alunos: {course.students.map((s) => s.name).join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        )
      }
      case 'student': {
        const studentCourses = courses.filter((c) =>
          c.students.some((s) => s.id === user.id)
        )
        return (
          <div className="dashboard-content">
            <h2>Bem-vindo, {user.name} (Aluno)</h2>
            <div className="stats">
              <div className="stat-card">
                <h3>Meus Cursos</h3>
                <p>{studentCourses.length}</p>
              </div>
            </div>
            <div className="courses-list">
              <h3>Meus Cursos</h3>
              {studentCourses.map((course) => (
                <div key={course.id} className="course-item">
                  <h4>{course.name}</h4>
                  <p>Professor: {course.teacher.name}</p>
                  <p>Instrumento: {course.instrument}</p>
                  <p>Preço: R$ {course.price}</p>
                </div>
              ))}
            </div>
          </div>
        )
      }
      default:
        return <div>Role não reconhecida</div>
    }
  }

  const handleLogout = () => {
    authContext.logout()
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <button onClick={handleLogout} className="logout-button">
          Sair
        </button>
      </div>
      {loading ? <div>Carregando...</div> : renderDashboardContent()}
    </div>
  )
}
