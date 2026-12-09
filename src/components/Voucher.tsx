import type { Booking } from "../domain/Booking";

interface Props { booking: Booking; onClose: () => void; }
export default function Voucher({ booking, onClose }: Props) {
  return (
    <div className="booking-overlay"><section className="booking-dialog voucher" role="dialog" aria-modal="true">
      <div className="voucher-icon">✓</div><p className="eyebrow">BOOKING CONFIRMED</p><h2>จองห้องพักสำเร็จ!</h2><p className="muted">กรุณาบันทึกหมายเลขการจองเพื่อใช้อ้างอิง</p>
      <div className="voucher-code">{booking.id}</div>
      <div className="voucher-details"><div><span>ผู้เข้าพัก</span><b>{booking.guestName}</b></div><div><span>ที่พัก</span><b>{booking.stayName}</b></div><div><span>ประเภทห้อง</span><b>{booking.roomType}</b></div><div><span>วันเข้าพัก</span><b>{booking.checkIn} – {booking.checkOut}</b></div><div><span>จำนวนคืน</span><b>{booking.nights} คืน</b></div><div><span>สถานะ</span><b>{booking.status}</b></div></div>
      <div className="voucher-total"><span>ยอดรวม (ชำระจำลอง)</span><strong>{booking.totalPrice.toLocaleString()} บาท</strong></div>
      <div className="voucher-actions"><button className="outline-button" onClick={() => window.print()}>พิมพ์ Voucher</button><button className="primary-button" onClick={onClose}>เสร็จสิ้น</button></div>
    </section></div>
  );
}
