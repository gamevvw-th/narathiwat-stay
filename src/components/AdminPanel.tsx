
import { useState } from "react";
import type { Booking, BookingStatus } from "../domain/Booking";

interface Props {
  bookings: Booking[];
  onStatusChange: (id: string, status: BookingStatus) => void;
  onClose: () => void;
}

export default function AdminPanel({
  bookings,
  onStatusChange,
  onClose,
}: Props) {
  const [filter, setFilter] = useState("ทั้งหมด");
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const filtered =
    filter === "ทั้งหมด"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  const handleCancel = (id: string) => {
    onStatusChange(id, "ยกเลิก");
    setConfirmCancelId(null);
  };

  return (
    <div
      className="booking-overlay"
      role="presentation"
      onMouseDown={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <section className="booking-dialog admin-dialog" role="dialog" aria-modal="true">
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="ปิด"
        >
          ×
        </button>

        <p className="eyebrow">DEMO ADMIN</p>
        <h2>จัดการรายการจอง</h2>

        <label className="filter-label">
          กรองสถานะ
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>ทั้งหมด</option>
            <option>จองแล้ว</option>
            <option>ชำระเงินแล้ว</option>
            <option>เช็คอินแล้ว</option>
            <option>ยกเลิก</option>
          </select>
        </label>

        {filtered.length === 0 ? (
          <div className="empty-state">
            ยังไม่มีรายการจองในสถานะนี้
          </div>
        ) : (
          <div className="booking-list">
            {filtered.map((booking) => (
              <article className="booking-row" key={booking.id}>
                <div>
                  <b>{booking.guestName}</b>

                  <p>
                    {booking.id} · {booking.stayName}
                  </p>

                  <p>
                    {booking.checkIn} ถึง {booking.checkOut} ·{" "}
                    {booking.roomType}
                  </p>

                  <strong>
                    {booking.totalPrice.toLocaleString()} บาท
                  </strong>
                </div>

                <div className="booking-actions">
                  {booking.status === "ยกเลิก" ? (
                    <span className="cancelled-status">
                      ยกเลิกแล้ว
                    </span>
                  ) : (
                    <>
                      <select
                        aria-label={`สถานะ ${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          onStatusChange(
                            booking.id,
                            e.target.value as BookingStatus
                          )
                        }
                      >
                        {(
                          [
                            "จองแล้ว",
                            "ชำระเงินแล้ว",
                            "เช็คอินแล้ว",
                          ] as BookingStatus[]
                        ).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        className="cancel-booking-button"
                        onClick={() =>
                          setConfirmCancelId(booking.id)
                        }
                      >
                        ยกเลิกการจอง
                      </button>
                    </>
                  )}
                </div>

                {confirmCancelId === booking.id && (
                  <div className="cancel-confirmation">
                    <p>
                      คุณต้องการยกเลิกการจองของ{" "}
                      <strong>{booking.guestName}</strong> ใช่หรือไม่?
                    </p>

                    <button
                      type="button"
                      className="confirm-cancel-button"
                      onClick={() => handleCancel(booking.id)}
                    >
                      ยืนยันยกเลิก
                    </button>

                    <button
                      type="button"
                      className="keep-booking-button"
                      onClick={() => setConfirmCancelId(null)}
                    >
                      ไม่ยกเลิก
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
