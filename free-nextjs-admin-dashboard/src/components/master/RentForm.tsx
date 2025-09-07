'use client';

import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaCalendarAlt } from 'react-icons/fa'; // For the calendar icon
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
const breadcrumbs = [
  { label: 'Master', path: '/master' },
  { label: 'Rent', path: '/master/rent' },
  { label: 'Create', path: '/master/rent/create' }
];

// Simple Label component to match the styling from capexform.tsx
const Label = ({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
    {children}
  </label>
);

// Input Field styling based on capexform.tsx
const InputField = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={`h-11 w-full rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm dark:bg-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${className}`}
      {...props}
    />
  )
);
InputField.displayName = 'InputField';

// Select Field styling
const SelectField = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={`h-11 w-full rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2.5 text-sm dark:bg-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </select>
  )
);
SelectField.displayName = 'SelectField';

// Text Area styling based on capexform.tsx
const TextAreaField = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, rows = 4, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      className={`w-full rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm dark:bg-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${className}`}
      {...props}
    />
  )
);
TextAreaField.displayName = 'TextAreaField';

// Example Data (can remain outside or be moved inside if preferred)
const stateOptions = ['Tamil Nadu', 'Karnataka']; // Added Karnataka for example
const cityOptionsMap: Record<string, string[]> = {
  'Tamil Nadu': ['Chennai', 'Coimbatore'],
  'Karnataka': ['Bengaluru', 'Mysuru'], // Added cities for Karnataka
};
const warehouseCodeMap: Record<string, { code: string; name: string }[]> = {
  Chennai: [
    { code: 'WH-CHE-001', name: 'Chennai Central Warehouse' },
    { code: 'WH-CHE-002', name: 'Chennai South Warehouse' },
    { code: 'WH-CHE-004', name: 'Chennai Satellite Store' }, // Added from previous data
  ],
  Coimbatore: [
    { code: 'WH-CBE-001', name: 'Coimbatore East Depot' },
  ],
  Bengaluru: [
    { code: 'WH-BLR-001', name: 'Bengaluru North Hub' },
  ],
};


export default function App() {
  const { register, handleSubmit, control, watch, reset, setValue, formState: { errors } } = useForm({
    defaultValues: {
      startDate: new Date(),
      validityDate: new Date(),
      state: '',
      city: '',
      operationRegion: '',
      salesRegion: '',
      warehouseCode: '',
      warehouseName: '',
      address1: '',
      address2: '',
      address3: '',
      contactPerson: '',
      contactNumber: '',
      totalArea: '',
      securityDeposit: '',
      maintenance: '',
      carpetArea: '',
      builtUpArea: '',
      gradeARent: '',
      gradeBRent: '',
      gradeCRent: '',
      remarks: '',
      discountApplicable: 'no',
      discountPercentage: '',
      isMandatory: 'no',
    }
  });

  // Moved useState declarations inside the functional component
  const [activeTab, setActiveTab] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [selectedState, setSelectedState] = useState('');
  const [filteredCities, setFilteredCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [filteredWarehouses, setFilteredWarehouses] = useState<{ code: string; name: string }[]>([]);

  // Watch fields for dynamic behavior
  const watchedState = watch('state'); // Using a different name to avoid conflict with local state
  const watchedCity = watch('city'); // Using a different name
  const watchedWarehouseCode = watch('warehouseCode'); // Using a different name
  const isDiscountApplicable = watch('discountApplicable') === 'yes';

  // Moved handler functions inside the functional component
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value;
    setSelectedState(state);
    setFilteredCities(cityOptionsMap[state] || []);
    // Reset city and warehouse when state changes
    setValue('city', '');
    setValue('warehouseCode', '');
    setValue('warehouseName', '');
    setSelectedCity('');
    setFilteredWarehouses([]);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    setSelectedCity(city);
    setFilteredWarehouses(warehouseCodeMap[city] || []);
    // Reset warehouse when city changes
    setValue('warehouseCode', '');
    setValue('warehouseName', '');
  };

  const handleWarehouseCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const code = e.target.value;
    const selectedWarehouse = filteredWarehouses.find(w => w.code === code);
    if (selectedWarehouse) {
      setValue('warehouseCode', code);
      setValue('warehouseName', selectedWarehouse.name);
    } else {
      setValue('warehouseCode', '');
      setValue('warehouseName', '');
    }
  };

  // Ensure form state is updated when local state changes for dropdowns
  useEffect(() => {
    setValue('state', selectedState);
  }, [selectedState, setValue]);

  useEffect(() => {
    setValue('city', selectedCity);
  }, [selectedCity, setValue]);

  const onSubmit = (data: any) => {
    console.log("Form submitted successfully!", { ...data, files });
    alert("Form submitted successfully!"); // Mimic alert from capexform
    reset(); // Reset form after submission
    setFiles([]); // Clear files after submission
    setActiveTab(0); // Go back to the first tab
    setSelectedState(''); // Reset local state for dropdowns
    setSelectedCity('');
    setFilteredCities([]);
    setFilteredWarehouses([]);
  };

  const onSave = () => {
    console.log("Draft saved!");
    alert("Draft saved!"); // Mimic alert from capexform
    reset(); // Reset form after saving
    setFiles([]); // Clear files after saving
    setActiveTab(0); // Go back to the first tab
    setSelectedState(''); // Reset local state for dropdowns
    setSelectedCity('');
    setFilteredCities([]);
    setFilteredWarehouses([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles !== null) {
      setFiles((prev) => [...prev, ...Array.from(selectedFiles)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const goToNext = () => {
    if (activeTab < 2) setActiveTab((prev) => prev + 1);
  };

  const goToPrevious = () => {
    if (activeTab > 0) setActiveTab((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      {/* ComponentCard like styling */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 w-full max-w-4xl">
        {/* Breadcrumbs (reverted to pageTitle prop) */}
        <PageBreadcrumb pageTitle="Rent" />

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700 mb-6">
          {['General', 'Cost Info', 'Setup'].map((tab, index) => (
            <button
              type="button"
              key={index}
              className={`pb-2 px-4 font-medium capitalize transition-colors duration-200 ${
                activeTab === index
                  ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-300'
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* General Tab */}
          {activeTab === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Controller
                name="startDate"
                control={control}
                rules={{ required: "Start date is required" }}
                render={({ field }) => (
                  <div className="relative w-full">
                    <Label htmlFor="startDate">Start Date</Label>
                    <DatePicker
                      id="startDate"
                      selected={field.value}
                      onChange={(date: Date | null) => field.onChange(date)}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="Select start date"
                      className="h-11 w-full rounded-lg border border-gray-300 dark:border-gray-700 pl-10 pr-4 py-2 text-sm dark:bg-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                      calendarClassName="!bg-white dark:!bg-gray-800"
                      popperPlacement="bottom-start"
                      showPopperArrow={false}
                    />
                    <FaCalendarAlt className="absolute left-3 top-[38px] text-gray-500 pointer-events-none" />
                    {errors.startDate && <p className="text-sm text-red-500 mt-1">{errors.startDate.message}</p>}
                  </div>
                )}
              />
              <div>
                <Label htmlFor="state">State</Label>
                <SelectField
                  id="state"
                  {...register('state', { required: 'State is required' })}
                  value={watchedState} // Use watched value for controlled component
                  onChange={handleStateChange}
                >
                  <option value="">Select State</option>
                  {stateOptions.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </SelectField>
                {errors.state && <p className="text-sm text-red-500 mt-1">{errors.state.message}</p>}
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <SelectField
                  id="city"
                  {...register('city', { required: 'City is required' })}
                  value={watchedCity} // Use watched value
                  onChange={handleCityChange}
                  disabled={!watchedState}
                >
                  <option value="">Select City</option>
                  {filteredCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </SelectField>
                {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city.message}</p>}
              </div>
              <div>
                <Label htmlFor="warehouseCode">Warehouse Code</Label>
                <SelectField
                  id="warehouseCode"
                  {...register('warehouseCode', { required: 'Warehouse Code is required' })}
                  value={watchedWarehouseCode} // Use watched value
                  onChange={handleWarehouseCodeChange}
                  disabled={!watchedCity}
                >
                  <option value="">Select Warehouse Code</option>
                  {filteredWarehouses.map(({ code }) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </SelectField>
                {errors.warehouseCode && <p className="text-sm text-red-500 mt-1">{errors.warehouseCode.message}</p>}
              </div>
              <div>
                <Label htmlFor="warehouseName">Warehouse Name</Label>
                <InputField id="warehouseName" {...register('warehouseName')} placeholder="Warehouse Name" readOnly />
              </div>
              <div>
                <Label htmlFor="operationRegion">Operation Region</Label>
                <InputField id="operationRegion" {...register('operationRegion')} placeholder="Operation Region" />
              </div>
              <div>
                <Label htmlFor="salesRegion">Sales Region</Label>
                <InputField id="salesRegion" {...register('salesRegion')} placeholder="Sales Region" />
              </div>

              <div>
                <Label htmlFor="address1">Address 1 <span className="text-red-500">*</span></Label>
                <InputField id="address1" {...register('address1', { required: "Address 1 is required" })} placeholder="Address 1" />
                {errors.address1 && <p className="text-sm text-red-500 mt-1">{errors.address1.message}</p>}
              </div>
              <div>
                <Label htmlFor="address2">Address 2</Label>
                <InputField id="address2" {...register('address2')} placeholder="Address 2" />
              </div>
              <div>
                <Label htmlFor="address3">Address 3</Label>
                <InputField id="address3" {...register('address3')} placeholder="Address 3" />
              </div>
              <div className="col-span-full text-md font-semibold text-gray-800 dark:text-gray-200 mt-4">Contact Details</div>
              <div>
                <Label htmlFor="contactPerson">Contact Person</Label>
                <InputField id="contactPerson" {...register('contactPerson')} placeholder="Contact Person" />
              </div>
              <div>
                <Label htmlFor="contactNumber">Contact Number</Label>
                <InputField id="contactNumber" {...register('contactNumber')} placeholder="Contact Number" type="tel" />
              </div>
              <div>
                <Label htmlFor="totalArea">Total Area (sq.ft)</Label>
                <InputField id="totalArea" {...register('totalArea', { valueAsNumber: true })} placeholder="Total Area (sq.ft)" type="number" />
              </div>
            </div>
          )}

          {/* Cost Info Tab */}
          {activeTab === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="securityDeposit">Security Deposit (months)</Label>
                <InputField id="securityDeposit" {...register('securityDeposit', { valueAsNumber: true })} placeholder="Security Deposit (months)" type="number" />
              </div>
              <div>
                <Label htmlFor="maintenance">Maintenance (per sq.ft)</Label>
                <InputField id="maintenance" {...register('maintenance')} placeholder="Maintenance (per sq.ft)" />
              </div>
              <div>
                <Label htmlFor="carpetArea">Carpet Area (sq.ft)</Label>
                <InputField id="carpetArea" {...register('carpetArea', { valueAsNumber: true })} placeholder="Carpet Area (sq.ft)" type="number" />
              </div>
              <div>
                <Label htmlFor="builtUpArea">Built-up Area (sq.ft)</Label>
                <InputField id="builtUpArea" {...register('builtUpArea', { valueAsNumber: true })} placeholder="Built-up Area (sq.ft)" type="number" />
              </div>
              <Controller
                name="validityDate"
                control={control}
                rules={{ required: "Validity date is required" }}
                render={({ field }) => (
                  <div className="relative w-full">
                    <Label htmlFor="validityDate">Validity Date</Label>
                    <DatePicker
                      id="validityDate"
                      selected={field.value}
                      onChange={(date: Date | null) => field.onChange(date)}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="Select validity date"
                      className="h-11 w-full rounded-lg border border-gray-300 dark:border-gray-700 pl-10 pr-4 py-2 text-sm dark:bg-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                      calendarClassName="!bg-white dark:!bg-gray-800"
                      popperPlacement="bottom-start"
                      showPopperArrow={false}
                    />
                    <FaCalendarAlt className="absolute left-3 top-[38px] text-gray-500 pointer-events-none" />
                    {errors.validityDate && <p className="text-sm text-red-500 mt-1">{errors.validityDate.message}</p>}
                  </div>
                )}
              />
              <div className="col-span-full text-md font-semibold text-gray-800 dark:text-gray-200 mt-4">Grade Details</div>
              <div>
                <Label htmlFor="gradeARent">Grade A Rent</Label>
                <InputField id="gradeARent" {...register('gradeARent', { valueAsNumber: true })} placeholder="Grade A Rent" type="number" />
              </div>
              <div>
                <Label htmlFor="gradeBRent">Grade B Rent</Label>
                <InputField id="gradeBRent" {...register('gradeBRent', { valueAsNumber: true })} placeholder="Grade B Rent" type="number" />
              </div>
              <div>
                <Label htmlFor="gradeCRent">Grade C Rent</Label>
                <InputField id="gradeCRent" {...register('gradeCRent', { valueAsNumber: true })} placeholder="Grade C Rent" type="number" />
              </div>
              <div className="col-span-full">
                <Label htmlFor="remarks">Remarks</Label>
                <TextAreaField id="remarks" {...register('remarks')} placeholder="Remarks" rows={4} />
              </div>
            </div>
          )}

          {/* Setup Tab */}
          {activeTab === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="discountApplicable">Discount Applicable</Label>
                <SelectField
                  id="discountApplicable"
                  {...register('discountApplicable')}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </SelectField>
              </div>
              {isDiscountApplicable && (
                <div>
                  <Label htmlFor="discountPercentage">Discount Percentage</Label>
                  <InputField id="discountPercentage" {...register('discountPercentage', { valueAsNumber: true })} placeholder="Discount Percentage" type="number" />
                </div>
              )}
              <div>
                <Label htmlFor="isMandatory">Is Mandatory?</Label>
                <SelectField
                  id="isMandatory"
                  {...register('isMandatory')}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </SelectField>
              </div>
              <div className="col-span-full">
                <Label htmlFor="documentUpload">Document Upload</Label>
                <input
                  id="documentUpload"
                  type="file"
                  onChange={handleFileChange}
                  multiple
                  className="block w-full mt-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-800 dark:file:text-blue-200 dark:hover:file:bg-blue-700"
                />
                {files.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {files.map((file, idx) => (
                      <div
                        key={idx}
                        className="relative flex items-center px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-full hover:bg-blue-100 transition dark:bg-blue-800 dark:text-blue-200 dark:hover:bg-blue-700"
                      >
                        <span className="truncate max-w-[120px]">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="ml-2 text-red-500 hover:text-red-700 hover:scale-110 transition duration-200 dark:text-red-400 dark:hover:text-red-300"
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
            {activeTab > 0 && (
              <button
                type="button"
                onClick={goToPrevious}
                className="rounded-lg border border-gray-400 dark:border-gray-600 px-6 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                Previous
              </button>
            )}
            {activeTab < 2 ? (
              <button
                type="button"
                onClick={goToNext}
                className="ml-auto rounded-lg border border-blue-500 bg-blue-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors duration-200"
              >
                Next
              </button>
            ) : (
              <div className="flex space-x-4 ml-auto">
                <button
                  type="button"
                  onClick={onSave}
                  className="rounded-lg border border-gray-500 bg-gray-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  Save
                </button>
                <button
                  type="submit"
                  className="rounded-lg border border-green-500 bg-green-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 transition-colors duration-200"
                >
                  Submit
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}