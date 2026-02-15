export class Vehicle {
  private vehicleId: string;

  constructor(vehicleId: string) {
    if (!vehicleId) {
      throw new Error("Vehicle ID cannot be empty");
    }
    this.vehicleId = vehicleId;
  }

  public getVehicleId(): string {
    return this.vehicleId;
  }
}
