import React from "react";
import {
  Activity,
  CalendarDays,
  Users,
  Stethoscope,
  HeartPulse,
  ClipboardList,
  CreditCard,
  FlaskConical,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="p-4 md:p-6 lg:p-8 overflow-y-auto">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Hospital Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Overview of hospital activities, patients, staff, and operations.
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Patients"
          value="1,245"
          icon={<Users className="w-6 h-6" />}
          color="bg-blue-600"
        />

        <StatCard
          title="Doctors On Duty"
          value="78"
          icon={<Stethoscope className="w-6 h-6" />}
          color="bg-green-600"
        />

        <StatCard
          title="Today's Appointments"
          value="312"
          icon={<CalendarDays className="w-6 h-6" />}
          color="bg-orange-500"
        />

        <StatCard
          title="Lab Reports Pending"
          value="54"
          icon={<FlaskConical className="w-6 h-6" />}
          color="bg-purple-600"
        />
      </div>

      {/* MAIN GRID: APPOINTMENTS + ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SECTION: APPOINTMENTS */}
        <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-5">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            Today’s Appointments
          </h2>

          <div className="space-y-4">
            {[
              { name: "Priya Sharma", dept: "Cardiology", time: "10:30 AM" },
              { name: "Rajesh Kumar", dept: "Orthopedics", time: "12:00 PM" },
              { name: "Anjali Singh", dept: "Neurology", time: "02:15 PM" },
              { name: "Sameer Patel", dept: "General Medicine", time: "04:00 PM" },
            ].map((item, index) => (
              <div
                key={index}
                className="border rounded-lg px-4 py-3 hover:bg-gray-50 transition flex justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.dept}</p>
                </div>
                <div className="text-blue-600 font-semibold">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION: QUICK ACTIONS */}
        <div className="bg-white rounded-xl border shadow-sm p-5">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-500" />
            Quick Actions
          </h2>

          <div className="space-y-3">
            <QuickAction label="Register New Patient" icon="🧍‍♂️" />
            <QuickAction label="Schedule Appointment" icon="📅" />
            <QuickAction label="Doctor Availability" icon="🩺" />
            <QuickAction label="Generate Invoice" icon="💳" />
            <QuickAction label="Upload Lab Report" icon="🧪" />
          </div>
        </div>
      </div>

      {/* LOWER GRID: OVERVIEW PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        <OverviewCard
          title="Patient Admissions"
          value="89 Today"
          color="bg-blue-50"
          icon={<HeartPulse className="w-8 h-8 text-blue-700" />}
        />

        <OverviewCard
          title="Doctors Active"
          value="42 Active"
          color="bg-green-50"
          icon={<Stethoscope className="w-8 h-8 text-green-700" />}
        />

        <OverviewCard
          title="Financial Summary"
          value="₹4.8L Revenue"
          color="bg-yellow-50"
          icon={<CreditCard className="w-8 h-8 text-yellow-700" />}
        />

        <OverviewCard
          title="Lab Diagnostics"
          value="168 Processed"
          color="bg-purple-50"
          icon={<FlaskConical className="w-8 h-8 text-purple-700" />}
        />
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

type StatProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
};

function StatCard({ title, value, icon, color }: StatProps) {
  return (
    <div className="bg-white border rounded-xl p-5 shadow hover:shadow-md transition">
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center text-white mb-3 ${color}`}
      >
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  );
}

function QuickAction({ label, icon }: { label: string; icon: string }) {
  return (
    <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-100 transition flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <span className="font-medium text-gray-700">{label}</span>
    </button>
  );
}

function OverviewCard({
  title,
  value,
  color,
  icon,
}: {
  title: string;
  value: string;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <div className={`rounded-xl p-5 border shadow-sm ${color}`}>
      <div className="flex items-center gap-3 mb-3">{icon}</div>
      <p className="text-gray-600">{title}</p>
      <p className="text-xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}
