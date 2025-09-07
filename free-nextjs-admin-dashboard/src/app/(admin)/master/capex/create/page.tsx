"use client";

import React from "react";
import PageBreadCrumb from "@/components/common/PageBreadCrumb"; 
import CapexForm from "@/components/master/CapexForm";

export default function CreateCapexPage() {
  return (
    <div className="p-4">
      <PageBreadCrumb pageTitle="Capex" />
      <CapexForm />
    </div>
  );
}
