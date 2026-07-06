import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

import { getCritical } from "../../services/dashboard";

export default function CriticalPanel() {

  const [complaints, setComplaints] =
    useState<any[]>([]);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const data = await getCritical();

    setComplaints(data);

  }

  return (

    <div className="rounded-2xl bg-white p-6 shadow">

      <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">

        <Flame className="text-red-600" />

        High Priority Complaints

      </h2>

      <div className="space-y-4">

        {complaints.map((item) => (

          <div
            key={item.complaintId}
            className="rounded-xl border-l-4 border-red-600 bg-red-50 p-4"
          >

            <h3 className="font-bold">

              #{item.complaintId}

            </h3>

            <p>{item.issue}</p>

            <p className="text-sm text-gray-500">

              {item.department}

            </p>

          </div>

        ))}

      </div>

    </div>

  );

}