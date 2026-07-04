"use client";

import { useState } from "react";

export default function Order() {
  const [sent, setSent] = useState(false);

  return (
    <section id="order" className="order">
      <div className="orderImage"></div>

      <div className="orderContent">
        <p>Частное мероприятие</p>
        <h2>Заказать выступление</h2>

        {!sent ? (
          <form>
            <input placeholder="Ваше имя" />
            <input placeholder="Email" />
            <input placeholder="Телефон" />
            <textarea placeholder="Опишите мероприятие"></textarea>

            <button type="button" onClick={() => setSent(true)}>
              Отправить заявку
            </button>
          </form>
        ) : (
          <div className="orderSuccess">
            <h3>Заявка отправлена</h3>
            <p>
              Мы получили вашу заявку. Администратор театра свяжется с вами для
              уточнения даты, формата выступления и стоимости.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}