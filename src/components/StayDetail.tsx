
import type { Stay } from "../data/stays";

interface Props {
  stay: Stay;
  onBack: () => void;
  onBook: () => void;
}

const sampleDetails: Record<
  string,
  { introduction: string; facilities: string[]; highlights: string[] }
> = {
  "stay-01": {
    introduction: "ที่พักตัวอย่างบรรยากาศร่มรื่น เหมาะสำหรับผู้ที่ต้องการพักผ่อนในอำเภอเมืองนราธิวาส",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ", "อาหารเช้า"],
    highlights: ["บรรยากาศสวนสีเขียว", "เหมาะสำหรับการพักผ่อน", "เดินทางในตัวเมืองได้สะดวก"],
  },
  "stay-02": {
    introduction: "ที่พักตัวอย่างสไตล์เรียบง่ายในอำเภอตากใบ เหมาะสำหรับนักเดินทางที่ชอบบรรยากาศชายฝั่ง",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ"],
    highlights: ["บรรยากาศชายฝั่ง", "เหมาะสำหรับทริปพักผ่อน", "ห้องพักหลายประเภท"],
  },
  "stay-03": {
    introduction: "ที่พักตัวอย่างในอำเภอสุไหงโก-ลก เหมาะสำหรับครอบครัวและผู้เดินทางเป็นกลุ่ม",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ", "อาหารเช้า"],
    highlights: ["ห้องพักสำหรับครอบครัว", "พื้นที่พักผ่อน", "มีห้องพักหลายระดับ"],
  },
  "stay-04": {
    introduction: "ที่พักตัวอย่างโทนอบอุ่นในอำเภอเมืองนราธิวาส เหมาะสำหรับผู้ที่ต้องการความสะดวกในการเดินทาง",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ"],
    highlights: ["บรรยากาศอบอุ่น", "เดินทางสะดวก", "เหมาะสำหรับการพักระยะสั้น"],
  },
  "stay-05": {
    introduction: "ที่พักตัวอย่างท่ามกลางบรรยากาศสวนสีเขียวในอำเภอระแงะ",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ", "พื้นที่สวน"],
    highlights: ["บรรยากาศธรรมชาติ", "พื้นที่สีเขียว", "เหมาะสำหรับการพักผ่อน"],
  },
  "stay-06": {
    introduction: "ที่พักตัวอย่างในอำเภอสุไหงปาดี เหมาะสำหรับนักเดินทางที่ต้องการห้องพักเรียบง่าย",
    facilities: ["Wi-Fi", "เครื่องปรับอากาศ", "ที่จอดรถ"],
    highlights: ["ห้องพักเรียบง่าย", "เหมาะสำหรับนักเดินทาง", "มีห้องพักหลายประเภท"],
  },
};

export default function StayDetail({ stay, onBack, onBook }: Props) {
  const detail = sampleDetails[stay.id];

  const roomTypes = [
    { name: "Standard", description: "ห้องพักมาตรฐาน", price: stay.prices.Standard },
    { name: "Deluxe", description: "ห้องพักแบบดีลักซ์", price: stay.prices.Deluxe },
    { name: "Suite", description: "ห้องพักแบบสวีท", price: stay.prices.Suite },
  ];

  return (
    <main className="stay-detail-page">
      <div className="stay-detail-container">
        <button className="detail-back-button" onClick={onBack}>
          ← กลับไปหน้ารายการที่พัก
        </button>

        <div className="detail-hero">
          <img src={stay.image} alt={stay.name} />
          <div className="detail-hero-overlay">
            <span className="detail-location">{stay.area}</span>
            <h1>{stay.name}</h1>
            <p>★ {stay.rating} · Narathiwat Stay</p>
          </div>
        </div>

        <section className="detail-section">
          <p className="eyebrow">ABOUT THIS STAY</p>
          <h2>เกี่ยวกับที่พัก</h2>
          <p>{detail?.introduction ?? stay.description}</p>
          <p>{stay.description}</p>
        </section>

        <section className="detail-section">
          <p className="eyebrow">FACILITIES</p>
          <h2>สิ่งอำนวยความสะดวก</h2>
          <div className="facility-list">
            {detail?.facilities.map((item) => (
              <span className="facility-item" key={item}>✓ {item}</span>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <p className="eyebrow">HIGHLIGHTS</p>
          <h2>จุดเด่นของที่พัก</h2>
          <ul className="highlight-list">
            {detail?.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <p className="eyebrow">ROOM TYPES</p>
          <h2>ประเภทห้องพักและราคา</h2>

          <div className="detail-room-grid">
            {roomTypes.map((room) => (
              <article className="detail-room-card" key={room.name}>
                <div className="detail-room-icon">▣</div>
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <strong>
                  {room.price.toLocaleString("th-TH")} บาท
                  <small> / คืน</small>
                </strong>
                <button onClick={onBook}>เลือกห้องพักนี้</button>
              </article>
            ))}
          </div>
        </section>

        <div className="detail-booking-footer">
          <div>
            <small>ราคาเริ่มต้น</small>
            <strong>
              {Math.min(...Object.values(stay.prices)).toLocaleString("th-TH")} บาท / คืน
            </strong>
          </div>
          <button onClick={onBook}>จองที่พักนี้ →</button>
        </div>

        <p className="demo-note">
          หมายเหตุ: รายละเอียดสิ่งอำนวยความสะดวกและจุดเด่นเป็นข้อมูลตัวอย่างสำหรับทดลองระบบ
          ไม่ใช่ข้อมูลยืนยันจากโรงแรมจริง
        </p>
      </div>
    </main>
  );
}

