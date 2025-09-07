'use client';
import Link from 'next/link';
import { useState } from 'react';

interface OpexRecord {
  sno: number;
  opexCode: string;
  category: string;
  itemCode: string;
  itemDescription: string;
  uom: string;
  standardRate: string;
  specification: string;
  discountApplicable: boolean;
  isMandatory: boolean;
}

const dummyOpexData: OpexRecord[] = [
  {
    sno: 1,
    opexCode: 'OPEX001',
    category: 'IT',
    itemCode: 'IT-001',
    itemDescription: 'Cloud Subscription',
    uom: 'Monthly',
    standardRate: '5000',
    specification: 'AWS Cloud',
    discountApplicable: true,
    isMandatory: false,
  },
  {
    sno: 2,
    opexCode: 'OPEX002',
    category: 'Admin',
    itemCode: 'ADM-002',
    itemDescription: 'Cleaning Services',
    uom: 'Service',
    standardRate: '2000',
    specification: 'Weekly',
    discountApplicable: false,
    isMandatory: true,
  },
  // Add more if needed
];

export default function OpexTable() {
  const [opexData, setOpexData] = useState<OpexRecord[]>(dummyOpexData);

  const handleImport = () => {
    alert('CSV import logic goes here');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Opex Master</h1>
        <div className="flex gap-2">
          <button
            onClick={handleImport}
            className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Import
          </button>
          <Link href="/master/opex/create">
            <button className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              Add
            </button>
          </Link>
        </div>
      </div>

      <table className="w-full border-collapse border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">S.No</th>
            <th className="border px-2 py-1">Opex Code</th>
            <th className="border px-2 py-1">Category</th>
            <th className="border px-2 py-1">Item Code</th>
            <th className="border px-2 py-1">Item Description</th>
            <th className="border px-2 py-1">UOM</th>
            <th className="border px-2 py-1">Standard Rate</th>
            <th className="border px-2 py-1">Specification</th>
            <th className="border px-2 py-1">Discount Applicable</th>
            <th className="border px-2 py-1">Is Mandatory</th>
          </tr>
        </thead>
        <tbody>
          {opexData.map((record) => (
            <tr key={record.sno}>
              <td className="border px-2 py-1">{record.sno}</td>
              <td className="border px-2 py-1">{record.opexCode}</td>
              <td className="border px-2 py-1">{record.category}</td>
              <td className="border px-2 py-1">{record.itemCode}</td>
              <td className="border px-2 py-1">{record.itemDescription}</td>
              <td className="border px-2 py-1">{record.uom}</td>
              <td className="border px-2 py-1">{record.standardRate}</td>
              <td className="border px-2 py-1">{record.specification}</td>
              <td className="border px-2 py-1">
                {record.discountApplicable ? 'Yes' : 'No'}
              </td>
              <td className="border px-2 py-1">
                {record.isMandatory ? 'Yes' : 'No'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
