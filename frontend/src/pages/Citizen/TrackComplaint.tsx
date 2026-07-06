import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TrackComplaint() {

  const navigate = useNavigate();

  const [complaintId, setComplaintId] = useState("");

  return (

    <section className="flex min-h-screen items-center justify-center bg-[#F5F7FA] p-6">

      <div className="w-full max-w-xl rounded-2xl bg-white p-10 shadow">

        <h1 className="mb-3 text-3xl font-bold text-blue-800">

          Track Complaint

        </h1>

        <p className="mb-8 text-gray-600">

          Enter your Complaint ID

        </p>

        <input

          type="text"

          placeholder="Complaint ID"

          value={complaintId}

          onChange={(e) => setComplaintId(e.target.value)}

          className="mb-6 w-full rounded-xl border p-4"

        />

        <button

          onClick={() => {

            if (!complaintId.trim()) {

              alert("Enter Complaint ID");

              return;

            }

            navigate(`/result/${complaintId}`);

          }}

          className="w-full rounded-xl bg-blue-700 py-4 font-semibold text-white"

        >

          Track Complaint

        </button>

      </div>

    </section>

  );

}