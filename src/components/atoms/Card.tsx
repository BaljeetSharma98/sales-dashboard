import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({
  children,
}: CardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md transition hover:shadow-lg">
      {children}
    </div>
  );
}