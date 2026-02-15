# Parking Lot (TypeScript)

Simple parking lot system with:
- Multiple floors
- Slot types (`TWO_WHEELER`, `FOUR_WHEELER`)
- Centralized slot allocation based on availability
- Park and unpark with token tracking

## Project Structure

- `parking/Models/Floor.ts` - floor model and floor-level slot availability
- `parking/Models/ParkingLot.ts` - core business logic (add floors, add slots, park, unpark)
- `parking/Models/ParkingSlot.ts` - slot model
- `parking/Models/ParkingToken.ts` - token model
- `parking/Models/Vehicle.ts` - vehicle model
- `parking/Models/Slottype.ts` - slot type enum
- `parking/Services/ParkingService.ts` - service layer (park/unpark + pricing)
- `parking/Controllers/ParkingController.ts` - controller layer
- `parking/Console/index.ts` - runnable console entry

## Prerequisites

- Node.js
- npm

## Install Dependencies

```bash
npm install
```

## Run the Parking Demo

From project root:

```bash
npx tsc parking/Models/*.ts parking/Services/*.ts parking/Controllers/*.ts parking/Console/index.ts --outDir parking/dist
node parking/dist/index.js
```

## Expected Output

You will see:
- parked vehicles with floor and slot
- unparked vehicle output

## Notes

- `.gitignore` is already configured for `node_modules`, `parking/dist`, logs, and env files.
