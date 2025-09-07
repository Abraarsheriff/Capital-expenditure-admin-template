"use client";

import React from "react";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";
import OpexForm from "@/components/master/OpexForm";

export default function CreateOpexPage() {
  return (
    <div className="p-4">
      <PageBreadCrumb pageTitle="Opex" />
      <OpexForm />
    </div>
  );
}
