"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Review = {
  id?: string;
  name: string;
  rating: string;
  text: string;
};

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    getReviews();
  }, []);

  async function getReviews() {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setReviews(data);
    }
  }

  async function addReview() {
    if (!name || !rating || !text) return;

    const { error } = await supabase.from("reviews").insert({
      name,
      rating,
      text,
    });

    if (!error) {
      setName("");
      setRating("");
      setText("");
      getReviews();
    }
  }

  return (
    <section id="reviews" className="reviews">
      <div className="sectionTop dark">
        <p>Отзывы</p>
        <h2>Что говорят наши зрители</h2>
      </div>

      <div className="reviewsGrid">
        {reviews.map((review) => (
          <article key={review.id}>
            <div>{review.rating}</div>
            <p>{review.text}</p>
            <span>{review.name}</span>
          </article>
        ))}
      </div>

      <form className="reviewForm">
        <input
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="">Оценка</option>
          <option value="★★★★★">★★★★★</option>
          <option value="★★★★☆">★★★★☆</option>
          <option value="★★★☆☆">★★★☆☆</option>
        </select>

        <textarea
          placeholder="Ваш отзыв"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button type="button" onClick={addReview}>
          Оставить отзыв
        </button>
      </form>
    </section>
  );
}