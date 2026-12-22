import { ticketLineSchema } from "@gateflow/contracts";
import { calculateTicketsTotal } from "@gateflow/domain";
import { env } from "@/lib/env";

export default function HomePage() {
  const sampleLine = ticketLineSchema.parse({
    unitPriceMinor: 1500,
    quantity: 2,
  });
  const totalMinor = calculateTicketsTotal([sampleLine]);

  return (
    <main>
      <h1>GateFlow</h1>
      <p>Environment: {env.NODE_ENV}</p>
      <p>App URL: {env.NEXT_PUBLIC_APP_URL}</p>
      <p>Sample total (minor units): {totalMinor}</p>
    </main>
  );
}
