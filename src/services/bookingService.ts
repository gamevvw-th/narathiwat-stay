import type { Booking, BookingStatus } from "../domain/Booking";
import type { RoomType } from "../domain/Room";
import { RoomUnavailableError } from "../domain/Room";
import { DataStore } from "../domain/DataStore";
import { stays } from "../data/stays";

const store = new DataStore<Booking>("narathiwat-stay-bookings");
const EXTRA_BED_PRICE = 300;
const BREAKFAST_PRICE_PER_PERSON_PER_NIGHT = 150;

export interface BookingInput {
  guestName: string;
  guestEmail: string;
  stayId: string;
  roomType: RoomType;
  checkIn: string;
  checkOut: string;
  extraBed: boolean;
  breakfast: boolean;
}

export function countNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

function isWeekend(date: Date): boolean {
  return date.getDay() === 0 || date.getDay() === 6;
}

export function calculatePrice(input: Pick<BookingInput, "stayId" | "roomType" | "checkIn" | "checkOut" | "extraBed" | "breakfast">): number {
  const stay = stays.find((item) => item.id === input.stayId);
  if (!stay) throw new Error("ไม่พบข้อมูลที่พัก");

  const nights = countNights(input.checkIn, input.checkOut);
  if (nights < 1) throw new Error("วันออกต้องอยู่หลังวันเข้าพัก");

  let roomTotal = 0;
  for (let i = 0; i < nights; i++) {
    const date = new Date(`${input.checkIn}T00:00:00`);
    date.setDate(date.getDate() + i);
    const base = stay.prices[input.roomType];
    roomTotal += isWeekend(date) ? Math.round(base * 1.2) : base;
  }

  const extras = (input.extraBed ? EXTRA_BED_PRICE * nights : 0)
    + (input.breakfast ? BREAKFAST_PRICE_PER_PERSON_PER_NIGHT * nights : 0);
  return roomTotal + extras;
}

export function createBooking(input: BookingInput): Booking {
  if (!input.guestName.trim()) throw new Error("กรุณากรอกชื่อผู้เข้าพัก");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.guestEmail)) throw new Error("รูปแบบอีเมลไม่ถูกต้อง");
  const nights = countNights(input.checkIn, input.checkOut);
  if (nights < 1) throw new Error("วันออกต้องอยู่หลังวันเข้าพัก");

  const existing = store.getAll();
  const conflict = existing.some((booking) =>
    booking.stayId === input.stayId &&
    booking.roomType === input.roomType &&
    booking.status !== "ยกเลิก" &&
    input.checkIn < booking.checkOut &&
    input.checkOut > booking.checkIn
  );
  if (conflict) throw new RoomUnavailableError("ห้องประเภทนี้ถูกจองในช่วงวันที่เลือกแล้ว กรุณาเลือกวันอื่น");

  const stay = stays.find((item) => item.id === input.stayId);
  if (!stay) throw new Error("ไม่พบข้อมูลที่พัก");

  const booking: Booking = {
    ...input,
    id: `NS-${Date.now().toString().slice(-8)}`,
    stayName: stay.name,
    nights,
    totalPrice: calculatePrice(input),
    status: "จองแล้ว",
    createdAt: new Date().toISOString()
  };
  store.add(booking);
  return booking;
}

export function getBookings(): Booking[] {
  return store.getAll();
}

export function updateBookingStatus(id: string, status: BookingStatus): void {
  store.update(id, { status });
}

export function cancelBooking(id: string): void {
  store.update(id, { status: "ยกเลิก" });
}
