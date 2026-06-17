import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './Router';
import LoginPage from './pages/LoginPage';
import { Submission } from './types';


const mockSubmissions: Submission[] = [
  {
    id: "sub-1",
    month: "2026-06",
    companyId: "JTI",
    submissionDate: "2026-06-15",
    data: {
      electricity_generated_mtd: 1250000,
      net_export_pln: 1200000,
      capacity_factor: 85,
      plant_availability: 98,
      forced_outage_rate: 1.5,
      scheduled_outage_hours: 12,
      revenue_pln_mtd: 1500000000,
      om_cost: 350000000,
      personnel_cost: 120000000,
      consumables: 45000000,
      ebitda_mtd: 985000000,
      ebitda_margin: 65.6,
      net_profit_mtd: 750000000,
      cash_balance: 3200000000,
      outstanding_principal: 5000000000,
      interest_paid: 25000000,
      asset_checklist: ["Turbine", "Generator", "Transformer", "Switchyard"],
      preventive_maintenance: "Routine turbine cleaning and generator inspection completed.",
      corrective_maintenance: "No major downtime recorded.",
      hse_summary: "Zero accidents reported.",
      safety_incidents: "None.",
      seasonal_water_risk: "Low water risk. Standard flow rate.",
      equipment_downtime_risk: "Low risk.",
      cashflow_pressure: "None.",
      next_month_gen_proj: 1200000
    }
  },
  {
    id: "sub-2",
    month: "2026-06",
    companyId: "KHL",
    submissionDate: "2026-06-14",
    data: {
      electricity_generated_mtd: 850000,
      net_export_pln: 810000,
      capacity_factor: 78,
      plant_availability: 95,
      forced_outage_rate: 2.1,
      scheduled_outage_hours: 24,
      revenue_pln_mtd: 980000000,
      om_cost: 280000000,
      personnel_cost: 110000000,
      consumables: 38000000,
      ebitda_mtd: 552000000,
      ebitda_margin: 56.3,
      net_profit_mtd: 410000000,
      cash_balance: 1800000000,
      outstanding_principal: 4200000000,
      interest_paid: 21000000,
      asset_checklist: ["Generator", "Transformer"],
      preventive_maintenance: "Transformer thermal scan and oil levels check done.",
      corrective_maintenance: "Minor repair on backup control board.",
      hse_summary: "No HSE incidents.",
      safety_incidents: "None.",
      seasonal_water_risk: "Moderate due to local construction.",
      equipment_downtime_risk: "Low.",
      cashflow_pressure: "Stable.",
      next_month_gen_proj: 900000
    }
  },
  {
    id: "sub-3",
    month: "2026-05",
    companyId: "SLD",
    submissionDate: "2026-05-12",
    data: {
      electricity_generated_mtd: 1100000,
      net_export_pln: 1050000,
      capacity_factor: 82,
      plant_availability: 97,
      forced_outage_rate: 1.8,
      scheduled_outage_hours: 8,
      revenue_pln_mtd: 1320000000,
      om_cost: 310000000,
      personnel_cost: 115000000,
      consumables: 42000000,
      ebitda_mtd: 853000000,
      ebitda_margin: 64.6,
      net_profit_mtd: 640000000,
      cash_balance: 2400000000,
      outstanding_principal: 4800000000,
      interest_paid: 24000000,
      asset_checklist: ["Turbine", "Generator", "Transformer"],
      preventive_maintenance: "Turbine alignment check done.",
      corrective_maintenance: "None.",
      hse_summary: "Safe operations.",
      safety_incidents: "None.",
      seasonal_water_risk: "Low.",
      equipment_downtime_risk: "Minimal.",
      cashflow_pressure: "None.",
      next_month_gen_proj: 1100000
    }
  },
  {
    id: "sub-4",
    month: "2026-05",
    companyId: "JTI",
    submissionDate: "2026-05-15",
    data: {
      electricity_generated_mtd: 1210000,
      net_export_pln: 1160000,
      capacity_factor: 84,
      plant_availability: 97.5,
      forced_outage_rate: 1.6,
      scheduled_outage_hours: 16,
      revenue_pln_mtd: 1450000000,
      om_cost: 340000000,
      personnel_cost: 120000000,
      consumables: 43000000,
      ebitda_mtd: 947000000,
      ebitda_margin: 65.3,
      net_profit_mtd: 710000000,
      cash_balance: 3100000000,
      outstanding_principal: 5100000000,
      interest_paid: 25500000,
      asset_checklist: ["Turbine", "Generator", "Transformer", "Switchyard"],
      preventive_maintenance: "Pre-monsoon maintenance completed.",
      corrective_maintenance: "None.",
      hse_summary: "Zero accidents.",
      safety_incidents: "None.",
      seasonal_water_risk: "Low.",
      equipment_downtime_risk: "Low.",
      cashflow_pressure: "None.",
      next_month_gen_proj: 1250000
    }
  },
  {
    id: "sub-5",
    month: "2026-04",
    companyId: "GHE",
    submissionDate: "2026-04-10",
    data: {
      electricity_generated_mtd: 950000,
      net_export_pln: 910000,
      capacity_factor: 80,
      plant_availability: 96,
      forced_outage_rate: 2.0,
      scheduled_outage_hours: 18,
      revenue_pln_mtd: 1140000000,
      om_cost: 290000000,
      personnel_cost: 118000000,
      consumables: 40000000,
      ebitda_mtd: 692000000,
      ebitda_margin: 60.7,
      net_profit_mtd: 510000000,
      cash_balance: 2100000000,
      outstanding_principal: 4400000000,
      interest_paid: 22000000,
      asset_checklist: ["Turbine", "Generator"],
      preventive_maintenance: "Standard plant inspection completed.",
      corrective_maintenance: "No faults found.",
      hse_summary: "Safe.",
      safety_incidents: "None.",
      seasonal_water_risk: "Low.",
      equipment_downtime_risk: "Low.",
      cashflow_pressure: "Stable.",
      next_month_gen_proj: 1000000
    }
  },
  {
    id: "sub-6",
    month: "2026-04",
    companyId: "KHL",
    submissionDate: "2026-04-11",
    data: {
      electricity_generated_mtd: 820000,
      net_export_pln: 780000,
      capacity_factor: 76,
      plant_availability: 94,
      forced_outage_rate: 2.5,
      scheduled_outage_hours: 30,
      revenue_pln_mtd: 940000000,
      om_cost: 270000000,
      personnel_cost: 110000000,
      consumables: 36000000,
      ebitda_mtd: 524000000,
      ebitda_margin: 55.7,
      net_profit_mtd: 380000000,
      cash_balance: 1700000000,
      outstanding_principal: 4300000000,
      interest_paid: 21500000,
      asset_checklist: ["Turbine", "Switchyard"],
      preventive_maintenance: "Insulator cleaning on switchyard completed.",
      corrective_maintenance: "Replacement of minor relay sensor.",
      hse_summary: "No incident.",
      safety_incidents: "None.",
      seasonal_water_risk: "None.",
      equipment_downtime_risk: "Low.",
      cashflow_pressure: "Stable.",
      next_month_gen_proj: 850000
    }
  },
  {
    id: "sub-7",
    month: "2026-03",
    companyId: "SLD",
    submissionDate: "2026-03-08",
    data: {
      electricity_generated_mtd: 1050000,
      net_export_pln: 1000000,
      capacity_factor: 81,
      plant_availability: 96.5,
      forced_outage_rate: 1.9,
      scheduled_outage_hours: 10,
      revenue_pln_mtd: 1260000000,
      om_cost: 300000000,
      personnel_cost: 112000000,
      consumables: 40000000,
      ebitda_mtd: 808000000,
      ebitda_margin: 64.1,
      net_profit_mtd: 600000000,
      cash_balance: 2300000000,
      outstanding_principal: 4900000000,
      interest_paid: 24500000,
      asset_checklist: ["Turbine", "Generator", "Transformer", "Switchyard"],
      preventive_maintenance: "Annual mechanical and electrical alignment check.",
      corrective_maintenance: "None.",
      hse_summary: "Clean slate.",
      safety_incidents: "None.",
      seasonal_water_risk: "Low.",
      equipment_downtime_risk: "Low.",
      cashflow_pressure: "None.",
      next_month_gen_proj: 1100000
    }
  }
];

