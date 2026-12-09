import type { Stay } from "../data/stays";

interface Props {
  stay: Stay;
  onBook: (stay: Stay) => void;
}
export default function StayCard({ stay, onBook }: Props) {
  return (
    <article className="stay-card">
      <div className="stay-image-wrap"><img src={stay.image} alt={stay.name} /><span className="rating">★ {stay.rating}</span></div>
      <div className="stay-content">
        <p className="eyebrow">{stay.area}</p>
        <h3>{stay.name}</h3>
        <p className="muted">{stay.description}</p>
        <div className="stay-bottom"><div><small>เริ่มต้น</small><strong>{Math.min(...Object.values(stay.prices)).toLocaleString("th-TH")} ฿ <small>/ คืน</small></strong></div><button onClick={() => onBook(stay)}>ดูห้องพัก <span>→</span></button></div>
      </div>
    </article>
  );
}
