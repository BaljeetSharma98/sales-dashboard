import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input(props: InputProps) {
  return (
    <input
      {...props}
      style={{
        color: "#000000",
        backgroundColor: "#ffffff",
      }}
      className="w-full rounded-lg border-2 border-gray-400 p-3 font-semibold"
    />
  );
}