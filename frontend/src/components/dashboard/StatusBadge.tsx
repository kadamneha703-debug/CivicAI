type Props = {
  status: string;
};

export default function StatusBadge({
  status,
}: Props) {

  const color =
    status === "RESOLVED"
      ? "bg-green-500"
      : status === "AI_PROCESSING"
      ? "bg-yellow-500"
      : status === "WORK_STARTED"
      ? "bg-blue-500"
      : "bg-gray-500";

  return (
    <span
      className={`${color} rounded-full px-4 py-2 text-sm font-semibold text-white`}
    >
      {status}
    </span>
  );
}