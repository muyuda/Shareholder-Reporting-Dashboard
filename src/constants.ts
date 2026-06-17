import { CompanySchema, SectionDefinition } from './types';

// Helper to quickly create number/currency fields
const num = (key: string, label: string): any => ({ key, label, type: 'number' });
const curr = (key: string, label: string): any => ({ key, label, type: 'currency' });
const pct = (key: string, label: string): any => ({ key, label, type: 'percentage' });
const txt = (key: string, label: string): any => ({ key, label, type: 'text' });
const long = (key: string, label: string): any => ({ key, label, type: 'textarea' });
// Helper for readonly calculated fields
const calc = (key: string, label: string, type: 'currency' | 'number' | 'percentage'): any => ({ key, label, type, readOnly: true });

const hydroSections: SectionDefinition[] = [
  {
    title: 'Operasional',
    fields: [
      num('electricity_generated_mtd', 'Electricity Generated MTD (kWh)'),
      num('net_export_pln', 'Net Export to PLN (kWh)'),
      pct('capacity_factor', 'Capacity Factor'),
      pct('plant_availability', 'Plant Availability'),
      pct('forced_outage_rate', 'Forced Outage Rate'),
      num('scheduled_outage_hours', 'Scheduled Outage Hours'),
    ]
  },
  {
    title: 'Financial',
    fields: [
      curr('revenue_pln_mtd', 'Revenue PLN MTD'),
      curr('om_cost', 'O&M Cost'),
      curr('personnel_cost', 'Personnel Cost'),
      curr('consumables', 'Consumables'),
      curr('ebitda_mtd', 'EBITDA MTD'),
      pct('ebitda_margin', 'EBITDA Margin'),
      curr('net_profit_mtd', 'Net Profit MTD'),
      curr('cash_balance', 'Cash Balance'),
    ]
  },
  {
    title: 'Loan',
    fields: [
      curr('outstanding_principal', 'Outstanding Principal'),
      curr('interest_paid', 'Interest Paid This Month'),
    ]
  },
  {
    title: 'Asset & HSE',
    fields: [
      {
        key: 'asset_checklist',
        label: 'Electricity Checklist (Operational Status)',
        type: 'checklist',
        options: ['Turbine', 'Generator', 'Transformer', 'Switchyard']
      },
      long('preventive_maintenance', 'Preventive Maintenance'),
      long('corrective_maintenance', 'Corrective Maintenance (Cost & Downtime)'),
      long('hse_summary', 'HSE Summary'),
      long('safety_incidents', 'Safety Incidents'),
    ]
  },
  {
    title: 'Risk & Outlook',
    fields: [
      long('seasonal_water_risk', 'Seasonal Water Risk'),
      long('equipment_downtime_risk', 'Equipment Downtime Risk'),
      long('cashflow_pressure', 'Cashflow Pressure'),
      long('next_month_gen_proj', 'Next Month Generation Projection'),
    ]
  }
];

const snkSections: SectionDefinition[] = [
  {
    title: 'Capital',
    fields: [
      curr('dana_deployed_ytd', 'Dana Deployed YTD'),
      curr('dana_returned_ytd', 'Dana Returned YTD'),
      curr('cash_available', 'Cash Available'),
    ]
  },
  {
    title: 'Outstanding',
    fields: [
      curr('outstanding_pokok', 'Outstanding Pokok per DEA / GPS / GAS'),
      curr('outstanding_margin_due', 'Outstanding Margin Jatuh Tempo'),
      curr('outstanding_margin_not_due', 'Outstanding Margin Belum Jatuh Tempo'),
    ]
  },
  {
    title: 'Margin',
    fields: [
      curr('margin_realized_mtd', 'Margin Realized MTD'),
      curr('margin_realized_ytd', 'Margin Realized YTD'),
      curr('margin_unrealized', 'Margin Unrealized'),
    ]
  },
  {
    title: 'Entity Snapshot',
    fields: [
      long('snapshot_dea', 'DEA: outstanding, margin, status'),
      long('snapshot_gps', 'GPS: outstanding, margin, status'),
      long('snapshot_gas', 'GAS: outstanding, margin, status'),
    ]
  },
  {
    title: 'Cash Movement',
    fields: [
      curr('deployment_mtd', 'Deployment Bulan Berjalan'),
      curr('repayment_margin_mtd', 'Repayment + Margin Bulan Berjalan'),
      curr('net_cash_movement', 'Net Cash Movement'),
    ]
  },
  {
    title: 'Risk',
    fields: [
      txt('margin_delay_risk', 'Keterlambatan Margin'),
      txt('over_tenor_exposure', 'Over-tenor Exposure'),
      txt('concentration_exposure', 'Konsentrasi Exposure'),
    ]
  }
];

