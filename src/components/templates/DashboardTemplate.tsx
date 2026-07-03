import { ReactNode } from "react";
import DashboardHeader from "../organisms/DashboardHeader";

interface DashboardTemplateProps {
  children: ReactNode;
}

export default function DashboardTemplate({
  children,
}: DashboardTemplateProps) {
  return (
    <div className="min-h-screen bg-slate-100">
      <DashboardHeader />

      <main className="mx-auto max-w-7xl p-8">
        {children}
      </main>

      <footer className="border-t bg-white py-6 text-center text-gray-500">
        Built with Next.js 15 • Tailwind CSS • Recharts
      </footer>
    </div>
  );
}