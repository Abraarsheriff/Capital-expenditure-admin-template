"use client";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import ReactDatePicker from "react-datepicker";
import { addDays } from "date-fns";
import { FaCalendarAlt } from 'react-icons/fa';
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import 'react-datepicker/dist/react-datepicker.css';

const capexOptions = [
  { value: "AXL-11SD", label: "AXL-11SD" },
  { value: "BTR-22XE", label: "BTR-22XE" },
  { value: "CPL-33QW", label: "CPL-33QW" },
];

const capexDetails = {
  "AXL-11SD": { category: "Machinery", itemCode: "MCH-001", description: "Heavy Duty Machine", uom: "Nos" },
  "BTR-22XE": { category: "Electronics", itemCode: "ELC-002", description: "Control Panel", uom: "Set" },
  "CPL-33QW": { category: "Furniture", itemCode: "FUR-003", description: "Office Desk", uom: "Piece" },
};

type CapexKey = keyof typeof capexDetails;
type VendorData = { vendor: string; reference: string; rate: string; remarks: string };

type CapexFormValues = {
  startDate: Date;
  capexCode: string;
  specification: string;
  assetLife: number;
  maintenance: string;
  amcPercent?: number;
  standardRate: number;
};

export default function CapexForm() {
  const [activeTab, setActiveTab] = useState<"general" | "cost info" | "setup">("general");
  const [details, setDetails] = useState({ category: "", itemCode: "", description: "", uom: "" });
  const [vendors, setVendors] = useState<VendorData[]>([{ vendor: "", reference: "", rate: "", remarks: "" }]);
  const [discountCapable, setDiscountCapable] = useState("No");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [isMandatory, setIsMandatory] = useState("No");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const {
    control,
    register,
    reset,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CapexFormValues>({
    defaultValues: {
      startDate: new Date(),
      capexCode: "",
      specification: "",
      assetLife: 0,
      maintenance: "No",
      amcPercent: undefined,
      standardRate: 0,
    },
  });

  const selectedCapex = watch("capexCode");
  const maintenance = watch("maintenance");

  useEffect(() => {
    if (selectedCapex && capexDetails[selectedCapex as CapexKey]) {
      setDetails(capexDetails[selectedCapex as CapexKey]);
    } else {
      setDetails({ category: "", itemCode: "", description: "", uom: "" });
    }
  }, [selectedCapex]);

  const onSubmit = (data: CapexFormValues) => {
    console.log("Form data:", data);
    console.log("Vendors:", vendors);
    console.log("Files:", uploadedFiles);
    console.log("Discount data:", { discountCapable, maxDiscount, isMandatory });
    alert("Form submitted successfully!");
  };

  const onSave = () => {
  alert("Draft saved!");
  reset();
};

  const addVendor = () => setVendors((prev) => [...prev, { vendor: "", reference: "", rate: "", remarks: "" }]);
  const updateVendor = (index: number, field: keyof VendorData, value: string) => {
    setVendors((prev) => prev.map((v, i) => (i === index ? { ...v, [field]: value } : v)));
  };

  const goToNext = () => {
    if (activeTab === "general") setActiveTab("cost info");
    else if (activeTab === "cost info") setActiveTab("setup");
  };
  const goToPrevious = () => {
    if (activeTab === "setup") setActiveTab("cost info");
    else if (activeTab === "cost info") setActiveTab("general");
  };

  return (
    <ComponentCard>
      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700 mb-6">
        {(["general", "cost info", "setup"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`pb-2 capitalize ${activeTab === tab ? "border-b-2 border-brand-500 text-brand-500" : "text-gray-500 dark:text-gray-400"}`}>
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* General Tab */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
  name="startDate"
  control={control}
  rules={{ required: "Start date is required" }}
  render={({ field }) => (
    <div className="relative w-full">
      <Label>Start Date</Label>
      <ReactDatePicker
        selected={field.value}
        onChange={(date: Date | null) => field.onChange(date)}
        dateFormat="dd/MM/yyyy"
        minDate={new Date()}
        placeholderText="Select start date"
        className="h-11 w-full rounded-lg border pl-10 pr-4 py-2 text-sm dark:bg-gray-900 dark:text-white"
        calendarClassName="!bg-white dark:!bg-gray-800"
        popperPlacement="bottom"
        showPopperArrow={false}
      />
      <FaCalendarAlt className="absolute left-3 top-[38px] text-gray-500 pointer-events-none" />
    </div>
  )}
/>


            <div>
              <Label>Capex Code <span className="text-red-500">*</span></Label>
              <select {...register("capexCode", { required: "Capex code is required" })}
                className="h-11 w-full rounded-lg border px-4 py-2 text-sm dark:bg-gray-900 dark:text-white">
                <option value="">Select Capex Code</option>
                {capexOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
              {errors.capexCode && <p className="text-sm text-error-500 mt-1">{errors.capexCode.message}</p>}
            </div>

            <div><Label>Category</Label><Input type="text" value={details.category} disabled /></div>
            <div><Label>Item Code</Label><Input type="text" value={details.itemCode} disabled /></div>
            <div><Label>Item Description</Label><Input type="text" value={details.description} disabled /></div>
            <div><Label>UOM</Label><Input type="text" value={details.uom} disabled /></div>
            <div className="md:col-span-2"><Label>Specification</Label><TextArea {...register("specification")} rows={4} /></div>
          </div>
        )}

        {/* Cost Info Tab */}
        {activeTab === "cost info" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Assets Life</Label>
                <Input type="number" {...register("assetLife", { required: "Assets life is required", min: { value: 0, message: "Cannot be negative" } })} />
                {errors.assetLife && <p className="text-sm text-error-500 mt-1">{errors.assetLife.message}</p>}
              </div>
              <div>
                <Label>Maintenance Applicable</Label>
                <select {...register("maintenance")} className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              {maintenance === "Yes" && (
                <div>
                  <Label>AMC Percentage <span className="text-red-500">*</span></Label>
                  <Input type="number" {...register("amcPercent", {
                    required: "AMC percentage required",
                    min: { value: 0, message: "Min 0" },
                    max: { value: 100, message: "Max 100" },
                  })} />
                  {errors.amcPercent && <p className="text-sm text-error-500 mt-1">{errors.amcPercent.message}</p>}
                </div>
              )}

              <div>
                <Label>Standard Rate</Label>
                <Input type="number" {...register("standardRate", { required: "Standard rate is required" })} />
                {errors.standardRate && <p className="text-sm text-error-500 mt-1">{errors.standardRate.message}</p>}
              </div>
            </div>

            {/* Vendors Section */}
            <div className="mt-8">
              <h4 className="text-md font-semibold mb-4">Vendors</h4>
              {vendors.map((vendor, idx) => (
                <div key={idx} className="border p-4 rounded-lg mb-4 relative">
                  {vendors.length > 1 && (
                    <button type="button" onClick={() => setVendors(vendors.filter((_, i) => i !== idx))}
                      className="absolute top-2 right-2 text-red-500 font-bold text-lg">×</button>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Vendor</Label>
                      <select value={vendor.vendor} onChange={(e) => updateVendor(idx, "vendor", e.target.value)}
                        className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                        <option value="">Select Vendor</option>
                        {capexOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                      </select>
                    </div>
                    <div><Label>Reference</Label><Input value={vendor.reference} onChange={e => updateVendor(idx, "reference", e.target.value)} /></div>
                    <div><Label>Rate</Label><Input type="number" value={vendor.rate} onChange={e => updateVendor(idx, "rate", e.target.value)} /></div>
                    <div><Label>Remarks</Label><Input value={vendor.remarks} onChange={e => updateVendor(idx, "remarks", e.target.value)} /></div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addVendor} className="mt-2 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">Add Vendor</button>
            </div>
          </>
        )}

        {/* Setup Tab */}
        {activeTab === "setup" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <Label>Is Mandatory?</Label>
              <select value={isMandatory} onChange={(e) => setIsMandatory(e.target.value)}
                className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                <option value="No">No</option><option value="Yes">Yes</option>
              </select>
            </div>
            <div>
              <Label>Discount Capable</Label>
              <select value={discountCapable} onChange={(e) => setDiscountCapable(e.target.value)}
                className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                <option value="No">No</option><option value="Yes">Yes</option>
              </select>
            </div>
            {discountCapable === "Yes" && (
              <div>
                <Label>Maximum Discount %</Label>
                <Input type="number" value={maxDiscount} onChange={(e) => setMaxDiscount(e.target.value)} />
              </div>
            )}

            <div>
              <Label>Document Upload</Label>
              <input
                type="file"
                multiple
                accept=".pdf,.png,.jpeg,.jpg,.csv,.xlsx,.xls,.doc,.docx"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    setUploadedFiles((prev) => [...prev, ...Array.from(files)]);
                  }
                }}
                className="block w-full mt-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100"
              />

              {uploadedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {uploadedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="relative flex items-center px-4 py-2 bg-brand-50 text-brand-700 text-sm font-medium rounded-full hover:bg-brand-100 transition"
                    >
                      <span className="truncate max-w-[120px]">{file.name}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setUploadedFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="ml-2 text-red-500 hover:text-red-700 hover:scale-110 transition duration-200"
                        title="Remove"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 8.586l4.95-4.95a1 1 0 111.414 1.414L11.414 10l4.95 4.95a1 1 0 01-1.414 1.414L10 11.414l-4.95 4.95a1 1 0 01-1.414-1.414L8.586 10l-4.95-4.95a1 1 0 011.414-1.414L10 8.586z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          {activeTab !== "general" && (
            <button type="button" onClick={goToPrevious} className="rounded-lg border border-gray-400 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Previous</button>
          )}
          {activeTab !== "setup" ? (
            <button type="button" onClick={goToNext} className="ml-auto rounded-lg border border-blue-500 bg-blue-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-600">Next</button>
          ) : (
            <div className="flex space-x-4 ml-auto">
              <button type="button" onClick={onSave} className="rounded-lg border border-brand-500 bg-brand-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save</button>
              <button type="submit" className="rounded-lg border border-green-500 bg-green-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-green-600">Submit</button>
            </div>
          )}
        </div>
      </form>
    </ComponentCard>
  );
}
