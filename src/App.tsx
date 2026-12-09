
import { useEffect, useState } from "react";
import Header from "./components/Header";
import StayCard from "./components/StayCard";
import StayDetail from "./components/StayDetail";
import BookingModal from "./components/BookingModal";
import AdminPanel from "./components/AdminPanel";
import Voucher from "./components/Voucher";
import { stays } from "./data/stays";
import type { Stay } from "./data/stays";
import type { Booking, BookingStatus } from "./domain/Booking";
import { getBookings, updateBookingStatus } from "./services/bookingService";
import { supabase } from "./lib/supabase";
import type { User } from "@supabase/supabase-js";
import AuthModal from "./components/AuthModal";

export default function App() {
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);
  const [detailStay, setDetailStay] = useState<Stay | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [voucher, setVoucher] = useState<Booking | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [search, setSearch] = useState("");
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    setBookings(getBookings());

    supabase.auth.getSession().then(({ data }) => {
      setAuthUser(data.session?.user ?? null);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) window.alert(`ออกจากระบบไม่สำเร็จ: ${error.message}`);
  }

  const headerProps = {
    onAdminClick: () => setShowAdmin(true),
    onAuthClick: () => setShowAuth(true),
    onLogoutClick: logout,
    userEmail: authUser?.email ?? null,
  };

  function booked(id: string) {
    const booking = getBookings().find((item) => item.id === id);
    setBookings(getBookings());
    setSelectedStay(null);

    if (booking) {
      setVoucher(booking);
    }
  }

  function changeStatus(id: string, status: BookingStatus) {
    updateBookingStatus(id, status);
    setBookings(getBookings());
  }

  const visibleStays = stays.filter((stay) =>
    `${stay.name} ${stay.area}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ถ้าเลือกที่พัก ให้แสดงหน้ารายละเอียดแทนหน้าหลัก
  if (detailStay) {
    return (
      <>
        <Header {...headerProps} />

        <StayDetail
          stay={detailStay}
          onBack={() => setDetailStay(null)}
          onBook={() => {
            setSelectedStay(detailStay);
            setDetailStay(null);
          }}
        />

        {showAdmin && (
          <AdminPanel
            bookings={bookings}
            onStatusChange={changeStatus}
            onClose={() => setShowAdmin(false)}
          />
        )}

        {voucher && (
          <Voucher
            booking={voucher}
            onClose={() => setVoucher(null)}
          />
        )}

        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </>
    );
  }

  return (
    <>
      <Header {...headerProps} />

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-kicker">
              DISCOVER THE SOUTH · NARATHIWAT
            </p>

            <h1>
              การเดินทางที่ดี
              <br />
              <em>เริ่มต้นจากที่พักที่ใช่</em>
            </h1>

            <p className="hero-copy">
              ค้นพบที่พักแสนสบายในจังหวัดนราธิวาส
              <br />
              แล้วออกไปสัมผัสเสน่ห์ของเมืองปลายด้ามขวาน
            </p>

            <a className="primary-button hero-button" href="#stays">
              ค้นหาที่พัก <span>→</span>
            </a>
          </div>

          <div className="hero-note">
            <span>01 / 06</span>
            <span>STAY · EXPLORE · ENJOY</span>
          </div>
        </section>

        <section className="search-strip">
          <div>
            <span className="search-label">ค้นหาที่พัก</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาชื่อที่พักหรืออำเภอ..."
            />
          </div>

          <a href="#stays" className="search-action">
            ค้นหา <span>→</span>
          </a>
        </section>

        <section className="section stays-section" id="stays">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>ที่พักแนะนำในนราธิวาส</h2>
              <p className="muted">
                เลือกที่พักที่เหมาะกับการเดินทางของคุณ
              </p>
            </div>

            <span className="result-count">
              0{visibleStays.length} PLACES
            </span>
          </div>

          <div className="stay-grid">
            {visibleStays.map((stay) => (
              <StayCard
                key={stay.id}
                stay={stay}
                onBook={setDetailStay}
              />
            ))}
          </div>

          {visibleStays.length === 0 && (
            <div className="empty-state">
              ไม่พบที่พักที่ตรงกับคำค้นหา
            </div>
          )}

          <p className="demo-note">
            หมายเหตุ: รายชื่อและราคาเป็นข้อมูลสมมติสำหรับทดลองระบบ
            ไม่ใช่ข้อเสนอจองจากโรงแรมจริง
          </p>
        </section>

        <section className="how-section" id="how">
          <div className="section">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>จองง่าย ๆ ใน 3 ขั้นตอน</h2>

            <div className="steps">
              <div>
                <b>01</b>
                <h3>เลือกที่พัก</h3>
                <p>ค้นหาและเลือกที่พักที่ตรงใจ</p>
              </div>

              <div>
                <b>02</b>
                <h3>กรอกรายละเอียด</h3>
                <p>เลือกวันเข้าพัก ประเภทห้อง และบริการเสริม</p>
              </div>

              <div>
                <b>03</b>
                <h3>รับการยืนยัน</h3>
                <p>รับหมายเลขการจองและ Voucher</p>
              </div>
            </div>
          </div>
        </section>

        <section className="policy-section section" id="policy">
          <p className="eyebrow">BOOKING POLICY</p>
          <h2>นโยบายการจอง</h2>

          <div className="policy-grid">
            <p>
              <b>การยืนยัน</b>
              <br />
              ระบบจะสร้างหมายเลขการจองเมื่อส่งแบบฟอร์มสำเร็จ
            </p>

            <p>
              <b>การยกเลิก</b>
              <br />
              เวอร์ชันจำลองสามารถเปลี่ยนสถานะเป็นยกเลิกได้ในหน้าจัดการ
            </p>

            <p>
              <b>การชำระเงิน</b>
              <br />
              ไม่มีการตัดเงินจริง สถานะชำระเงินใช้เพื่อสาธิตเท่านั้น
            </p>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#">
          <span className="brand-mark">N</span>
          <span>
            NARATHIWAT <b>STAY</b>
          </span>
        </a>

        <p>© 2026 Narathiwat Stay · Demo Booking Website</p>
      </footer>

      {selectedStay && (
        <BookingModal
          stay={selectedStay}
          onClose={() => setSelectedStay(null)}
          onBooked={booked}
        />
      )}

      {showAdmin && (
        <AdminPanel
          bookings={bookings}
          onStatusChange={changeStatus}
          onClose={() => setShowAdmin(false)}
        />
      )}

      {voucher && (
        <Voucher
          booking={voucher}
          onClose={() => setVoucher(null)}
        />
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
