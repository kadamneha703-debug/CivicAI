import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Complaints",
    icon: FileText,
    path: "/dashboard",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    path: "/dashboard",
  },
  {
    name: "Officers",
    icon: Users,
    path: "/dashboard",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/dashboard",
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 bg-slate-900 text-white lg:flex lg:flex-col">

      <div className="border-b border-slate-700 p-6">

        <h2 className="text-2xl font-bold">

          CivicAI

        </h2>

        <p className="text-sm text-slate-400">

          Government Dashboard

        </p>

      </div>

      <nav className="flex-1 p-5">

        {menus.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `mb-3 flex items-center gap-4 rounded-xl p-4 transition ${
                  isActive
                    ? "bg-blue-700"
                    : "hover:bg-slate-800"
                }`
              }
            >

              <Icon size={22} />

              {item.name}

            </NavLink>

          );

        })}

      </nav>

      <div className="border-t border-slate-700 p-5">

        <button
  onClick={() => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  }}
  className="flex w-full items-center gap-4 rounded-xl p-4 hover:bg-slate-800"
>

  <LogOut size={20} />

  Logout

</button>

      </div>

    </aside>
  );
}