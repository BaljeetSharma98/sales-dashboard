import DashboardTemplate from "@/components/templates/DashboardTemplate";
import DashboardContent from "@/components/templates/DashboardContent";

import { Sales } from "@/types/sales";

async function getSales(): Promise<Sales[]> {
  const res = await fetch(
    "http://localhost:3000/api/sales",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function DashboardPage() {
  const sales = await getSales();

  return (
    <DashboardTemplate>
      <DashboardContent sales={sales} />
    </DashboardTemplate>
  );
}