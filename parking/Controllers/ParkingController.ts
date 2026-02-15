import { ParkingService } from "../Services/ParkingService";
import { Vehicle } from "../Models/Vehicle";
import { SlotType } from "../Models/Slottype";

export class ParkingController {
  constructor(private parkingService: ParkingService) {}

  // 🚗 PARK VEHICLE
  public parkVehicle(
    vehicleId: string,
    slotType: SlotType
  ): void {
    try {
      const vehicle = new Vehicle(vehicleId);

      const token = this.parkingService.park(vehicle, slotType);

      console.log("✅ Vehicle Parked Successfully");
      console.log("Token ID:", token.getTokenId());
      console.log("Entry Time:", token.getEntryTime());
    } catch (error: any) {
      console.log("❌ Parking Failed:", error.message);
    }
  }

  // 🚙 UNPARK VEHICLE
  public unparkVehicle(tokenId: string): void {
    try {
      const amount = this.parkingService.unpark(tokenId);

      console.log("✅ Vehicle Unparked Successfully");
      console.log("Amount to Pay:", amount);
    } catch (error: any) {
      console.log("❌ Unparking Failed:", error.message);
    }
  }
}
