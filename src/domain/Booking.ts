import type { RoomType } from "./Room";

export type BookingStatus = "จองแล้ว" | "ชำระเงินแล้ว" | "เช็คอินแล้ว" | "ยกเลิก";

export interface ICancellable {
  cancellationFee(now: Date): number;
  cancel(now: Date): void;
}

export interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  stayId: string;
  stayName: string;
  roomType: RoomType;
  checkIn: string;
  checkOut: string;
  nights: number;
  extraBed: boolean;
  breakfast: boolean;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}
