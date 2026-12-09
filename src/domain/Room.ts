export type RoomType = "Standard" | "Deluxe" | "Suite";

export class RoomUnavailableError extends Error {
  constructor(message = "ห้องพักนี้ไม่พร้อมให้จอง") {
    super(message);
    this.name = "RoomUnavailableError";
  }
}

export abstract class Room {
  private isOccupied = false;

  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly capacity: number,
    protected readonly weekdayRate: number,
    protected readonly weekendRate: number
  ) {}

  abstract calculateNightlyRate(isWeekend: boolean): number;

  get occupied(): boolean {
    return this.isOccupied;
  }

  checkIn(): void {
    if (this.isOccupied) throw new RoomUnavailableError("ห้องนี้มีผู้เข้าพักอยู่แล้ว");
    this.isOccupied = true;
  }

  checkOut(): void {
    this.isOccupied = false;
  }
}

export class StandardRoom extends Room {
  calculateNightlyRate(isWeekend: boolean): number {
    return isWeekend ? this.weekendRate : this.weekdayRate;
  }
}

export class DeluxeRoom extends Room {
  calculateNightlyRate(isWeekend: boolean): number {
    return isWeekend ? this.weekendRate : this.weekdayRate;
  }
}

export class SuiteRoom extends Room {
  calculateNightlyRate(isWeekend: boolean): number {
    return isWeekend ? this.weekendRate : this.weekdayRate;
  }
}
