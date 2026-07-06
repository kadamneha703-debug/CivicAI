import {
  TrendingUp,
} from "lucide-react";

type Props = {
  title: string;
  value: number;
};

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-center justify-between">

        <p className="font-medium text-gray-500">

          {title}

        </p>

        <TrendingUp className="text-blue-600" />

      </div>

      <h2 className="mt-5 text-5xl font-bold text-blue-700">

        {value}

      </h2>

    </div>
  );
}