export const COMPANY_SCHEMAS: CompanySchema[] = [
  {
    id: 'JTI',
    name: 'PT Jagad Teknologi Informasi',
    description: 'IT & Digital Solutions',
    sections: hydroSections
  },
  {
    id: 'KHL',
    name: 'Khaya Landmark',
    description: 'Property & Infrastructure',
    sections: hydroSections
  },
  {
    id: 'SLD',
    name: 'Solidaridad',
    description: 'Social Enterprise & Agriculture',
    sections: hydroSections
  },
  {
    id: 'GHE',
    name: 'PT Global Hidro Energi',
    description: 'PLTA – Operating Asset',
    sections: hydroSections
  },
  {
    id: 'GKE',
    name: 'PT Global Karai Energi',
    description: 'PLTA – Operating Asset',
    sections: hydroSections
  },
  {
    id: 'GDM',
    name: 'PT Global Dispomedika',
    description: 'Medical Disposable Trading',
    sections: [
      {
        title: 'Sales',
        fields: [
          curr('sell_in_mtd', 'Selling In (Distributor) MTD'),
          curr('sell_out_mtd', 'Selling Out (Market) MTD'),
          {
            key: 'sales_per_category',
            label: 'Sales per Category',
            type: 'table',
            recommendationsKey: 'gdm_categories',
            columns: [
                { key: 'category', label: 'Category', type: 'text' },
                { key: 'amount', label: 'Sales Amount', type: 'currency' }
            ]
          },
          {
            key: 'sales_per_customer_type',
            label: 'Sales per Customer Type',
            type: 'table',
            recommendationsKey: 'gdm_customer_types',
            columns: [
                { key: 'customer_type', label: 'Customer Type', type: 'text' },
                { key: 'amount', label: 'Sales Amount', type: 'currency' }
            ]
          },
          {
            key: 'top_5_customer_concentration',
            label: 'Top 5 Customer Concentration',
            type: 'table',
            maxRows: 5,
            columns: [
                { key: 'customer', label: 'Customer Name', type: 'text' },
                { key: 'amount', label: 'Sales Amount', type: 'currency' },
                { key: 'percentage', label: '% Contribution', type: 'percentage' }
            ]
          }
        ]
      },
      {
        title: 'Pricing & Margin',
        fields: [
          pct('gross_margin_mtd', 'Gross Margin MTD'),
          curr('average_hpp', 'Average HPP'),
          pct('avg_monthly_discount_atas', 'Average Monthly Discount Atas'),
          pct('avg_monthly_discount_bawah', 'Average Monthly Discount Bawah'),
        ]
      },
      {
        title: 'Inventory',
        fields: [
          curr('inventory_value', 'Inventory Value'),
          num('inventory_days', 'Inventory Days'),
          {
            key: 'fast_moving_sku',
            label: 'Fast-moving SKU',
            type: 'table',
            maxRows: 10,
            columns: [
                { key: 'sku', label: 'SKU Code', type: 'text' },
                { key: 'name', label: 'Item Name', type: 'text' },
                { key: 'qty', label: 'Qty Sold', type: 'number' },
                { key: 'value', label: 'Value', type: 'currency' }
            ]
          },
          {
            key: 'slow_moving_sku',
            label: 'Slow-moving SKU',
            type: 'table',
            maxRows: 10,
            columns: [
                { key: 'sku', label: 'SKU Code', type: 'text' },
                { key: 'name', label: 'Item Name', type: 'text' },
                { key: 'days', label: 'Days in Inv', type: 'number' },
                { key: 'value', label: 'Value', type: 'currency' }
            ]
          },
          {
            key: 'near_expiry_items',
            label: 'Near-expiry Items',
            type: 'table',
            columns: [
                { key: 'sku', label: 'SKU Code', type: 'text' },
                { key: 'name', label: 'Item Name', type: 'text' },
                { key: 'expiry', label: 'Expiry Date', type: 'date' },
                { key: 'qty', label: 'Qty', type: 'number' },
                { key: 'value', label: 'Value', type: 'currency' }
            ]
          },
          {
            key: 'overstock_risk',
            label: 'Overstock Risk',
            type: 'table',
            columns: [
                { key: 'sku', label: 'SKU Code', type: 'text' },
                { key: 'name', label: 'Item Name', type: 'text' },
                { key: 'qty', label: 'Qty', type: 'number' },
                { key: 'risk_level', label: 'Risk Level', type: 'text' }
            ]
          },
          {
            key: 'stock_out_incidents',
            label: 'Stock-out Incidents',
            type: 'table',
            columns: [
                { key: 'sku', label: 'SKU Code', type: 'text' },
                { key: 'name', label: 'Item Name', type: 'text' },
                { key: 'date', label: 'Incident Date', type: 'date' },
                { key: 'reason', label: 'Reason', type: 'text' }
            ]
          }
        ]
      },
      {
        title: 'Working Capital',
        fields: [
          curr('ar_outstanding', 'AR Outstanding'),
          {
            key: 'ap_affiliate_vs_non',
            label: 'AP Affiliate vs Non-affiliate',
            type: 'table',
            columns: [
                { key: 'type', label: 'Type', type: 'text' },
                { key: 'amount', label: 'Amount', type: 'currency' }
            ]
          },
          curr('cash_balance', 'Cash Balance'),
        ]
      },
      {
        title: 'Profitability',
        fields: [
          curr('gross_profit', 'Gross Profit'),
          curr('ebitda', 'EBITDA'),
          curr('net_profit_mtd', 'Net Profit MTD'),
        ]
      },
      {
        title: 'Supply & Risk',
        fields: [
          long('supplier_overview', 'Supplier Overview'),
          long('procurement_update', 'Procurement Update'),
          long('regulatory_issues', 'Regulatory Issues (Exception Only)'),
          long('risk_outlook', 'Risk & Outlook'),
        ]
      }
    ]
  },
  {
    id: 'DEA',
    name: 'PT Duta Esa Adiperkasa',
    description: 'Telco Product & Services',
    sections: [
      {
        title: 'Revenue',
        fields: [
          curr('revenue_mtd', 'Revenue MTD'),
          curr('revenue_ytd', 'Revenue YTD'),
          long('revenue_by_business_line', 'Revenue by Business Line'),
          {
            key: 'revenue_by_customer',
            label: 'Revenue by Customer',
            type: 'table',
            maxRows: 10,
            columns: [
                { key: 'customer_name', label: 'Customer Name', type: 'text' },
                { key: 'revenue_amount', label: 'Revenue Amount', type: 'currency' }
            ]
          },
        ]
      },
      {
        title: 'Project',
        fields: [
          {
            key: 'active_projects',
            label: 'Active Projects',
            type: 'table',
            columns: [
                { key: 'project_name', label: 'Project Name', type: 'text' },
                { key: 'contract_value', label: 'Contract Value', type: 'currency' },
                { key: 'status', label: 'Status', type: 'text' }
            ]
          },
          {
            key: 'new_projects',
            label: 'New Projects This Month',
            type: 'table',
            columns: [
                { key: 'project_name', label: 'Project Name', type: 'text' },
                { key: 'contract_value', label: 'Contract Value', type: 'currency' }
            ]
          },
          long('delayed_projects', 'Delayed Projects'),
        ]
      },
      {
        title: 'Profitability',
        fields: [
          curr('gross_profit', 'Gross Profit'),
          pct('gross_margin', 'Gross Margin'),
          curr('ebitda', 'EBITDA'),
          pct('ebitda_margin', 'EBITDA Margin'),
          curr('net_profit_mtd', 'Net Profit MTD'),
          curr('net_profit_ytd', 'Net Profit YTD'),
        ]
      },
      {
        title: 'Cash & Financing',
        fields: [
          curr('cash_balance', 'Cash Balance'),
          curr('cash_inflow', 'Cash Inflow'),
          curr('cash_outflow', 'Cash Outflow'),
          curr('net_cash_movement', 'Net Cash Movement'),
          curr('ar_outstanding', 'AR Outstanding'),
          curr('outstanding_dana_snk', 'Outstanding Dana SNK'),
          curr('total_penarikan', 'Total Penarikan Bulan Berjalan'),
        ]
      },
      {
        title: 'Cost',
        fields: [
          curr('project_cogs_cost', 'Project / COGS Cost'),
        ]
      },
      {
        title: 'Operational & Risk',
        fields: [
          long('delivery_status', 'Delivery Status'),
          long('sla_issues', 'SLA Issues'),
          long('project_delay_risk', 'Project Delay Risk'),
          long('ar_delay_risk', 'AR Delay Risk'),
          long('margin_erosion_risk', 'Margin Erosion Risk'),
        ]
      }
    ]
  },
  {
    id: 'DAV',
    name: 'PT Dream Aviasi Indonesia',
    description: 'Charter → Seat Trading',
    sections: [
      {
        title: 'Charter',
        fields: [
          num('charter_flights_mtd', 'Charter Flights MTD'),
          curr('charter_cost_mtd', 'Charter Cost MTD'),
          calc('avg_charter_cost', 'Average Charter Cost per Flight', 'currency'),
        ]
      },
      {
        title: 'Seat & Load Factor',
        fields: [
          num('seat_capacity', 'Seat Capacity'),
          num('seats_sold', 'Seats Sold'),
          calc('load_factor', 'Load Factor (%)', 'percentage'),
        ]
      },
      {
        title: 'Exposure',
        fields: [
          calc('unsold_seats', 'Unsold Seats', 'number'),
          curr('revenue_at_risk', 'Revenue at Risk'),
          num('flights_below_be', 'Flights Below Break-even'),
        ]
      },
      {
        title: 'Revenue',
        fields: [
          curr('revenue_mtd', 'Revenue MTD'),
          calc('avg_selling_price', 'Average Selling Price per Seat', 'currency'),
          calc('revenue_per_flight', 'Revenue per Flight', 'currency'),
        ]
      },
      {
        title: 'Profitability',
        fields: [
          curr('gross_profit', 'Gross Profit'),
          pct('gross_margin', 'Gross Margin'),
          curr('ebitda', 'EBITDA'),
          pct('ebitda_margin', 'EBITDA Margin'),
          curr('net_profit_mtd', 'Net Profit MTD'),
        ]
      },
      {
        title: 'Route Performance',
        fields: [
          {
            key: 'route_performance',
            label: 'Route Performance',
            type: 'table',
            columns: [
              { key: 'route', label: 'Route', type: 'text' },
              { key: 'flights', label: 'Flights', type: 'number' },
              { key: 'avg_load_factor', label: 'Avg Load Factor (%)', type: 'percentage' },
              { key: 'status', label: 'Profit / Loss Status', type: 'text' },
            ]
          }
        ]
      },
      {
        title: 'Risk & Outlook',
        fields: [
          txt('load_factor_risk', 'Load Factor Risk'),
          txt('unsold_seat_risk', 'Unsold Seat Risk'),
          txt('agent_payment_delay_risk', 'Agent Payment Delay Risk'),
          txt('route_profitability_risk', 'Route Profitability Risk'),
        ]
      }
    ]
  },
  {
    id: 'SCI',
    name: 'PT Sawah Capital Investment (SCI) × Koperasi Karim',
    description: 'Syariah Umroh & Haji Financing',
    sections: [
      {
        title: 'Fund Position',
        fields: [
          curr('dana_sci_placed', 'Dana SCI Ditempatkan'),
          curr('dana_outstanding', 'Dana Outstanding'),
          curr('dana_idle', 'Dana Idle'),
        ]
      },
      {
        title: 'Jamaah',
        fields: [
          num('jamaah_active', 'Jamaah Aktif'),
          num('jamaah_new', 'Jamaah Baru'),
          num('jamaah_paid', 'Jamaah Lunas'),
        ]
      },
      {
        title: 'Collection',
        fields: [
          num('jamaah_smooth', 'Jamaah Lancar'),
          num('jamaah_late', 'Jamaah Menunggak'),
          {
            key: 'aging_table',
            label: 'Aging: 1–30 / 31–60 / >60 hari',
            type: 'table',
            maxRows: 3,
            columns: [
              { key: 'metric', label: 'Metric', type: 'text', placeholder: 'e.g. Outstanding Amount' },
              { key: 'bucket_1_30', label: '1-30 Hari', type: 'currency' },
              { key: 'bucket_31_60', label: '31-60 Hari', type: 'currency' },
              { key: 'bucket_gt_60', label: '>60 Hari', type: 'currency' },
            ]
          }
        ]
      },
      {
        title: 'Margin (SCI)',
        fields: [
          curr('total_margin_financing', 'Total Margin Pembiayaan'),
          curr('margin_sci_mtd', 'Margin SCI MTD'),
          curr('margin_sci_ytd', 'Margin SCI YTD'),
        ]
      },
      {
        title: 'Perputaran',
        fields: [
          num('jamaah_financed_mtd', 'Jamaah Dibiayai Bulan Berjalan'),
          curr('fund_returned', 'Dana Kembali'),
          curr('fund_ready', 'Dana Siap Diputar'),
        ]
      },
      {
        title: 'Cash SCI',
        fields: [
          curr('installments_in', 'Cicilan Masuk'),
          curr('new_disbursement', 'Penyaluran Baru'),
          curr('ending_balance', 'Saldo Akhir Dana SCI'),
        ]
      },
      {
        title: 'Risk & Outlook',
        fields: [
          long('payment_delay_risk', 'Risiko Keterlambatan Pembayaran'),
          long('concentration_risk', 'Konsentrasi Risiko'),
          long('outlook', 'Outlook'),
        ]
      }
    ]
  },
  {
    id: 'SNK-DEA',
    name: 'PT Sawah Nusa Kreasi - DEA',
    description: 'Financing Vehicle – DEA',
    sections: snkSections
  },
  {
    id: 'SNK-GPS',
    name: 'PT Sawah Nusa Kreasi - GPS',
    description: 'Financing Vehicle – GPS',
    sections: snkSections
  },
  {
    id: 'SNK-GAS',
    name: 'PT Sawah Nusa Kreasi - GAS',
    description: 'Financing Vehicle – GAS',
    sections: snkSections
  },
  {
    id: 'NTL',
    name: 'PT Nusantara Tera Loka',
    description: 'Agency / Services',
    sections: [
      {
        title: 'Revenue',
        fields: [
          curr('revenue_mtd', 'Revenue MTD'),
          {
            key: 'revenue_per_service_type',
            label: 'Revenue per Service Type',
            type: 'table',
            recommendationsKey: 'ntl_service_types',
            columns: [
              { key: 'service_type', label: 'Service Type', type: 'text', placeholder: 'Select or add type...' },
              { key: 'amount', label: 'Revenue Amount', type: 'currency' }
            ]
          }
        ]
      },
      {
        title: 'Direct Cost',
        fields: [
          curr('direct_cost_mtd', 'Direct Cost MTD'),
          pct('direct_cost_ratio', 'Direct Cost Ratio'),
          {
             key: 'gross_profit_per_project_client',
             label: 'Gross Profit per Project / Client',
             type: 'table',
             columns: [
                 { key: 'project_client', label: 'Project / Client', type: 'text' },
                 { key: 'gp_amount', label: 'Gross Profit', type: 'currency' },
                 { key: 'gp_margin', label: 'GP %', type: 'percentage' }
             ]
          }
        ]
      },
      {
        title: 'Profitability',
        fields: [
          curr('gross_profit', 'Gross Profit'),
          curr('ebitda', 'EBITDA'),
          curr('net_profit_mtd', 'Net Profit MTD'),
        ]
      },
      {
        title: 'Client',
        fields: [
          long('client_list', 'Client List'),
          {
            key: 'top_5_concentration',
            label: 'Top 5 Concentration',
            type: 'table',
            maxRows: 10,
            columns: [
              { key: 'client_name', label: 'Client Name', type: 'text' },
              { key: 'revenue_amount', label: 'Revenue', type: 'currency' },
              { key: 'percentage', label: '% Contribution', type: 'percentage' }
            ]
          }
        ]
      },
      {
        title: 'Cash & Risk',
        fields: [
          curr('ar_outstanding', 'AR Outstanding'),
          curr('cash_balance', 'Cash Balance'),
          long('outlook', 'Outlook'),
        ]
      }
    ]
  },
  {
    id: 'AURA',
    name: 'PT Aura Svara Karya',
    description: 'Sports & Athleisure – Early Stage',
    sections: [
      {
        title: 'Sales',
        fields: [
          curr('sales_mtd', 'Sales MTD'),
          num('orders', 'Orders'),
          {
            key: 'sales_per_sku',
            label: 'Sales per SKU',
            type: 'table',
            recommendationsKey: 'aura_skus',
            columns: [
                { key: 'sku', label: 'SKU Name', type: 'text', placeholder: 'Select or add SKU...' },
                { key: 'qty', label: 'Quantity', type: 'number' },
                { key: 'amount', label: 'Amount', type: 'currency' }
            ]
          }
        ]
      },
      {
        title: 'Inventory & Sell-through',
        fields: [
          curr('inventory_value', 'Inventory Value'),
          num('units_on_hand', 'Units on Hand'),
          num('inventory_days', 'Inventory Days'),
          {
            key: 'fast_sku',
            label: 'Fast SKU',
            type: 'table',
            recommendationsKey: 'aura_skus',
            columns: [
                { key: 'sku', label: 'SKU Name', type: 'text', placeholder: 'Select or add SKU...' },
                { key: 'description', label: 'Description', type: 'text' }
            ]
          },
          {
            key: 'slow_sku',
            label: 'Slow SKU',
            type: 'table',
            recommendationsKey: 'aura_skus',
            columns: [
                { key: 'sku', label: 'SKU Name', type: 'text', placeholder: 'Select or add SKU...' },
                { key: 'description', label: 'Description', type: 'text' }
            ]
          }
        ]
      },
      {
        title: 'COGS & Margin',
        fields: [
          curr('cogs_mtd', 'COGS MTD'),
          curr('cogs_per_unit', 'COGS per Unit'),
          curr('gross_profit', 'Gross Profit'),
          {
            key: 'margin_per_sku',
            label: 'Margin per SKU',
            type: 'table',
            recommendationsKey: 'aura_skus',
            columns: [
                { key: 'sku', label: 'SKU Name', type: 'text', placeholder: 'Select or add SKU...' },
                { key: 'margin', label: 'Margin', type: 'currency' },
                { key: 'margin_pct', label: 'Margin %', type: 'percentage' }
            ]
          }
        ]
      },
      {
        title: 'Activation & Promotion',
        fields: [
          long('activations', 'Activations'),
          txt('activation_cost', 'Activation Cost'),
          txt('promo_cost', 'Promo / Discount Cost'),
          txt('promo_sales_contribution', 'Promo Sales Contribution'),
        ]
      },
      {
        title: 'Marketing',
        fields: [
          curr('marketing_spend', 'Marketing Spend'),
          pct('marketing_spend_vs_sales', 'Marketing Spend vs Sales'),
          num('followers', 'Followers'),
          txt('engagement_trend', 'Engagement Trend'),
        ]
      },
      {
        title: 'P&L',
        fields: [
          curr('ebitda', 'EBITDA'),
          curr('net_profit_loss', 'Net Profit / Loss'),
        ]
      },
      {
        title: 'Cash',
        fields: [
          curr('cash_balance', 'Cash Balance'),
          curr('burn_rate', 'Burn Rate'),
          num('runway', 'Runway (months)'),
        ]
      },
      {
        title: 'Risk & Outlook',
        fields: [
          txt('overstock_risk', 'Overstock Risk'),
          txt('cash_runway_risk', 'Cash Runway Risk'),
          long('outlook', 'Outlook'),
        ]
      }
    ]
  }
];

export const MONTHS = [
  '2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06',
  '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12',
  '2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06',
  '2026-03', '2026-04', '2026-05', '2026-06',
];
