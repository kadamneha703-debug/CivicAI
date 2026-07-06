import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Building2,
} from "lucide-react";

type Complaint = {
  complaintId: string;
  issue: string | null;
  department: string | null;
  priority: string | null;
  status: string;
};

type Props = {
  complaints: Complaint[];
};

function getPriorityColor(priority: string | null) {
  switch (priority?.toLowerCase()) {
    case "high":
      return "bg-red-100 text-red-700";

    case "medium":
      return "bg-yellow-100 text-yellow-700";

    case "low":
      return "bg-green-100 text-green-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "SUBMITTED":
      return "bg-blue-100 text-blue-700";

    case "PROCESSING":
      return "bg-yellow-100 text-yellow-700";

    case "DEPARTMENT_ASSIGNED":
      return "bg-purple-100 text-purple-700";

    case "RESOLVED":
      return "bg-green-100 text-green-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function ComplaintTable({
  complaints,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">

            Recent Complaints

          </h2>

          <p className="text-gray-500">

            Latest complaints submitted by citizens

          </p>

        </div>

        <span className="rounded-xl bg-blue-700 px-4 py-2 text-white">

          {complaints.length} Records

        </span>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead>

            <tr className="border-b bg-slate-50">

              <th className="p-4 text-left">

                ID

              </th>

              <th className="p-4 text-left">

                Issue

              </th>

              <th className="p-4 text-left">

                Department

              </th>

              <th className="p-4 text-left">

                Priority

              </th>

              <th className="p-4 text-left">

                Status

              </th>

            </tr>

          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr
                key={item.complaintId}
                className="border-b transition hover:bg-slate-50"
              >

                <td className="p-4">

                  <Link
                    to={`/dashboard/complaint/${item.complaintId}`}
                    className="font-semibold text-blue-700 hover:underline"
                  >

                    {item.complaintId}

                  </Link>

                </td>

                <td className="p-4">

                  <div className="flex items-center gap-2">

                    <AlertTriangle
                      size={18}
                      className="text-red-500"
                    />

                    {item.issue ?? "-"}

                  </div>

                </td>

                <td className="p-4">

                  <div className="flex items-center gap-2">

                    <Building2
                      size={18}
                      className="text-blue-700"
                    />

                    {item.department ?? "-"}

                  </div>

                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${getPriorityColor(
                      item.priority
                    )}`}
                  >

                    {item.priority ?? "-"}

                  </span>

                </td>

                <td className="p-4">

                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor(
                      item.status
                    )}`}
                  >

                    {item.status === "RESOLVED" ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Clock3 size={16} />
                    )}

                    {item.status.replaceAll("_", " ")}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}