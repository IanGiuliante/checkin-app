import * as XLSX from 'xlsx';
import {
  BASE_MODE_LABELS,
  PAY_PERIOD_LABELS,
  PUNCH_FLAG_LABELS,
} from '../domain/constants';
import type { PayrollResult } from '../domain/payrollEngine';

export interface ExportPayrollParams {
  payrollResult: PayrollResult;
  companyName?: string;
  fromDate: string;
  toDate: string;
}

/**
 * Genera y descarga el libro Excel `.xlsx` de Liquidación con 3 solapas obligatorias:
 * 1. Resumen Liquidacion
 * 2. Detalle Diario
 * 3. Costo por Sucursal (totales por sucursal + detalle de horas y costo prorrateado de cada empleado por sucursal)
 */
export function exportPayrollToExcel({
  payrollResult,
  companyName = 'Empresa',
  fromDate,
  toDate,
}: ExportPayrollParams): void {
  const wb = XLSX.utils.book_new();

  // Solapa 1: Resumen Liquidacion
  const summaryRows = payrollResult.employeeSummaries.map((row) => ({
    Empleado: row.employeeName,
    DNI: row.dni,
    Modalidad: BASE_MODE_LABELS[row.baseMode] || row.baseMode,
    Período: PAY_PERIOD_LABELS[row.payPeriod] || row.payPeriod,
    'Hs Normales': row.normalHours,
    'Hs Extras': row.overtimeHours,
    'Hs Dom/Fer': row.sundayHolidayHours,
    'Base $': row.basePay,
    'Extras $': row.overtimePay,
    'Dom/Fer $': row.sundayHolidayPay,
    'TOTAL A PAGAR $': row.totalPay,
    'Alertas Pendientes': row.pendingAlertsCount,
  }));

  const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
  wsSummary['!cols'] = [
    { wch: 26 },
    { wch: 14 },
    { wch: 14 },
    { wch: 12 },
    { wch: 13 },
    { wch: 12 },
    { wch: 12 },
    { wch: 14 },
    { wch: 14 },
    { wch: 14 },
    { wch: 18 },
    { wch: 18 },
  ];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen Liquidacion');

  // Solapa 2: Detalle Diario
  const detailRows = payrollResult.dailyDetails.map((d) => ({
    Fecha: d.dateDisplay,
    Día: d.weekdayName,
    Empleado: d.employeeName,
    Sucursal: d.outBranchName ? `${d.branchName} → ${d.outBranchName}` : d.branchName,
    Entrada: d.inTime,
    Salida: d.outTime,
    'Hs Reales': d.realHours,
    'Dom/Fer': d.isSundayOrHoliday ? 'Sí' : 'No',
    Alertas: (d.flags || []).map((f) => PUNCH_FLAG_LABELS[f] || f).join(', '),
    'Nota Admin': d.adminNote || '',
  }));

  const wsDetails = XLSX.utils.json_to_sheet(detailRows);
  wsDetails['!cols'] = [
    { wch: 12 },
    { wch: 12 },
    { wch: 26 },
    { wch: 24 },
    { wch: 10 },
    { wch: 10 },
    { wch: 11 },
    { wch: 10 },
    { wch: 30 },
    { wch: 32 },
  ];
  XLSX.utils.book_append_sheet(wb, wsDetails, 'Detalle Diario');

  // Solapa 3: Costo por Sucursal (Totales por sucursal + Detalle de horas por empleado y sucursal)
  const aoa: Array<Array<string | number>> = [
    ['RESUMEN DE COSTO POR SUCURSAL'],
    ['Sucursal', 'Fichajes', 'Hs Totales', 'Costo Estimado $'],
    ...payrollResult.branchCosts.map((b) => [
      b.branchName,
      b.punchCount,
      b.totalHours,
      b.estimatedCost,
    ]),
    [],
    ['DETALLE DE HORAS POR EMPLEADO Y SUCURSAL (PRORRATEO)'],
    [
      'Sucursal',
      'Empleado',
      'DNI',
      'Hs Trabajadas',
      '% Participación',
      'Costo Prorrateado $',
    ],
    ...payrollResult.branchEmployeeBreakdown.map((row) => [
      row.branchName,
      row.employeeName,
      row.dni,
      row.hours,
      row.sharePercent,
      row.proratedCost,
    ]),
  ];

  const wsBranches = XLSX.utils.aoa_to_sheet(aoa);
  wsBranches['!cols'] = [
    { wch: 26 },
    { wch: 26 },
    { wch: 14 },
    { wch: 16 },
    { wch: 16 },
    { wch: 20 },
  ];
  XLSX.utils.book_append_sheet(wb, wsBranches, 'Costo por Sucursal');

  const safeCompany = String(companyName)
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .slice(0, 30);
  const fileName = `Liquidacion_${safeCompany}_${fromDate}_a_${toDate}.xlsx`;
  XLSX.writeFile(wb, fileName);
}
