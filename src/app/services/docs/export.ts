import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import ExcelJS from 'exceljs';
@Injectable({
  providedIn: 'root'
})
export class Export {
  exportarPDF(stockData: any[], fileName: string = 'reporte-stock.pdf') {
    const doc = new jsPDF();
    const columns = [
      { header: 'Nombre', dataKey: 'nombre' },
      { header: 'Fecha', dataKey: 'fecha' },
      { header: 'Hora', dataKey: 'hora' },
      { header: 'Tipo', dataKey: 'tipo' },
      { header: 'Cantidad', dataKey: 'cantidad' },
      { header: 'Motivo', dataKey: 'motivo' },
      { header: 'Usuario', dataKey: 'usuario' }
    ];
    const data = stockData.map((row: any) => ({
      nombre: row.producto[0]?.nombre || '',
      fecha: row.fecha,
      hora: row.hora,
      tipo: row.tipo,
      cantidad: row.cantidad,
      motivo: row.motivo,
      usuario: row.usuario
    }));
    autoTable(doc, { columns, body: data });
    doc.save(fileName);
  }

  exportarExcel(stockData: any[], fileName: string = 'reporte-stock.xlsx') {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Stock');

    // Encabezados con estilo
    worksheet.addRow(['Nombre', 'Fecha', 'Hora', 'Tipo', 'Cantidad', 'Motivo', 'Usuario']);
    worksheet.getRow(1).eachCell((cell: any) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF1976D2' }
      };
      cell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
    });

    // Datos
    stockData.forEach((row: any) => {
      worksheet.addRow([
        row.producto[0]?.nombre || '',
        row.fecha,
        row.hora,
        row.tipo,
        row.cantidad,
        row.motivo,
        row.usuario
      ]);
    });

    // Autofiltro
    worksheet.autoFilter = {
      from: 'A1',
      to: 'G' + worksheet.rowCount
    };

    // Ajustar ancho de columnas
    worksheet.columns.forEach((col: any) => {
      col.width = 15;
    });

    // Guardar archivo
    workbook.xlsx.writeBuffer().then((buffer: any) => {
      const blob = new Blob([buffer], { type: 'application/octet-stream' });
      saveAs(blob, fileName);
    });
  }
}
