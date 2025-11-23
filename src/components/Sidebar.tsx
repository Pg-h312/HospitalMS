import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  LayoutDashboard,
  Users,
  Stethoscope,
  UserCog,
  Package,
  ClipboardList,
  BedDouble,
  CreditCard,
  FlaskConical,
  CalendarClock,
  BookOpen,
} from "lucide-react";

type Menu = {
  title: string;
  base: string;
  icon: React.ReactNode;
  items: { label: string; to: string }[];
};

const MENUS: Menu[] = [
  {
    title: "Dashboard",
    base: "dashboard",
    icon: <LayoutDashboard className="w-4 h-7" />,
    items: [{ label: "Main Dashboard", to: "/dashboard" }],
  },
  {
    title: "Patient",
    base: "patient",
    icon: <Users className="w-4 h-4" />,
    items: [
      { label: "Registration", to: "/patient/registration" },
      { label: "Care", to: "/patient/care" },
    ],
  },
  {
    title: "Doctor",
    base: "doctor",
    icon: <Stethoscope className="w-4 h-4" />,
    items: [
      { label: "Appointment", to: "/doctor/appointment" },
      { label: "Doctor", to: "/doctor/doctor" },
    ],
  },
  {
    title: "Staff",
    base: "staff",
    icon: <UserCog className="w-4 h-4" />,
    items: [
      { label: "Nurse", to: "/staff/nurse" },
      { label: "Security", to: "/staff/security" },
      { label: "HouseKeeping", to: "/staff/housekeeping" },
    ],
  },
  {
    title: "Purchase",
    base: "purchase",
    icon: <Package className="w-4 h-4" />,
    items: [
      { label: "Order", to: "/purchase/order" },
      { label: "GRN", to: "/purchase/grn" },
    ],
  },
  {
    title: "Inventory",
    base: "inventory",
    icon: <ClipboardList className="w-4 h-4" />,
    items: [
      { label: "Medicine", to: "/inventory/medicine" },
      { label: "Equipment", to: "/inventory/equipment" },
    ],
  },
  {
    title: "Room",
    base: "room",
    icon: <BedDouble className="w-4 h-4" />,
    items: [
      { label: "OPD", to: "/room/opd" },
      { label: "IPD", to: "/room/ipd" },
    ],
  },
  {
    title: "Finance",
    base: "finance",
    icon: <CreditCard className="w-4 h-4" />,
    items: [
      { label: "Payment", to: "/finance/payment" },
      { label: "Invoicing", to: "/finance/invoicing" },
    ],
  },
  {
    title: "Lab",
    base: "lab",
    icon: <FlaskConical className="w-4 h-4" />,
    items: [
      { label: "Appointment", to: "/lab/appointment" },
      { label: "Result", to: "/lab/result" },
    ],
  },
  {
    title: "HRMS",
    base: "hrms",
    icon: <CalendarClock className="w-4 h-4" />,
    items: [
      { label: "Attendance", to: "/hrms/attendance" },
      { label: "Roles", to: "/hrms/roles" },
      { label: "Shifts", to: "/hrms/shifts" },
    ],
  },
  {
    title: "Records",
    base: "records",
    icon: <BookOpen className="w-4 h-4" />,
    items: [
      { label: "Historical Data", to: "/records/historical" },
      { label: "Exportable Records", to: "/records/export" },
    ],
  },
  {
    title: "MasterPanel",
    base: "masterpanel",
    icon: <Users className="w-4 h-4" />,
    items: [
      { label: "User Master", to: "/masterpanel/UserMaster" },
      { label: "Item Master", to: "/masterpanel/ItemMaster" },
      { label: "Vendor Master", to: "/masterpanel/VendorMaster" },
      { label: "Action Master", to: "/masterpanel/ActionMaster" },
      { label: "Reason Master", to: "/masterpanel/ReasonMaster" },
    ],
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (key: string) =>
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <>
      {/* MOBILE TOP MENU BUTTON */}
      <div className="md:hidden bg-green-600 border-b shadow-sm px-4 py-3 flex items-center justify-between">

        <h2 className="text-lg font-semibold text-black-700">MENU</h2>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-300"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-blue border-r shadow-lg transform transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-700">MENU</h1>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto">
          {MENUS.map((m) => (
            <div key={m.base}>
              <button
                onClick={() => toggle(m.base)}
                className="w-full flex justify-between items-center text-gray-700 font-medium py-2 hover: text-gray-300"
              >
                <div className="flex items-center gap-2">
                  {m.icon}
                  {m.title}
                </div>
                {open[m.base] ? <ChevronUp /> : <ChevronDown />}
              </button>

              {open[m.base] && (
                <div className="ml-6 mt-1 space-y-1">
                  {m.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="block py-1 text-sm text-gray-600 hover:text-gray-300"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP SIDEBAR */}
      <div className="hidden md:block w-64 min-h-screen bg-green-600 border-r shadow-sm p-4">
        <h1 className="text-2xl font-bold mb-6 text-gray-700">MENU</h1>

        <div className="space-y-4">
          {MENUS.map((m) => (
            <div key={m.base}>
              <button
                onClick={() => toggle(m.base)}
                className="w-full flex justify-between items-center text-gray-700 font-medium py-2 hover:text-gray-300"
              >
                <div className="flex items-center gap-2">
                  {m.icon}
                  {m.title}
                </div>
                {open[m.base] ? <ChevronUp /> : <ChevronDown />}
              </button>

              {open[m.base] && (
                <div className="ml-6 mt-1 space-y-1">
                  {m.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="block py-1 text-sm text-gray-600 hover:text-gray-300"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
} 