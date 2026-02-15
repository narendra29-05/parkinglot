import { ParkingLot } from "../Models/ParkingLot";
import { Vehicle } from "../Models/Vehicle";
import { SlotType } from "../Models/Slottype";
import { ParkingToken } from "../Models/ParkingToken";

export class ParkingService {

  constructor(private parkingLot: ParkingLot) {}

  // 🚗 PARK VEHICLE
  public park(vehicle: Vehicle, slotType: SlotType): ParkingToken {
    return this.parkingLot.parkVehicle(vehicle, slotType);
  }

  // 🚙 UNPARK VEHICLE
  public unpark(tokenId: string): number {

    // 1️⃣ Get token first (BEFORE unpark)
    const token = this.parkingLot.getTokenById(tokenId);

    if (!token) {
      throw new Error("Invalid token");
    }

    // 2️⃣ Unpark vehicle (this will close token)
    this.parkingLot.unparkVehicle(tokenId);

    // 3️⃣ Calculate price
    return this.calculatePrice(token);
  }

  // 💰 PRICING LOGIC
  private calculatePrice(token: ParkingToken): number {

    const entry = token.getEntryTime();
    const exit = token.getExitTime();

    if (!exit) {
      throw new Error("Vehicle not exited yet");
    }

    const hours = Math.ceil(
      (exit.getTime() - entry.getTime()) / (1000 * 60 * 60)
    );

    const ratePerHour = 50;

    return hours * ratePerHour;
  }
}
