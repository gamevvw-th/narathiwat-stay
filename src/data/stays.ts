export interface Stay {
  id: string;
  name: string;
  area: string;
  description: string;
  image: string;
  rating: string;
  prices: { Standard: number; Deluxe: number; Suite: number };
}

export const stays: Stay[] = [
  {
    id: "stay-01", name: "The Green Garden (ตัวอย่าง)", area: "อำเภอเมืองนราธิวาส",
    description: "ที่พักบรรยากาศร่มรื่น เหมาะสำหรับการพักผ่อน",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
    rating: "4.8", prices: { Standard: 750, Deluxe: 1200, Suite: 2200 }
  },
  {
    id: "stay-02", name: "Coastal Comfort (ตัวอย่าง)", area: "อำเภอตากใบ",
    description: "ที่พักสไตล์เรียบง่าย ใกล้บรรยากาศชายฝั่ง",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    rating: "4.7", prices: { Standard: 680, Deluxe: 1050, Suite: 1950 }
  },
  {
    id: "stay-03", name: "River View Residence (ตัวอย่าง)", area: "อำเภอสุไหงโก-ลก",
    description: "ห้องพักสะดวกสบายสำหรับทริปครอบครัว",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
    rating: "4.6", prices: { Standard: 800, Deluxe: 1300, Suite: 2400 }
  },
  {
    id: "stay-04", name: "City Nest Hotel (ตัวอย่าง)", area: "อำเภอเมืองนราธิวาส",
    description: "ที่พักโทนอบอุ่น เดินทางสะดวก",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900",
    rating: "4.5", prices: { Standard: 700, Deluxe: 1100, Suite: 2000 }
  },
  {
    id: "stay-05", name: "Palm Garden Stay (ตัวอย่าง)", area: "อำเภอระแงะ",
    description: "พักผ่อนในบรรยากาศสวนสีเขียว",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900",
    rating: "4.6", prices: { Standard: 650, Deluxe: 1000, Suite: 1850 }
  },
  {
    id: "stay-06", name: "Southern Breeze Inn (ตัวอย่าง)", area: "อำเภอสุไหงปาดี",
    description: "ห้องพักเรียบง่ายสำหรับนักเดินทาง",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    rating: "4.4", prices: { Standard: 600, Deluxe: 950, Suite: 1750 }
  }
];
