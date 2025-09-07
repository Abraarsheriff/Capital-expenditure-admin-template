"use client";
import { useState } from "react";
import Link from "next/link";
import ComponentCard from "@/components/common/ComponentCard";
import Pagination from "@/components/tables/Pagination";

interface CapexRecord {
  sno: number;
  capexCode: string;
  category: string;
  itemCode: string;
  itemDescription: string;
  maintenanceApplicable: boolean;
  vendor: string;
  isMandatory: boolean;
}

const dummyData: CapexRecord[] = [
  {
    sno: 1,
    capexCode: "CAPEX001",
    category: "IT",
    itemCode: "IT-1001",
    itemDescription: "Laptop Upgrade",
    maintenanceApplicable: true,
    vendor: "Dell",
    isMandatory: true,
  },
  {
    sno: 2,
    capexCode: "CAPEX002",
    category: "Operations",
    itemCode: "OP-2002",
    itemDescription: "Printer Maintenance",
    maintenanceApplicable: false,
    vendor: "HP",
    isMandatory: false,
  },
  {
    sno: 3,
    capexCode: "CAPEX003",
    category: "Infrastructure",
    itemCode: "INF-3003",
    itemDescription: "Air Conditioning",
    maintenanceApplicable: true,
    vendor: "Samsung",
    isMandatory: true,
  },
  {
    sno: 4,
    capexCode: "CAPEX004",
    category: "Security",
    itemCode: "SEC-4004",
    itemDescription: "CCTV Installation",
    maintenanceApplicable: false,
    vendor: "Hikvision",
    isMandatory: true,
  },
  {
    sno: 5,
    capexCode: "CAPEX005",
    category: "Admin",
    itemCode: "ADM-5005",
    itemDescription: "Office Chairs",
    maintenanceApplicable: false,
    vendor: "Godrej",
    isMandatory: false,
  },
  {
    sno: 6,
    capexCode: "CAPEX006",
    category: "Finance",
    itemCode: "FIN-6006",
    itemDescription: "Accounting Software",
    maintenanceApplicable: true,
    vendor: "Tally",
    isMandatory: true,
  },
  {
    sno: 7,
    capexCode: "CAPEX007",
    category: "Marketing",
    itemCode: "MKT-7007",
    itemDescription: "Banner Printing",
    maintenanceApplicable: false,
    vendor: "Printo",
    isMandatory: false,
  },
  {
    sno: 8,
    capexCode: "CAPEX008",
    category: "HR",
    itemCode: "HR-8008",
    itemDescription: "Recruitment Portal",
    maintenanceApplicable: true,
    vendor: "Naukri",
    isMandatory: true,
  },
  {
    sno: 9,
    capexCode: "CAPEX009",
    category: "IT",
    itemCode: "IT-9009",
    itemDescription: "Server Upgrade",
    maintenanceApplicable: true,
    vendor: "Lenovo",
    isMandatory: true,
  },
  {
    sno: 10,
    capexCode: "CAPEX010",
    category: "Logistics",
    itemCode: "LOG-1010",
    itemDescription: "Delivery Van",
    maintenanceApplicable: true,
    vendor: "Tata Motors",
    isMandatory: true,
  },
];

export default function CapexTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const totalPages = Math.ceil(dummyData.length / pageSize);
  const paginatedData = dummyData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      const rows = text.trim().split("\n");
      const headers = rows[0].split(",").map((h) => h.trim());

      const expectedHeaders = [
        "sno",
        "capexCode",
        "category",
        "itemCode",
        "itemDescription",
        "maintenanceApplicable",
        "vendor",
        "isMandatory",
      ];

      const isValidHeaders = expectedHeaders.every(
        (header, index) => header === headers[index]
      );

      if (!isValidHeaders) {
        alert("CSV headers do not match the required format.");
        return;
      }

      const newRecords: CapexRecord[] = [];

      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i].split(",").map((col) => col.trim());

        if (cols.length !== 8) continue;

        const record: CapexRecord = {
          sno: Number(cols[0]),
          capexCode: cols[1],
          category: cols[2],
          itemCode: cols[3],
          itemDescription: cols[4],
          maintenanceApplicable:
            cols[5].toLowerCase() === "true" ||
            cols[5].toLowerCase() === "yes",
          vendor: cols[6],
          isMandatory:
            cols[7].toLowerCase() === "true" ||
            cols[7].toLowerCase() === "yes",
        };

        if (!record.capexCode || !record.itemCode || !record.vendor) {
          alert(`Row ${i + 1} is missing required fields.`);
          return;
        }

        newRecords.push(record);
      }

      if (newRecords.length > 0) {
        alert(`Successfully imported ${newRecords.length} records.`);
        console.log("Imported Records:", newRecords);
      } else {
        alert("No valid records found.");
      }
    };

    reader.readAsText(file);
  };

  return (
    <ComponentCard title="Capex Records">
      <div className="flex items-center gap-4 mb-4">
        <Link
          href="/master/capex/create"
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
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                S.No
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Capex Code
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Category
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Item Code
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Item Description
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Maintenance Applicable
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Vendor
              </th>
              <th className="px-4 py-2 text-left font-medium text-gray-700">
                Is Mandatory
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {paginatedData.map((record) => (
              <tr key={record.sno}>
                <td className="px-4 py-2">{record.sno}</td>
                <td className="px-4 py-2">{record.capexCode}</td>
                <td className="px-4 py-2">{record.category}</td>
                <td className="px-4 py-2">{record.itemCode}</td>
                <td className="px-4 py-2">{record.itemDescription}</td>
                <td className="px-4 py-2">
                  {record.maintenanceApplicable ? "Yes" : "No"}
                </td>
                <td className="px-4 py-2">{record.vendor}</td>
                <td className="px-4 py-2">
                  {record.isMandatory ? "Yes" : "No"}
                </td>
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
  );
}