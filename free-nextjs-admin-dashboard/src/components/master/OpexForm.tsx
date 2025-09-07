"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";

type OpexFormValues = {
  opexCode: string;
  category: string;
  itemCode: string;
  itemDesc: string;
  uom: string;
  specification: string;
  standardRate: number;
};

const opexOptions = [
  {
    code: "OPEX001",
    category: "Electrical",
    itemCode: "ELEC-1001",
    itemDesc: "LED Light Fixture",
    uom: "Nos"
  },
  {
    code: "OPEX002",
    category: "Mechanical",
    itemCode: "MECH-2002",
    itemDesc: "Pump Assembly",
    uom: "Set"
  },
  {
    code: "OPEX003",
    category: "Civil",
    itemCode: "CIVIL-3003",
    itemDesc: "Cement Bag",
    uom: "Bag"
  }
];

export default function OpexForm() {
  const [activeTab, setActiveTab] = useState<"general" | "setup">("general");
  const [discountApplicable, setDiscountApplicable] = useState("No");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [isMandatory, setIsMandatory] = useState("No");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const {
    register,
    setValue,
    reset,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<OpexFormValues>({
    defaultValues: {
      opexCode: "",
      category: "",
      itemCode: "",
      itemDesc: "",
      uom: "",
      specification: "",
      standardRate: 0,
    },
  });

  const selectedOpexCode = watch("opexCode");

  const handleOpexChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = opexOptions.find((item) => item.code === e.target.value);
    setValue("opexCode", selected?.code || "");
    setValue("category", selected?.category || "");
    setValue("itemCode", selected?.itemCode || "");
    setValue("itemDesc", selected?.itemDesc || "");
    setValue("uom", selected?.uom || "");
  };

  const onSubmit = (data: OpexFormValues) => {
    console.log("Form submitted:", data);
    console.log("Discount info:", { discountApplicable, maxDiscount, isMandatory });
    console.log("Uploaded files:", uploadedFiles);
    alert("Form submitted!");
  };

  const onSave = () => {
    alert("Draft saved!");
    reset();
  };

  const goToNext = () => {
    if (activeTab === "general") setActiveTab("setup");
  };

  const goToPrevious = () => {
    if (activeTab === "setup") setActiveTab("general");
  };

  return (
    <ComponentCard>
      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700 mb-6">
        {(["general", "setup"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 capitalize ${activeTab === tab
              ? "border-b-2 border-brand-500 text-brand-500"
              : "text-gray-500 dark:text-gray-400"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* General Tab */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label>Opex Code <span className="text-red-500">*</span></Label>
              <select
                {...register("opexCode", { required: "Opex code is required" })}
                onChange={handleOpexChange}
                className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm"
              >
                <option value="">Select Opex Code</option>
                {opexOptions.map((item) => (
                  <option key={item.code} value={item.code}>{item.code}</option>
                ))}
              </select>
              {errors.opexCode && <p className="text-sm text-error-500 mt-1">{errors.opexCode.message}</p>}
            </div>

            <div>
              <Label>Category</Label>
              <Input {...register("category")} readOnly disabled />
            </div>
            <div>
              <Label>Item Code</Label>
              <Input {...register("itemCode")} readOnly disabled />
            </div>
            <div>
              <Label>Item Description</Label>
              <Input {...register("itemDesc")} readOnly disabled />
            </div>
            <div>
              <Label>UOM</Label>
              <Input {...register("uom")} readOnly disabled />
            </div>
            <div>
              <Label>Standard Rate</Label>
              <Input type="number" {...register("standardRate", { required: "Standard rate is required" })} />
              {errors.standardRate && <p className="text-sm text-error-500 mt-1">{errors.standardRate.message}</p>}
            </div>
            <div className="md:col-span-2">
              <Label>Specification</Label>
              <TextArea {...register("specification")} rows={4} />
            </div>
          </div>
        )}

        {/* Setup Tab */}
        {activeTab === "setup" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label>Is Mandatory?</Label>
              <select value={isMandatory} onChange={(e) => setIsMandatory(e.target.value)}
                className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
            <div>
              <Label>Discount Applicable</Label>
              <select value={discountApplicable} onChange={(e) => setDiscountApplicable(e.target.value)}
                className="h-11 w-full rounded-lg border px-4 py-2.5 text-sm">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
            {discountApplicable === "Yes" && (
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

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {activeTab !== "general" && (
            <button
              type="button"
              onClick={goToPrevious}
              className="rounded-lg border border-gray-400 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Previous
            </button>
          )}
          {activeTab !== "setup" ? (
            <button
              type="button"
              onClick={goToNext}
              className="ml-auto rounded-lg border border-blue-500 bg-blue-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
            >
              Next
            </button>
          ) : (
            <div className="flex space-x-4 ml-auto">
              <button
                type="button"
                onClick={onSave}
                className="rounded-lg border border-brand-500 bg-brand-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
              >
                Save
              </button>
              <button
                type="submit"
                className="rounded-lg border border-green-500 bg-green-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-green-600"
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </form>
    </ComponentCard>
  );
}
