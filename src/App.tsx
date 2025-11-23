import React from "react";
import "./App.css";

import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Account from "./pages/Account.tsx";

/* Patient */
import Registration from "./modules/patient/Registration.tsx";
import Care from "./modules/patient/PatientCare.tsx";

/* Doctor */
import AppointmentDoctor from "./modules/doctor/Appointment.tsx";
import DoctorPage from "./modules/doctor/Management.tsx";

/* Staff */
import Nurse from "./modules/staff/Nurse.tsx";
import Security from "./modules/staff/Security.tsx";
import HouseKeeping from "./modules/staff/HouseKeepingManagement.tsx";

/* Purchase */
import Order from "./modules/purchase/PurchaseOrders.tsx";
import GRN from "./modules/purchase/GRN.tsx";

/* Inventory */
import Medicine from "./modules/inventory/Medicine.tsx";
import Equipment from "./modules/inventory/Equipment.tsx";

/* Room */
import OPD from "./modules/room/OPD.tsx";
import IPD from "./modules/room/IPD.tsx";

/* Finance */
import Payment from "./modules/finance/Payment.tsx";
import Invoicing from "./modules/finance/Invoicing.tsx";

/* Lab */
import LabAppointment from "./modules/lab/LabAppointment.tsx";
import LabResult from "./modules/lab/LabResult.tsx";

/* HRMS */
import Attendance from "./modules/hrms/Attendance.tsx";
import Roles from "./modules/hrms/Roles.tsx";
import Shifts from "./modules/hrms/Shifts.tsx";

/* Records */
import HistoricalData from "./modules/records/HistoricalData.tsx";
import ExportableRecord from "./modules/records/ExportableRecords.tsx";

/* Master Panel */
import UserMaster from "./modules/masterpanel/UserMaster.tsx";
import ItemMaster from "./modules/masterpanel/ItemMaster.tsx";
import VendorMaster from "./modules/masterpanel/VendorMaster.tsx";
import ActionMaster from "./modules/masterpanel/ActionMaster.tsx";
import ReasonMaster from "./modules/masterpanel/ReasonMaster.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="account" element={<Account />} />

        {/* Patient */}
        <Route path="patient/registration" element={<Registration />} />
        <Route path="patient/care" element={<Care />} />

        {/* Doctor */}
        <Route path="doctor/appointment" element={<AppointmentDoctor />} />
        <Route path="doctor/doctor" element={<DoctorPage />} />

        {/* Staff */}
        <Route path="staff/nurse" element={<Nurse />} />
        <Route path="staff/security" element={<Security />} />
        <Route path="staff/housekeeping" element={<HouseKeeping />} />

        {/* Purchase */}
        <Route path="purchase/order" element={<Order />} />
        <Route path="purchase/grn" element={<GRN />} />

        {/* Inventory */}
        <Route path="inventory/medicine" element={<Medicine />} />
        <Route path="inventory/equipment" element={<Equipment />} />

        {/* Room */}
        <Route path="room/opd" element={<OPD />} />
        <Route path="room/ipd" element={<IPD />} />

        {/* Finance */}
        <Route path="finance/payment" element={<Payment />} />
        <Route path="finance/invoicing" element={<Invoicing />} />

        {/* Lab */}
        <Route path="lab/appointment" element={<LabAppointment />} />
        <Route path="lab/result" element={<LabResult />} />

        {/* HRMS */}
        <Route path="hrms/attendance" element={<Attendance />} />
        <Route path="hrms/roles" element={<Roles />} />
        <Route path="hrms/shifts" element={<Shifts />} />

        {/* Records */}
        <Route path="records/historical" element={<HistoricalData />} />
        <Route path="records/export" element={<ExportableRecord />} />

        {/* Master Panel */}
        <Route path="masterpanel/usermaster" element={<UserMaster />} />
        <Route path="masterpanel/itemmaster" element={<ItemMaster />} />
        <Route path="masterpanel/vendormaster" element={<VendorMaster />} />
       <Route path="masterpanel/actionmaster" element={<ActionMaster />} />
        <Route path="masterpanel/reasonmaster" element={<ReasonMaster />} />

        {/* Fallback */}
        <Route path="*" element={<div className="p-8">Page not found</div>} />
      </Route>
    </Routes>
  );
}
