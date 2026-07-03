import { Sales } from "@/types/sales";

export function getTotalSales(data: Sales[]) {
  return data.reduce((sum, item) => sum + item.sales, 0);
}

export function getAverageSales(data: Sales[]) {
  if (data.length === 0) return "0";

  return (getTotalSales(data) / data.length).toFixed(0);
}

export function getHighestSales(data: Sales[]) {
  if (data.length === 0) return null;

  return data.reduce((a, b) =>
    a.sales > b.sales ? a : b
  );
}

export function getLowestSales(data: Sales[]) {
  if (data.length === 0) return null;

  return data.reduce((a, b) =>
    a.sales < b.sales ? a : b
  );
}