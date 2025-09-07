'use client';

import { useState } from 'react';
import Link from 'next/link';
import ComponentCard from '@/components/common/ComponentCard';
import Pagination from '@/components/tables/Pagination';

const OpexTable = () => {
  const recordsPerPage = 5;

  const exampleData = [
    { sno: 1, opexCode: 'OPX001', category: 'IT', itemCode: 'IT001', itemDesc: 'Cloud Server', uom: 'Unit', standardRate: 10000, discountApplicable: 'Yes', isMandatory: 'No' },
    { sno: 2, opexCode: 'OPX002', category: 'Maintenance', itemCode: 'MT001', itemDesc: 'AC Repair', uom: 'Job', standardRate: 3000, discountApplicable: 'No', isMandatory: 'Yes' },
    { sno: 3, opexCode: 'OPX003', category: 'Office', itemCode: 'OF001', itemDesc: 'Stationery', uom: 'Pack', standardRate: 500, discountApplicable: 'Yes', isMandatory: 'No' },
    { sno: 4, opexCode: 'OPX004', category: 'Security', itemCode: 'SC001', itemDesc: 'CCTV Maintenance', uom: 'Service', standardRate: 1500, discountApplicable: 'No', isMandatory: 'Yes' },
    { sno: 5, opexCode: 'OPX005', category: 'IT', itemCode: 'IT002', itemDesc: 'Email Hosting', uom: 'Year', standardRate: 1200, discountApplicable: 'Yes', isMandatory: 'Yes' },
    { sno: 6, opexCode: 'OPX006', category: 'Cleaning', itemCode: 'CL001', itemDesc: 'Cleaning Services', uom: 'Month', standardRate: 4000, discountApplicable: 'No', isMandatory: 'Yes' },
    { sno: 7, opexCode: 'OPX007', category: 'Transport', itemCode: 'TR001', itemDesc: 'Vehicle Fuel', uom: 'Litre', standardRate: 100, discountApplicable: 'No', isMandatory: 'No' },
    { sno: 8, opexCode: 'OPX008', category: 'Utilities', itemCode: 'UT001', itemDesc: 'Electricity Bill', uom: 'Month', standardRate: 8000, discountApplicable: 'No', isMandatory: 'Yes' },
    { sno: 9, opexCode: 'OPX009', category: 'Communication', itemCode: 'CM001', itemDesc: 'Internet Charges', uom: 'Month', standardRate: 1500, discountApplicable: 'Yes', isMandatory: 'Yes' },
    { sno: 10, opexCode: 'OPX010', category: 'HR', itemCode: 'HR001', itemDesc: 'Recruitment Ads', uom: 'Campaign', standardRate: 2500, discountApplicable: 'Yes', isMandatory: 'No' },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(exampleData.length / recordsPerPage);
  const paginatedData = exampleData.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  return (
    <ComponentCard title="Opex Records">
      <div className="flex justify-end mb-4 space-x-2">
        <Link href="/master/opex/create">
          <button className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            + Add
          </button>
        </Link>
        <button className="cursor-pointer rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
          Import
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="table-auto w-full text-sm border border-gray-200">
          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="px-4 py-2 border">S.no</th>
              <th className="px-4 py-2 border">Opex Code</th>
              <th className="px-4 py-2 border">Category</th>
              <th className="px-4 py-2 border">Item Code</th>
              <th className="px-4 py-2 border">Item Description</th>
              <th className="px-4 py-2 border">UOM</th>
              <th className="px-4 py-2 border">Standard Rate</th>
              <th className="px-4 py-2 border">Discount Applicable</th>
              <th className="px-4 py-2 border">Is Mandatory?</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{item.sno}</td>
                <td className="px-4 py-2 border">{item.opexCode}</td>
                <td className="px-4 py-2 border">{item.category}</td>
                <td className="px-4 py-2 border">{item.itemCode}</td>
                <td className="px-4 py-2 border">{item.itemDesc}</td>
                <td className="px-4 py-2 border">{item.uom}</td>
                <td className="px-4 py-2 border">{item.standardRate}</td>
                <td className="px-4 py-2 border">{item.discountApplicable}</td>
                <td className="px-4 py-2 border">{item.isMandatory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </ComponentCard>
  );
};

export default OpexTable;
