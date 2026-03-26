import './NotFound.scss'

export const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found__container">
        <h1 className="not-found__title">404</h1>
        <p className="not-found__message">Страница не найдена</p>
        <a href="/" className="not-found__link">Вернуться на главную</a>
      </div>
    </div>
  )
}