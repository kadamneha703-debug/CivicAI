import type { ComplaintData } from "../../pages/Citizen/ReportIssue";

type Props = {
  description: string;
  setComplaint: React.Dispatch<
    React.SetStateAction<ComplaintData>
  >;
};

export default function ComplaintForm({
  description,
  setComplaint,
}: Props) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow">

      <h2 className="mb-5 text-2xl font-bold">
        📝 Complaint Description
      </h2>

      <textarea
        rows={5}
        value={description}
        onChange={(e) =>
          setComplaint((prev) => ({
            ...prev,
            description: e.target.value,
          }))
        }
        className="w-full rounded-xl border p-4"
        placeholder="Describe the issue..."
      />

    </div>
  );
}