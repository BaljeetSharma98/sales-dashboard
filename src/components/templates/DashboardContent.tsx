"use client";

import { useMemo, useState } from "react";
import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaDollarSign,
} from "react-icons/fa";

import Heading from "@/components/atoms/Heading";
import SalesCard from "@/components/molecules/SalesCard";
import Filter from "@/components/molecules/Filter";
import SalesChart from "@/components/organisms/SalesChart";


import { Sales } from "@/types/sales";

import {
  getAverageSales,
  getHighestSales,
  getLowestSales,
  getTotalSales,
} from "@/utils/sales";

interface Props {
  sales: Sales[];
}

export default function DashboardContent({
  sales,
}: Props) {
  const [filteredSales, setFilteredSales] =
    useState<Sales[]>(sales);

  const total = useMemo(
    () => getTotalSales(filteredSales),
    [filteredSales]
  );

  const average = useMemo(
    () => getAverageSales(filteredSales),
    [filteredSales]
  );

  const highest = useMemo(
    () => getHighestSales(filteredSales),
    [filteredSales]
  );

  const lowest = useMemo(
    () => getLowestSales(filteredSales),
    [filteredSales]
  );

  const handleFilter = (value: number) => {
    setFilteredSales(
      sales.filter((item) => item.sales >= value)
    );
  };

  const handleReset = () => {
    setFilteredSales(sales);
  };

  return (
    <>
      <Heading
        title="Dashboard Overview"
        subtitle="Sales Performance (2022–2024)"
      />

      {filteredSales.length === 0 ? (
        <>
          <div className="mt-8 rounded-lg bg-white p-12 text-center shadow">
            <h2 className="text-2xl font-semibold">
              No sales found
            </h2>

            <p className="mt-3 text-gray-500">
              Try lowering the sales threshold.
            </p>
          </div>

          <div className="mt-8">
            <Filter
              onFilter={handleFilter}
              onReset={handleReset}
            />
          </div>
        </>
      ) : (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <SalesCard
  title="Total Sales"
  value={`$${total.toLocaleString()}`}
  icon={FaDollarSign}
/>

<SalesCard
  title="Highest Year"
  value={highest?.year?.toString() ?? "N/A"}
  icon={FaArrowUp}
/>

<SalesCard
  title="Lowest Year"
  value={lowest?.year?.toString() ?? "N/A"}
  icon={FaArrowDown}
/>

<SalesCard
  title="Average Sales"
  value={`$${Number(average).toLocaleString()}`}
  icon={FaChartLine}
/>
          </div>

          <div className="mt-8">
            <SalesChart data={filteredSales} />
          </div>

          <div className="mt-8">
            <Filter
              onFilter={handleFilter}
              onReset={handleReset}
            />
          </div>
        </>
      )}
    </>
  );
}