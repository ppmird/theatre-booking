"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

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

type Actor = {
  id: string;
  performance_id: string;
  name: string;
  role: string;
  image: string;
};

type Order = {
  id: string;
  performance_title: string;
  customer_name: string;
  email: string;
  phone: string;
  seat: string;
  status: string;
  created_at: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [performances, setPerformances] = useState<Performance[]>([]);
  const [actors, setActors] = useState<Actor[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("");
  const [age, setAge] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const [editingId, setEditingId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editDuration, setEditDuration] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState("");

  const [actorPerformanceId, setActorPerformanceId] = useState("");
  const [actorName, setActorName] = useState("");
  const [actorRole, setActorRole] = useState("");
  const [actorImage, setActorImage] = useState("");

  const [uploading, setUploading] = useState(false);
  const [actorUploading, setActorUploading] = useState(false);
  const [editUploading, setEditUploading] = useState(false);

  useEffect(() => {
    const isAuth = localStorage.getItem("admin-auth");

    if (isAuth !== "true") {
      router.push("/admin/login");
      return;
    }

    getPerformances();
    getActors();
    getOrders();
  }, [router]);

  function logout() {
    localStorage.removeItem("admin-auth");
    router.push("/admin/login");
  }

  async function getPerformances() {
    const { data } = await supabase
      .from("performances")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setPerformances(data);
  }

  async function getActors() {
    const { data } = await supabase
      .from("actors")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setActors(data);
  }

  async function getOrders() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setOrders(data);
  }

  async function uploadToBucket(file: File, bucket: string) {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage.from(bucket).upload(fileName, file);

    if (error) {
      alert("Ошибка загрузки фото");
      return "";
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function uploadImage(file: File) {
    setUploading(true);
    const url = await uploadToBucket(file, "performance-images");
    if (url) setImage(url);
    setUploading(false);
  }

  async function uploadEditImage(file: File) {
    setEditUploading(true);
    const url = await uploadToBucket(file, "performance-images");
    if (url) setEditImage(url);
    setEditUploading(false);
  }

  async function uploadActorImage(file: File) {
    setActorUploading(true);
    const url = await uploadToBucket(file, "actor-images");
    if (url) setActorImage(url);
    setActorUploading(false);
  }

  async function addPerformance() {
    if (!title || !description || !date || !time || !price || !image) {
      alert("Заполни обязательные поля и загрузи фото");
      return;
    }

    await supabase.from("performances").insert({
      title,
      description,
      date,
      time,
      duration,
      age,
      price,
      image,
    });

    setTitle("");
    setDescription("");
    setDate("");
    setTime("");
    setDuration("");
    setAge("");
    setPrice("");
    setImage("");

    getPerformances();
  }

  function startEdit(item: Performance) {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditDescription(item.description);
    setEditDate(item.date);
    setEditTime(item.time);
    setEditDuration(item.duration);
    setEditAge(item.age);
    setEditPrice(item.price);
    setEditImage(item.image);
  }

  function cancelEdit() {
    setEditingId("");
  }

  async function saveEdit() {
    await supabase
      .from("performances")
      .update({
        title: editTitle,
        description: editDescription,
        date: editDate,
        time: editTime,
        duration: editDuration,
        age: editAge,
        price: editPrice,
        image: editImage,
      })
      .eq("id", editingId);

    setEditingId("");
    getPerformances();
  }

  async function addActor() {
    if (!actorPerformanceId || !actorName || !actorRole || !actorImage) {
      alert("Выбери спектакль, заполни имя, роль и загрузи фото");
      return;
    }

    await supabase.from("actors").insert({
      performance_id: actorPerformanceId,
      name: actorName,
      role: actorRole,
      image: actorImage,
    });

    setActorPerformanceId("");
    setActorName("");
    setActorRole("");
    setActorImage("");

    getActors();
  }

  async function deletePerformance(id: string) {
    await supabase.from("performances").delete().eq("id", id);
    getPerformances();
    getActors();
  }

  async function deleteActor(id: string) {
    await supabase.from("actors").delete().eq("id", id);
    getActors();
  }

  return (
    <main className="adminPage">
      <aside className="adminSidebar">
        <h1>THEATRE ADMIN</h1>
        <a href="/">← На сайт</a>
        <button type="button" onClick={logout}>
          Выйти
        </button>
      </aside>

      <section className="adminContent">
        <h2>Спектакли</h2>

        <div className="adminForm">
          <input placeholder="Название" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea placeholder="Описание" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input placeholder="Дата, например 05.12" value={date} onChange={(e) => setDate(e.target.value)} />
          <input placeholder="Время, например 19:00" value={time} onChange={(e) => setTime(e.target.value)} />
          <input placeholder="Длительность" value={duration} onChange={(e) => setDuration(e.target.value)} />
          <input placeholder="Возраст, например 16+" value={age} onChange={(e) => setAge(e.target.value)} />
          <input placeholder="Цена, например от 1000 ₽" value={price} onChange={(e) => setPrice(e.target.value)} />

          <label className="uploadBox">
            {uploading ? "Загрузка..." : "Загрузить фото спектакля"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadImage(file);
              }}
            />
          </label>

          {image && <img className="adminPreview" src={image} alt="Preview" />}

          <button type="button" onClick={addPerformance}>
            Добавить спектакль
          </button>
        </div>

        {editingId && (
          <div className="editPanel">
            <h3>Редактировать спектакль</h3>

            <div className="adminForm">
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
              <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
              <input value={editDate} onChange={(e) => setEditDate(e.target.value)} />
              <input value={editTime} onChange={(e) => setEditTime(e.target.value)} />
              <input value={editDuration} onChange={(e) => setEditDuration(e.target.value)} />
              <input value={editAge} onChange={(e) => setEditAge(e.target.value)} />
              <input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />

              <label className="uploadBox">
                {editUploading ? "Загрузка..." : "Заменить фото"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) uploadEditImage(file);
                  }}
                />
              </label>

              {editImage && <img className="adminPreview" src={editImage} alt="Edit preview" />}

              <div className="adminActions">
                <button type="button" onClick={saveEdit}>
                  Сохранить
                </button>
                <button type="button" className="cancelButton" onClick={cancelEdit}>
                  Отмена
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="adminList">
          {performances.map((item) => (
            <article key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.date} / {item.time}</p>
                <span>{item.price}</span>
              </div>

              <div className="adminActions">
                <button type="button" onClick={() => startEdit(item)}>
                  Редактировать
                </button>
                <button type="button" onClick={() => deletePerformance(item.id)}>
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>

        <h2 className="adminSecondTitle">Актёры</h2>

        <div className="adminForm">
          <select value={actorPerformanceId} onChange={(e) => setActorPerformanceId(e.target.value)}>
            <option value="">Выбери спектакль</option>
            {performances.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <input placeholder="Имя актёра" value={actorName} onChange={(e) => setActorName(e.target.value)} />
          <input placeholder="Роль" value={actorRole} onChange={(e) => setActorRole(e.target.value)} />

          <label className="uploadBox">
            {actorUploading ? "Загрузка..." : "Загрузить фото актёра"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadActorImage(file);
              }}
            />
          </label>

          {actorImage && <img className="adminPreview" src={actorImage} alt="Actor preview" />}

          <button type="button" onClick={addActor}>
            Добавить актёра
          </button>
        </div>

        <div className="adminActorsList">
          {actors.map((actor) => (
            <article key={actor.id}>
              <img src={actor.image} alt={actor.name} />

              <div>
                <h3>{actor.name}</h3>
                <p>{actor.role}</p>
              </div>

              <button type="button" onClick={() => deleteActor(actor.id)}>
                Удалить
              </button>
            </article>
          ))}
        </div>

        <h2 className="adminSecondTitle">Заказы</h2>

        <div className="ordersList">
          {orders.map((order) => (
            <article key={order.id}>
              <div>
                <h3>{order.performance_title}</h3>
                <p>Гость: {order.customer_name}</p>
                <p>Место: {order.seat}</p>
                <p>Email: {order.email}</p>
                <p>Телефон: {order.phone}</p>
              </div>

              <span>{order.status}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}