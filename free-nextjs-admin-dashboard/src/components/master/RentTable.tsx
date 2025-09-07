'use client';

import { useState } from 'react';
import Link from 'next/link';
import ComponentCard from '@/components/common/ComponentCard';
import Pagination from '@/components/tables/Pagination';
import PageBreadCrumb from "@/components/common/PageBreadCrumb";


interface RentRecord {
  sno: number;
  state: string;
  city: string;
  warehouseCode: string;
  warehouseName: string;
  operationRegion: string;
  salesRegion: string;
  address1: string;
  contactPerson: string;
  contactNumber: string;
  area: string;
  validityDate: string;
}

const dummyRentData: RentRecord[] = Array.from({ length: 10 }, (_, i) => ({
  sno: i + 1,
  state: 'Maharashtra',
  city: 'Mumbai',
  warehouseCode: `WH00${i + 1}`,
  warehouseName: `Warehouse ${i + 1}`,
  operationRegion: 'West',
  salesRegion: 'Zone 1',
  address1: 'Street 1',
  contactPerson: 'John Doe',
  contactNumber: '9876543210',
  area: '15000',
  validityDate: '2025-12-31',
}));

export default function RentTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const totalPages = Math.ceil(dummyRentData.length / pageSize);
  const paginatedData = dummyRentData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      const rows = text.trim().split('\n');
      const headers = rows[0].split(',').map((h) => h.trim());

      const expectedHeaders = [
        'sno',
        'state',
        'city',
        'warehouseCode',
        'warehouseName',
        'operationRegion',
        'salesRegion',
        'address1',
        'contactPerson',
        'contactNumber',
        'area',
        'validityDate',
      ];

      const isValidHeaders = expectedHeaders.every((h, idx) => h === headers[idx]);

      if (!isValidHeaders) {
        alert('CSV headers do not match the required format.');
        return;
      }

      const newRecords: RentRecord[] = [];

      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i].split(',').map((col) => col.trim());
        if (cols.length !== 12) continue;

        const record: RentRecord = {
          sno: Number(cols[0]),
          state: cols[1],
          city: cols[2],
          warehouseCode: cols[3],
          warehouseName: cols[4],
          operationRegion: cols[5],
          salesRegion: cols[6],
          address1: cols[7],
          contactPerson: cols[8],
          contactNumber: cols[9],
          area: cols[10],
          validityDate: cols[11],
        };

        if (!record.state || !record.city || !record.warehouseCode) {
          alert(`Row ${i + 1} is missing required fields.`);
          return;
        }

        newRecords.push(record);
      }

      if (newRecords.length > 0) {
        alert(`Successfully imported ${newRecords.length} records.`);
        console.log('Imported Records:', newRecords);
      } else {
        alert('No valid records found.');
      }
    };

    reader.readAsText(file);
  };

return (
  <>
    <PageBreadCrumb pageTitle="Rent" />
    <ComponentCard title="Rent Records">
      <div className="flex items-center gap-4 mb-4">
        <Link
          href="/master/rent/create"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add
        </Link>

        <label
          htmlFor="csvImport"
          className="cursor-pointer rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Import CSV
        </label>
        <input
          id="csvImport"
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
          className="hidden"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left font-medium text-gray-700">S.No</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">State</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">City</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Warehouse Code</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Warehouse Name</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Operation Region</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Sales Region</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Address1</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Contact Person</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Contact Number</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Total Area (sq.ft)</th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">Validity Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {paginatedData.map((record) => (
              <tr key={record.sno}>
                <td className="px-4 py-2">{record.sno}</td>
                <td className="px-4 py-2">{record.state}</td>
                <td className="px-4 py-2">{record.city}</td>
                <td className="px-4 py-2">{record.warehouseCode}</td>
                <td className="px-4 py-2">{record.warehouseName}</td>
                <td className="px-4 py-2">{record.operationRegion}</td>
                <td className="px-4 py-2">{record.salesRegion}</td>
                <td className="px-4 py-2">{record.address1}</td>
                <td className="px-4 py-2">{record.contactPerson}</td>
                <td className="px-4 py-2">{record.contactNumber}</td>
                <td className="px-4 py-2">{record.area}</td>
                <td className="px-4 py-2">{record.validityDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page: number) => setCurrentPage(page)}
      />
    </ComponentCard>
  </>
);
}
