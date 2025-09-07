import React from "react";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";
import CapexTable from "@/components/master/CapexTable";

export default function CapexListPage() {
  return (
    <>
      <PageBreadCrumb pageTitle="Capex" />
      <div className="space-y-6">
        <CapexTable />
      </div>
    </>
  );
}
