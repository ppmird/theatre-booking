"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import PerformanceCard from "./PerformanceCard";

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

export default function Performances() {
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPerformances();
  }, []);

  async function getPerformances() {
    const { data, error } = await supabase
      .from("performances")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setPerformances(data);
    }
  }

  const filteredPerformances = performances.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="performances" className="performances">
      <div className="sectionTop">
        <p>Афиша</p>
        <h2>Ближайшие выступления</h2>
      </div>

      <input
        className="searchInput"
        placeholder="Найти выступление"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="performanceGrid">
        {filteredPerformances.map((item) => (
          <PerformanceCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}