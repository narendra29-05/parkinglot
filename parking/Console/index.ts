import { ParkingLot } from "../Models/ParkingLot";
import { ParkingSlot } from "../Models/ParkingSlot";
import { SlotType } from "../Models/Slottype";
import { Vehicle } from "../Models/Vehicle";
import { Floor } from "../Models/Floor";
import { ParkingToken } from "../Models/ParkingToken";

function main(): void {
  const lot = new ParkingLot("LOT-1", "City Center Parking");

  const TOTAL_FLOORS = 3;
  const SLOTS_PER_FLOOR = 10;

  // ADD FLOORS
  for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
    lot.addFloor(new Floor(floor));
  }

  // ADD SLOTS
  for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
    for (let i = 1; i <= SLOTS_PER_FLOOR; i++) {

      const type =
        i <= 6
          ? SlotType.TWO_WHEELER
          : SlotType.FOUR_WHEELER;

      const slotId = `F${floor}-${i}`;

      lot.addSlotToFloor(
        new ParkingSlot(slotId, type, floor)
      );
    }
  }

  const vehicles: Vehicle[] = [];
  const tokens: ParkingToken[] = [];

  // CREATE VEHICLES
  for (let i = 1; i <= 10; i++) {
    vehicles.push(new Vehicle(`VEH-${1000 + i}`));
  }

  console.log("---- PARKING ----");

  for (const v of vehicles) {
    try {
      const token = lot.parkVehicle(v, SlotType.FOUR_WHEELER);
      tokens.push(token);

      console.log(
        `Parked ${v.getVehicleId()} → Floor ${token.getFloorNumber()} | Slot ${token.getSlotId()}`
      );
    } catch (error: any) {
      console.log(error.message);
    }
  }

  console.log("---- UNPARKING ----");

  for (const token of tokens) {
    try {
      const vehicle = lot.unparkVehicle(token.getTokenId());

      console.log(
        `Unparked ${vehicle.getVehicleId()} from Floor ${token.getFloorNumber()} | Slot ${token.getSlotId()}`
      );
    } catch (error: any) {
      console.log(error.message);
    }
  }
}

main();
