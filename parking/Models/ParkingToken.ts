export class ParkingToken {
  private tokenId: string;
  private floorNumber: number;
  private slotId: string;
  private vehicleId: string;
  private entryTime: Date;
  private exitTime: Date | null;

  constructor(
    tokenId: string,
    floorNumber: number,
    slotId: string,
    vehicleId: string
  ) {
    this.tokenId = tokenId;
    this.floorNumber = floorNumber;
    this.slotId = slotId;
    this.vehicleId = vehicleId;
    this.entryTime = new Date();
    this.exitTime = null;
  }

  public getTokenId(): string {
    return this.tokenId;
  }

  public getFloorNumber(): number {
    return this.floorNumber;
  }

  public getSlotId(): string {
    return this.slotId;
  }

  public getVehicleId(): string {
    return this.vehicleId;
  }

  public getEntryTime(): Date {
    return this.entryTime;
  }

  public getExitTime(): Date | null {
    return this.exitTime;
  }

  public closeToken(): void {
    if (this.exitTime) {
      throw new Error("Token already closed");
    }
    this.exitTime = new Date();
  }
}
