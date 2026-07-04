export default function Header() {
  return (
    <header className="navbar">
      <a href="/" className="logo">
        THEATRE
      </a>

      <nav>
        <a href="#performances">Репертуар</a>
        <a href="#reviews">Отзывы</a>
        <a href="#order">Заказать</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <a href="#performances" className="navButton">
        Купить билет
      </a>
    </header>
  );
}