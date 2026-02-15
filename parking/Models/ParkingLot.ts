import { Floor } from "./Floor";
import { ParkingSlot } from "./ParkingSlot";
import { ParkingToken } from "./ParkingToken";
import { SlotType } from "./Slottype";
import { Vehicle } from "./Vehicle";

export class ParkingLot {
  private parkingLotId: string;
  private name: string;
  private floors: Floor[];
  private tokens: ParkingToken[];
  private tokenCounter: number;

  constructor(id: string, name: string) {
    this.parkingLotId = id;
    this.name = name;
    this.floors = [];
    this.tokens = [];
    this.tokenCounter = 0;
  }

  private where<T>(items: T[], predicate: (item: T) => boolean): T[] {
    return items.filter(predicate);
  }

  public addFloor(floor: Floor): void {
    this.floors.push(floor);
  }

  
  public getTokenById(tokenId: string): ParkingToken | undefined {
    return this.where(this.tokens, t => t.getTokenId() === tokenId)[0];
  }


  public addSlotToFloor(slot: ParkingSlot): void {
    const floor = this.where(
      this.floors,
      f => f.getFloorNumber() === slot.getFloorNumber()
    )[0];

    if (!floor) {
      throw new Error("Floor not found");
    }

    floor.addSlot(slot);
  }

  public parkVehicle(vehicle: Vehicle, type: SlotType): ParkingToken {
    for (const floor of this.floors) {
      const availableSlots = floor.getAvailableSlots(type);

      if (availableSlots.length > 0) {
        const slot = availableSlots[0];
        slot.allocateVehicle(vehicle);

        const tokenId = `T-${Date.now()}-${++this.tokenCounter}`;

        const token = new ParkingToken(
          tokenId,
          slot.getFloorNumber(),
          slot.getSlotId(),
          vehicle.getVehicleId()
        );

        this.tokens.push(token);
        return token;
      }
    }

    throw new Error("No available slots");
  }

  public unparkVehicle(tokenId: string): Vehicle {
    const token = this.where(this.tokens, t => t.getTokenId() === tokenId)[0];

    if (!token) {
      throw new Error("Invalid token");
    }

    for (const floor of this.floors) {
      const slot = this.where(
        floor.getAllSlots(),
        s => s.getSlotId() === token.getSlotId()
      )[0];

      if (slot) {
        const vehicle = slot.deallocateVehicle();
        token.closeToken();
        return vehicle;
      }
    }

    throw new Error("Slot not found");
  }
}
