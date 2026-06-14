export function NewCoursePage() {
  return (
    <div>
      <form action="post">
        <label htmlFor="title">Titulo do curso</label>
        <input type="text" name="title" />

        <label htmlFor=""></label>
        <button type="submit" className="standard-button">
          Adicionar curso
        </button>
      </form>
    </div>
  )
}
