const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer>
      <p>&copy; {CURRENT_YEAR} Учебный проект. Все права защищены.</p>
      <p>Дисциплина: Фронтенд и бэкенд разработка</p>
    </footer>
  )
}
