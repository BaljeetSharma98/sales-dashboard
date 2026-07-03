import Papa from "papaparse";
import fs from "fs";
import path from "path";

export async function loadSales() {
  const filePath = path.join(
    process.cwd(),
    "public/data/superstore.csv"
  );

  const csv = fs.readFileSync(filePath, "utf8");

  const parsed = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
  });

  const yearlySales: Record<number, number> = {};

  parsed.data.forEach((row: any) => {
    const year = Number(row.year);
    const revenue = Number(row.revenue_usd);

    if (!year || isNaN(revenue)) return;

    yearlySales[year] =
      (yearlySales[year] || 0) + revenue;
  });

  return Object.entries(yearlySales).map(
    ([year, sales]) => ({
      year: Number(year),
      sales: Number(sales.toFixed(2)),
    })
  );
}