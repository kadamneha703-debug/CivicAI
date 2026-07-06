type Props = {
  complaint: any;
};

export default function ComplaintInfo({
  complaint,
}: Props) {

  return (

    <div className="mt-8 rounded-2xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Complaint Details
      </h2>

      <p><strong>ID:</strong> {complaint.complaintId}</p>

      <p><strong>Status:</strong> {complaint.status}</p>

      <p><strong>Issue:</strong> {complaint.issue}</p>

      <p><strong>Department:</strong> {complaint.department}</p>

      <p><strong>Engineer:</strong> {complaint.assignedEngineer ?? "-"}</p>

      <p><strong>Estimated Time:</strong> {complaint.estimatedTime ?? "-"}</p>

    </div>

  );

}