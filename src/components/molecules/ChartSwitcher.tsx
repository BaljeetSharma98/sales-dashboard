"use client";

import Button from "../atoms/Button";
import { ChartType } from "@/types/chart";

interface ChartSwitcherProps {
  chartType: ChartType;
  onChange: (type: ChartType) => void;
}

export default function ChartSwitcher({
  chartType,
  onChange,
}: ChartSwitcherProps) {
  return (
    <div className="mb-6 flex gap-4">
      <Button onClick={() => onChange("bar")}>
        Bar
      </Button>

      <Button onClick={() => onChange("line")}>
        Line
      </Button>

      <Button onClick={() => onChange("pie")}>
        Pie
      </Button>
    </div>
  );
}