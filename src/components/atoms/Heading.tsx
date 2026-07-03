interface HeadingProps {
  title: string;
  subtitle?: string;
}

export default function Heading({
  title,
  subtitle,
}: HeadingProps) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-1 text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}