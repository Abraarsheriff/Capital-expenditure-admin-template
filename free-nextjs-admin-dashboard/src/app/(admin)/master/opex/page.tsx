import React from "react";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";
import OpexTable from "@/components/master/OpexTable";

export default function OpexListPage() {
  return (
    <>
      <PageBreadCrumb pageTitle="Opex" />
      <div className="space-y-6">
        <OpexTable />
      </div>
    </>
  );
}
