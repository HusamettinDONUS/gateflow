import { describe, it, expect } from "vitest";
import { calculateTicketsTotal } from "./tickets-total";

describe("calculateTicketsTotal", () => {
  it("calculates the total for two tickets", () => {
    const total = calculateTicketsTotal([
      { unitPriceMinor: 1500, quantity: 2 },
    ]);

    expect(total).toBe(3000);
  });

  it("sums multiple ticket lines with thier quantities", () => {
    const total = calculateTicketsTotal([
      {
        unitPriceMinor: 1500,
        quantity: 2,
      },
      {
        unitPriceMinor: 2500,
        quantity: 3,
      },
    ]);

    expect(total).toBe(10500);
  });
});
