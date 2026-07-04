"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  performanceId: string;
  title: string;
  price: string;
  onClose: () => void;
};

const seatRows = [
  ["A1", "A2", "A3", "A4", "A5", "A6"],
  ["B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8"],
  ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"],
  ["D1", "D2", "D3", "D4", "D5", "D6"],
];

export default function BuyTicketModal({
  performanceId,
  title,
  price,
  onClose,
}: Props) {
  const [busySeats, setBusySeats] = useState<string[]>([]);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getBusySeats();
  }, []);

  async function getBusySeats() {
    const { data } = await supabase
      .from("orders")
      .select("seat")
      .eq("performance_id", performanceId)
      .neq("status", "cancelled");

    if (data) {
      setBusySeats(data.map((order) => order.seat));
    }
  }

  async function handleBuy() {
    if (!selectedSeat || !name || !email || !phone) return;

    setLoading(true);

    const { data: existingOrder } = await supabase
      .from("orders")
      .select("id")
      .eq("performance_id", performanceId)
      .eq("seat", selectedSeat)
      .neq("status", "cancelled")
      .maybeSingle();

    if (existingOrder) {
      alert("Это место уже занято. Выберите другое.");
      setSelectedSeat("");
      await getBusySeats();
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("orders").insert({
      performance_id: performanceId,
      performance_title: title,
      customer_name: name,
      email,
      phone,
      seat: selectedSeat,
      status: "created",
    });

    if (!error) {
      await getBusySeats();
      setSuccess(true);
    }

    setLoading(false);
  }

  return (
    <div className="modalOverlay">
      <div className="ticketModal">
        <button className="closeModal" onClick={onClose}>
          ×
        </button>

        {!success ? (
          <>
            <p className="modalLabel">Покупка билета</p>
            <h2>{title}</h2>
            <span>{price}</span>

            <div className="stage">СЦЕНА</div>

            <div className="hallScheme">
              {seatRows.map((row, index) => (
                <div className="seatRow" key={index}>
                  {row.map((seat) => {
                    const isBusy = busySeats.includes(seat);
                    const isSelected = selectedSeat === seat;

                    return (
                      <button
                        key={seat}
                        type="button"
                        onClick={() => setSelectedSeat(seat)}
                        className={`seat ${isBusy ? "busy" : ""} ${
                          isSelected ? "selected" : ""
                        }`}
                        disabled={isBusy}
                      >
                        {seat}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="seatLegend">
              <span><b className="freeDot"></b> свободно</span>
              <span><b className="selectedDot"></b> выбрано</span>
              <span><b className="busyDot"></b> занято</span>
            </div>

            <p className="selectedSeat">
              Выбранное место: <b>{selectedSeat || "не выбрано"}</b>
            </p>

            <form className="ticketForm">
              <input
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                placeholder="Email для билета"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <button
                type="button"
                onClick={handleBuy}
                disabled={!selectedSeat || !name || !email || !phone || loading}
              >
                {loading ? "Создаём бронь..." : "Забронировать билет"}
              </button>
            </form>
          </>
        ) : (
          <div className="successBox">
            <p className="modalLabel">Бронь создана</p>
            <h2>Билет почти готов</h2>

            <div className="ticketPreview">
              <span>Электронный билет</span>
              <h3>{title}</h3>
              <p>Место: {selectedSeat}</p>
              <p>Гость: {name}</p>
              <p>Email: {email}</p>
            </div>

            <p>
              Место забронировано. Позже мы подключим оплату, и после оплаты
              билет с QR-кодом будет приходить на почту.
            </p>

            <button type="button" onClick={onClose}>
              Закрыть
            </button>
          </div>
        )}
      </div>
    </div>
  );
}