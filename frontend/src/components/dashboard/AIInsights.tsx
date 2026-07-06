type Analytics = {
  total: number;
  status: Record<string, number>;
  department: Record<string, number>;
  priority: Record<string, number>;
  averageConfidence: number;
};

type Props = {
  analytics?: Analytics | null;
};

export default function AIInsights({
  analytics,
}: Props) {

  if (!analytics) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow">
        <h2 className="text-2xl font-bold">
          🤖 AI Insights
        </h2>

        <p className="mt-4 text-gray-500">
          Loading AI insights...
        </p>
      </div>
    );
  }

  const topDepartment =
    Object.entries(analytics.department ?? {})
      .sort((a, b) => b[1] - a[1])[0];

  const topPriority =
    Object.entries(analytics.priority ?? {})
      .sort((a, b) => b[1] - a[1])[0];

  const topStatus =
    Object.entries(analytics.status ?? {})
      .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 p-8 text-white shadow-xl">

      <h2 className="mb-6 text-3xl font-bold">
        🤖 AI Insights
      </h2>

      <div className="space-y-5 text-lg">

        <Insight
          text={`Highest workload is in ${topDepartment?.[0] ?? "-"}.`}
        />

        <Insight
          text={`${topPriority?.[1] ?? 0} complaints are ${topPriority?.[0] ?? "-"} priority.`}
        />

        <Insight
          text={`Most complaints are currently ${topStatus?.[0] ?? "-"}.`}
        />

        <Insight
          text={`Average AI confidence is ${
  (analytics.averageConfidence ?? 0).toFixed(1)
}%.`}
        />

        <Insight
          text={`Total complaints processed: ${analytics.total}.`}
        />

      </div>

    </div>
  );
}

function Insight({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="text-green-300">✔</span>
      <p>{text}</p>
    </div>
  );
}