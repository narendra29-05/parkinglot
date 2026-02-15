import { ParkingSlot } from "./ParkingSlot";
import { SlotType } from "./Slottype";

export class Floor {
  private floorNumber: number;
  private slots: ParkingSlot[];

  constructor(floorNumber: number) {
    if (floorNumber <= 0) {
      throw new Error("Invalid floor number");
    }

    this.floorNumber = floorNumber;
    this.slots = [];
  }

  public getFloorNumber(): number {
    return this.floorNumber;
  }

  public addSlot(slot: ParkingSlot): void {
    this.slots.push(slot);
  }

  public getAllSlots(): ParkingSlot[] {
    return this.slots;
  }

  public getAvailableSlots(type: SlotType): ParkingSlot[] {
    return this.slots.filter(
      slot =>
        slot.getSlotType() === type &&
        slot.isSlotAvailable()
    );
  }
}
