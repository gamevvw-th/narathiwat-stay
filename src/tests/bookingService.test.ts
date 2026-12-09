import { describe, expect, it, beforeEach } from "vitest";
import { calculatePrice, countNights, createBooking } from "../services/bookingService";

beforeEach(() => localStorage.clear());

describe("Narathiwat Stay booking calculations", () => {
  it("counts nights correctly", () => {
    expect(countNights("2026-12-07", "2026-12-09")).toBe(2);
  });

  it("calculates Suite price for two weekday nights", () => {
    const total = calculatePrice({
      stayId: "stay-01",
      roomType: "Suite",
      checkIn: "2026-12-07",
      checkOut: "2026-12-09",
      extraBed: false,
      breakfast: false
    });
    expect(total).toBe(4400);
  });

  it("adds weekend price premium", () => {
    const total = calculatePrice({
      stayId: "stay-01",
      roomType: "Suite",
      checkIn: "2026-12-12",
      checkOut: "2026-12-13",
      extraBed: false,
      breakfast: false
    });
    expect(total).toBe(2640);
  });

  it("prevents overlapping booking of the same room category at the same stay", () => {
    const bookingInput = {
      guestName: "Test Guest",
      guestEmail: "test@example.com",
      stayId: "stay-01",
      roomType: "Deluxe" as const,
      checkIn: "2026-12-07",
      checkOut: "2026-12-09",
      extraBed: false,
      breakfast: false
    };
    createBooking(bookingInput);
    expect(() => createBooking(bookingInput)).toThrow(/ถูกจอง/);
  });
});
