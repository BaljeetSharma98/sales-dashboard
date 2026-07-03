"use client";

import { useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import Card from "../atoms/Card";
import ChartSwitcher from "../molecules/ChartSwitcher";

import { Sales } from "@/types/sales";
import { ChartType } from "@/types/chart";

interface Props {
  data: Sales[];
}

const COLORS = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
];

export default function SalesChart({
  data,
}: Props) {
  const [chartType, setChartType] =
    useState<ChartType>("bar");

  return (
    <Card>
      <ChartSwitcher
        chartType={chartType}
        onChange={setChartType}
      />

      <div className="h-96">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          {chartType === "bar" ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="year" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="sales"
                fill="#2563EB"
              />
            </BarChart>
          ) : chartType === "line" ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="year" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#2563EB"
                strokeWidth={3}
              />
            </LineChart>
          ) : (
            <PieChart>
              <Pie
                data={data}
                dataKey="sales"
                nameKey="year"
                outerRadius={120}
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index % COLORS.length
                      ]
                    }
                  />
                ))}
              </Pie>

              <Tooltip />

              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}