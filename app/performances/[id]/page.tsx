"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import BuyTicketModal from "@/components/BuyTicketModal";

type Performance = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  age: string;
  price: string;
  image: string;
};

export default function PerformancePage() {
  const params = useParams();
  const id = params.id as string;

  const [performance, setPerformance] = useState<Performance | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function getPerformance() {
      const { data } = await supabase
        .from("performances")
        .select("*")
        .eq("id", id)
        .single();

      setPerformance(data);
    }

    getPerformance();
  }, [id]);

  if (!performance) {
    return <main className="loadingPage">Загрузка спектакля...</main>;
  }

  return (
    <main className="performancePage">
      <section
        className="performanceHero"
        style={{ backgroundImage: `url(${performance.image})` }}
      >
        <div className="performanceHeroOverlay"></div>

        <a className="backLink" href="/">
          ← Назад
        </a>

        <div className="performanceHeroContent">
          <p>{performance.date} / {performance.time}</p>
          <h1>{performance.title}</h1>
        </div>
      </section>

      <section className="performanceInfoPage">
        <div>
          <p className="goldText">О спектакле</p>
          <h2>{performance.title}</h2>
          <p>{performance.description}</p>
        </div>

        <div className="performanceSide">
          <span>{performance.price}</span>
          <span>{performance.duration}</span>
          <span>{performance.age}</span>
          <button onClick={() => setIsOpen(true)}>Купить билет</button>
        </div>
      </section>

      <section className="actorsSection">
        <p className="goldText">Состав</p>
        <h2>Кто выступает</h2>

        <div className="actorsBigGrid">
          <article>
            <strong>Мария Орлова</strong>
            <span>Главная роль</span>
          </article>

          <article>
            <strong>Алексей Смирнов</strong>
            <span>Актёр театра</span>
          </article>

          <article>
            <strong>Екатерина Волкова</strong>
            <span>Вокал</span>
          </article>
        </div>
      </section>

      {isOpen && (
        <BuyTicketModal
          performanceId={performance.id}
          title={performance.title}
          price={performance.price}
          onClose={() => setIsOpen(false)}
        />
      )}
    </main>
  );
}