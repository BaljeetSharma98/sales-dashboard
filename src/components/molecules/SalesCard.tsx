import Card from "../atoms/Card";
import { IconType } from "react-icons";

interface Props {
  title: string;
  value: string;
  icon: IconType;
}

export default function SalesCard({
  title,
  value,
  icon: Icon,
}: Props) {
  return (
    <Card>
  <h2 className="mb-6 text-2xl font-semibold">
    Sales Chart
  </h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <Icon
          size={38}
          className="text-blue-600"
        />
      </div>
    </Card>
  );
}