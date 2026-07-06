const steps = [
  "SUBMITTED",
  "AI_PROCESSING",
  "DEPARTMENT_ASSIGNED",
  "WORK_STARTED",
  "RESOLVED",
];

type Props = {
  currentStatus: string;
};

export default function StatusTimeline({
  currentStatus,
}: Props) {

  const currentIndex =
    steps.indexOf(currentStatus);

  return (

    <div className="mt-8 rounded-2xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Progress Timeline
      </h2>

      {steps.map((step, index) => (

        <div
          key={step}
          className="mb-4 flex items-center gap-3"
        >

          <div
            className={`h-4 w-4 rounded-full ${
              index <= currentIndex
                ? "bg-green-500"
                : "bg-gray-300"
            }`}
          />

          <span>{step}</span>

        </div>

      ))}

    </div>

  );

}