"use client";

import { useState } from "react";

import Button from "../atoms/Button";
import Input from "../atoms/Input";

interface FilterProps {
  onFilter: (value: number) => void;
  onReset: () => void;
}

export default function Filter({
  onFilter,
  onReset,
}: FilterProps) {
  const [threshold, setThreshold] = useState("");

  const handleApply = () => {
    onFilter(Number(threshold));
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <Input
        type="number"
        placeholder="Minimum Sales"
        value={threshold}
        onChange={(e) => setThreshold(e.target.value)}
      />

      <Button onClick={handleApply}>
        Apply Filter
      </Button>

      <Button
        onClick={onReset}
        className="bg-gray-600 hover:bg-gray-700"
      >
        Reset
      </Button>
    </div>
  );
}