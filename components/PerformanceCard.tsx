"use client";

import { useState } from "react";
import BuyTicketModal from "./BuyTicketModal";

type Props = {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  age: string;
  price: string;
  image: string;
  description: string;
};

export default function PerformanceCard({
  id,
  title,
  date,
  time,
  duration,
  age,
  price,
  image,
  description,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <article className="performanceCard">
        <a href={`/performances/${id}`} className="performanceImageWrap">
          <img src={image} alt={title} />
          <span className="cardDate">{date}</span>
        </a>

        <div className="cardInfo">
          <span className="cardPrice">{price}</span>
          <h3>{title}</h3>

          <div className="performanceMeta">
            <p>{time}</p>
            <p>{duration}</p>
            <p>{age}</p>
          </div>

          <p className="cardDescription">{description}</p>

          <div className="cardButtons">
            <a href={`/performances/${id}`}>Подробнее</a>
            <button type="button" onClick={() => setIsOpen(true)}>
              Забронировать
            </button>
          </div>
        </div>
      </article>

      {isOpen && (
        <BuyTicketModal
          performanceId={id}
          title={title}
          price={price}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}