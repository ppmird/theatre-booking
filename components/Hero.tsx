import Header from "./Header";

export default function Hero() {
  return (
    <section className="hero">
      <div className="heroNoise"></div>
      <div className="overlay"></div>

      <Header />

      <div className="heroContent">
        <div className="heroLine"></div>

        <span className="year">2026</span>

        <p className="heroSmallText">Театральный сезон</p>

        <h1>РЕПЕРТУАР</h1>

        <p className="heroDescription">
          Премиальные постановки, концерты и живые выступления в атмосфере
          большого театра.
        </p>

        <div className="heroButtons">
          <a href="#performances" className="mainButton">
            Смотреть афишу
          </a>

          <a href="#order" className="secondaryButton">
            Заказать выступление
          </a>
        </div>

        <a href="#performances" className="scrollDown">
          ↓
        </a>
      </div>
    </section>
  );
}