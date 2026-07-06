import { useEffect, useState } from "react";
import DashboardCharts from "../../components/dashboard/DashboardCharts";
import SearchFilter from "../../components/dashboard/SearchFilter";
import Sidebar from "../../components/dashboard/Sidebar";
import Header from "../../components/dashboard/Header";
import StatCard from "../../components/dashboard/StatCard";
import ComplaintTable from "../../components/dashboard/ComplaintTable";
import ActivityPanel from "../../components/dashboard/ActivityPanel";
import CriticalPanel from "../../components/dashboard/CriticalPanel";
import GovernmentHeader from "../../components/layout/GovernmentHeader";
import GovernmentNavbar from "../../components/layout/GovernmentNavbar";
import GovernmentFooter from "../../components/layout/GovernmentFooter";
import ComplaintMap from "../../components/dashboard/ComplaintMap";
import AIInsights from "../../components/dashboard/AIInsights";
import {
  getDashboardStats,
  getComplaints,
  getAnalytics,
  // getAnalytics, // Uncomment if you have this API
} from "../../services/dashboard";

interface DashboardStats {
  total: number;
  submitted: number;
  processing: number;
  resolved: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard(
    status = "",
    department = "",
    priority = ""
  ) {
    try {
      setLoading(true);

      const [statData, complaintData, analyticsData] =
  await Promise.all([
    getDashboardStats(),
    getComplaints(status, department, priority),
    getAnalytics(),
  ]);

setStats(statData);
setComplaints(complaintData);
setAnalytics(analyticsData);


      // Uncomment if you have analytics API
      // const analyticsData = await getAnalytics();
      // setAnalytics(analyticsData);

      // Temporary dummy data so AIInsights renders
      setAnalytics({
        totalComplaints: complaintData.length,
        resolved: statData.resolved,
        pending: statData.processing,
      });
    } catch (error) {
      console.error("Failed to load dashboard:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-lg font-semibold">Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <>
      <GovernmentHeader />
      <GovernmentNavbar />

      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />

        <main className="flex-1 p-8">
          <Header />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total" value={stats?.total ?? 0} />
            <StatCard title="Submitted" value={stats?.submitted ?? 0} />
            <StatCard title="Processing" value={stats?.processing ?? 0} />
            <StatCard title="Resolved" value={stats?.resolved ?? 0} />
          </div>

          <div className="mt-8">
            <DashboardCharts />
          </div>

          {/* AI Insights */}
          <div className="mt-10">
            {analytics && <AIInsights analytics={analytics} />}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <CriticalPanel />

            <ComplaintMap complaints={complaints} />

            <ActivityPanel />
          </div>

          <div className="mt-10">
            <SearchFilter onSearch={loadDashboard} />
            <ComplaintTable complaints={complaints} />
          </div>
        </main>
      </div>

      <GovernmentFooter />
    </>
  );
}