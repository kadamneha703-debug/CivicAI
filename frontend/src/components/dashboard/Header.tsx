import {
  Bell,
  Search,
} from "lucide-react";

export default function Header() {
  return (
    <header className="rounded-2xl bg-white p-6 shadow-sm">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            Government Dashboard

          </h1>

          <p className="mt-2 text-gray-500">

            AI Powered Complaint Monitoring System

          </p>

        </div>

        <div className="flex items-center gap-4">

          <div className="relative">

            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              placeholder="Search..."
              className="rounded-xl border py-2 pl-10 pr-4"
            />

          </div>

          <button className="rounded-xl bg-slate-100 p-3">

            <Bell />

          </button>

          <div className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">

            Officer

          </div>

        </div>

      </div>

    </header>
  );
}