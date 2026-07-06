import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import { getAnalytics } from "../../services/dashboard";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#9333ea",
  "#0891b2",
  "#ea580c",
];

export default function DashboardCharts() {

  const [statusData, setStatusData] = useState<any[]>([]);

  const [departmentData, setDepartmentData] = useState<any[]>([]);

  const [priorityData, setPriorityData] = useState<any[]>([]);

  useEffect(() => {

    loadCharts();

  }, []);

  async function loadCharts() {

    try {

      const analytics = await getAnalytics();

      // Status Chart
      const status = Object.entries(
        analytics.status
      ).map(([name, value]) => ({
        name,
        value: Number(value),
      }));

      // Department Chart
      const department = Object.entries(
        analytics.department
      ).map(([department, complaints]) => ({
        department,
        complaints: Number(complaints),
      }));

      // Priority Chart
      const priority = Object.entries(
        analytics.priority
      ).map(([priority, complaints]) => ({
        priority,
        complaints: Number(complaints),
      }));

      setStatusData(status);

      setDepartmentData(department);

      setPriorityData(priority);

    } catch (error) {

      console.error(error);

    }

  }

  return (

    <div className="mt-8 grid gap-6 xl:grid-cols-2">

      {/* Status Pie */}

      <div className="rounded-2xl bg-white p-6 shadow">

        <h2 className="mb-5 text-2xl font-bold">

          Complaint Status

        </h2>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <PieChart>

            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >

              {statusData.map((_, index) => (

                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index % COLORS.length
                    ]
                  }
                />

              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

      {/* Department Bar */}

      <div className="rounded-2xl bg-white p-6 shadow">

        <h2 className="mb-5 text-2xl font-bold">

          Department Wise Complaints

        </h2>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart
            data={departmentData}
          >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="department"
            />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="complaints"
              fill="#2563eb"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Priority Chart */}

      <div className="rounded-2xl bg-white p-6 shadow xl:col-span-2">

        <h2 className="mb-5 text-2xl font-bold">

          Priority Distribution

        </h2>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart
            data={priorityData}
          >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="priority"
            />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="complaints"
              fill="#16a34a"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}