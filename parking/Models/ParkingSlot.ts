import { SlotType } from "./Slottype";
import { Vehicle } from "./Vehicle";

export class ParkingSlot {
  private slotId: string;
  private floorNumber: number;
  private slotType: SlotType;
  private isAvailable: boolean;
  private allocatedVehicle: Vehicle | null;

  constructor(slotId: string, slotType: SlotType, floorNumber: number) {
    this.slotId = slotId;
    this.slotType = slotType;
    this.floorNumber = floorNumber;
    this.isAvailable = true;
    this.allocatedVehicle = null;
  }

  public getSlotId(): string {
    return this.slotId;
  }

  public getSlotType(): SlotType {
    return this.slotType;
  }

  public getFloorNumber(): number {
    return this.floorNumber;
  }

  public isSlotAvailable(): boolean {
    return this.isAvailable;
  }

  public getAllocatedVehicle(): Vehicle | null {
    return this.allocatedVehicle;
  }

  public allocateVehicle(vehicle: Vehicle): void {
    if (!this.isAvailable) {
      throw new Error("Slot already occupied");
    }

    this.allocatedVehicle = vehicle;
    this.isAvailable = false;
  }

  public deallocateVehicle(): Vehicle {
    if (!this.allocatedVehicle) {
      throw new Error("No vehicle allocated");
    }

    const vehicle = this.allocatedVehicle;
    this.allocatedVehicle = null;
    this.isAvailable = true;

    return vehicle;
  }
}