const AppContainer: React.FC = () => {
  const [user, setUser] = useState<string | null>('Visitor');
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const loading = false;

  useEffect(() => {
    // API check disabled for static portfolio showcase
  }, []);

  const handleLogin = async (_username: string, _password: string) => {
    // Disabled in static portfolio
  };

  const handleLogout = () => {
    setUser('Visitor'); // Keep user logged in as Visitor to bypass login page
  };

  const handleAdd = async (companyId: string, month: string) => {
    const newSub: Submission = {
      id: 'mock-' + Math.random().toString(36).substr(2, 9),
      companyId,
      month,
      submissionDate: new Date().toISOString().split('T')[0],
      data: {}
    };
    setSubmissions(prev => [newSub, ...prev]);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete submission?')) {
      setSubmissions(submissions.filter(s => s.id !== id));
    }
  };

  const handleSave = async (updated: Submission) => {
    setSubmissions(submissions.map(s => s.id === updated.id ? updated : s));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-500 font-medium">Loading...</div>
      </div>
    );
  }

  // user is always initialized to 'Visitor', so this is bypassed
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <AppRouter
        user={user}
        submissions={submissions}
        handleLogout={handleLogout}
        handleDelete={handleDelete}
        handleAdd={handleAdd}
        handleSave={handleSave}
      />
    </BrowserRouter>
  );
};

export default AppContainer;
