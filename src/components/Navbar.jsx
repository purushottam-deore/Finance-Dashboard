import { Search, Bell, User } from "lucide-react";
import DarkModeToggle from "./DarkMode";
import RoleSwitcher from "./RoleSwitcher";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-semibold">Finance Dashboard</h1>

      <div className="flex items-center gap-4">
        

        <RoleSwitcher />

        {/* darkmode */}
        <DarkModeToggle />
      </div>
    </div>
  );
}