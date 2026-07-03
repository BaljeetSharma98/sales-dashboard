import { NextResponse } from "next/server";
import { loadSales } from "@/lib/loadSales";

export async function GET() {
  try {
    const sales = await loadSales();

    return NextResponse.json(sales);
  } catch (error) {
    console.error("Sales API Error:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}