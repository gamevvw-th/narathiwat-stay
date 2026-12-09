import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Stay } from "../data/stays";
import type { RoomType } from "../domain/Room";
import { calculatePrice, countNights, createBooking } from "../services/bookingService";

interface Props {
  stay: Stay;
  onClose: () => void;
  onBooked: (voucherId: string) => void;
}
export default function BookingModal({ stay, onClose, onBooked }: Props) {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [roomType, setRoomType] = useState<RoomType>("Standard");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [extraBed, setExtraBed] = useState(false);
  const [breakfast, setBreakfast] = useState(false);
  const [error, setError] = useState("");

  const nights = checkIn && checkOut ? countNights(checkIn, checkOut) : 0;
  const total = useMemo(() => {
    if (nights < 1) return 0;
    try { return calculatePrice({ stayId: stay.id, roomType, checkIn, checkOut, extraBed, breakfast }); }
    catch { return 0; }
  }, [stay.id, roomType, checkIn, checkOut, extraBed, breakfast, nights]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const booking = createBooking({ guestName, guestEmail, stayId: stay.id, roomType, checkIn, checkOut, extraBed, breakfast });
      onBooked(booking.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  return (
    <div className="booking-overlay" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="dialog-close" onClick={onClose} aria-label="ปิด">×</button>
        <p className="eyebrow">BOOK YOUR STAY</p><h2 id="booking-title">จองห้องพัก</h2><p className="muted">{stay.name} · {stay.area}</p>
        <form onSubmit={submit} className="booking-form">
          <label>ชื่อผู้เข้าพัก<input required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="ชื่อ-นามสกุล" /></label>
          <label>อีเมล<input required type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="example@email.com" /></label>
          <div className="form-grid">
            <label>วันเข้าพัก<input required type="date" value={checkIn} min={new Date().toISOString().slice(0,10)} onChange={(e) => setCheckIn(e.target.value)} /></label>
            <label>วันออก<input required type="date" value={checkOut} min={checkIn || new Date().toISOString().slice(0,10)} onChange={(e) => setCheckOut(e.target.value)} /></label>
          </div>
          <label>ประเภทห้อง<select value={roomType} onChange={(e) => setRoomType(e.target.value as RoomType)}><option value="Standard">Standard · {stay.prices.Standard.toLocaleString()} บาท/คืน</option><option value="Deluxe">Deluxe · {stay.prices.Deluxe.toLocaleString()} บาท/คืน</option><option value="Suite">Suite · {stay.prices.Suite.toLocaleString()} บาท/คืน</option></select></label>
          <div className="extras"><label className="check-label"><input type="checkbox" checked={extraBed} onChange={(e) => setExtraBed(e.target.checked)} /> เตียงเสริม (+300 บาท/คืน)</label><label className="check-label"><input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} /> อาหารเช้า (+150 บาท/คน/คืน)</label></div>
          <div className="price-preview"><span>จำนวน {nights > 0 ? nights : 0} คืน · ราคารวมโดยประมาณ</span><strong>{total.toLocaleString("th-TH")} บาท</strong></div>
          {error && <p className="error">{error}</p>}
          <button className="primary-button full" type="submit">ยืนยันการจอง</button>
        </form>
        <p className="fine-print">* ราคาวันเสาร์–อาทิตย์เพิ่ม 20% · เป็นระบบจำลอง ไม่มีการเรียกเก็บเงินจริง</p>
      </section>
    </div>
  );
}
