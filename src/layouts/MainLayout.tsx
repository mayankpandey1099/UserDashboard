import { Outlet, useNavigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

export default function MainLayout() {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.profile.user);

  const initials =
    user?.name
      ?.split(" ")
      .map((n: string) => n[0])
      .join("")
      .slice(0, 2) || "U";

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* HEADER */}
      <header className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
        {/* Company Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded flex items-center justify-center font-bold">
            S
          </div>
          <span className="text-lg font-semibold tracking-wide">
            Swift Corp
          </span>
        </div>

        {/* User Profile */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/profile")}
        >
          <div className="w-9 h-9 rounded-full bg-slate-600 flex items-center justify-center font-semibold">
            {initials}
          </div>
          <span className="text-sm">{user?.name || "Loading..."}</span>
        </div>
      </header>

      {/* CONTENT */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-800 text-white text-sm px-6 py-3 text-center">
        © 2026 Swift Corp. All rights reserved.
      </footer>
    </div>
  );
}
