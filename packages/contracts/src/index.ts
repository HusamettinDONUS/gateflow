import { z } from "zod";

export const ticketLineSchema = z.object({
  unitPriceMinor: z.number().int().nonnegative(),
  quantity: z.number().int().nonnegative(),
});

export type TicketLine = z.infer<typeof ticketLineSchema>;
