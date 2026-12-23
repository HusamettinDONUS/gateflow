export interface TicketLineInput {
  unitPriceMinor: number;
  quantity: number;
}

export function calculateTicketsTotal(
  lines: readonly TicketLineInput[],
): number {
  return lines.reduce(
    (sum, line) => sum + line.unitPriceMinor * line.quantity,
    0,
  );
}
