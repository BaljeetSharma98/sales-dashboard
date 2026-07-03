import DashboardTemplate from "@/components/templates/DashboardTemplate";
import DashboardContent from "@/components/templates/DashboardContent";

import { loadSales } from "@/lib/loadSales";

export default async function DashboardPage() {
  const sales = await loadSales();

  return (
    <DashboardTemplate>
      <DashboardContent sales={sales} />
    </DashboardTemplate>
  );
}