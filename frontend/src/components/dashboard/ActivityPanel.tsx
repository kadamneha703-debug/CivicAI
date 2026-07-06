import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock3,
} from "lucide-react";

import { getActivity } from "../../services/dashboard";

export default function ActivityPanel() {

  const [activities, setActivities] =
    useState<any[]>([]);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const data = await getActivity();

    setActivities(data);

  }

  return (

    <div className="rounded-2xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">

        Live Activity

      </h2>

      <div className="space-y-4">

        {activities.map((item) => (

          <div
            key={item.complaintId}
            className="flex items-center gap-4 rounded-xl border p-4"
          >

            {item.status === "RESOLVED" ? (

              <CheckCircle2 className="text-green-600" />

            ) : (

              <Clock3 className="text-blue-600" />

            )}

            <div>

              <h3 className="font-semibold">

                {item.issue}

              </h3>

              <p className="text-sm text-gray-500">

                #{item.complaintId}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}