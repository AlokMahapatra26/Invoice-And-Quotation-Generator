"use client";

import React from "react";
import { InvoiceData, InvoiceItem } from "../types";
import { Plus, Trash2, Upload, X, Calendar, Hash, DollarSign, User, MapPin, FileText, Settings } from "lucide-react";

interface InvoiceFormProps {
    data: InvoiceData;
    onChange: (data: InvoiceData) => void;
}

export default function InvoiceForm({ data, onChange }: InvoiceFormProps) {
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value });
    };

    const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
        const newItems = data.items.map((item) => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        onChange({ ...data, items: newItems });
    };

    const addItem = () => {
        const newItem: InvoiceItem = {
            id: Math.random().toString(36).substr(2, 9),
            description: "",
            quantity: 1,
            price: 0,
        };
        onChange({ ...data, items: [...data.items, newItem] });
    };

    const removeItem = (id: string) => {
        onChange({ ...data, items: data.items.filter((item) => item.id !== id) });
    };

    return (
        <div className="space-y-8">
            {/* Top Section: Logo & Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Logo */}
                <div className="md:col-span-3">
                    <label className="label">Logo</label>
                    <div className="flex items-start gap-3">
                        {data.logo ? (
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 group shadow-sm">
                                <img src={data.logo} alt="Logo" className="w-full h-full object-cover" />
                                <button
                                    onClick={() => onChange({ ...data, logo: null })}
                                    className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-[2px]"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ) : (
                            <label className="w-20 h-20 flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all group">
                                <Upload size={16} className="text-gray-400 group-hover:text-blue-500 mb-1" />
                                <span className="text-[9px] text-gray-400 group-hover:text-blue-500 font-medium">Upload</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => onChange({ ...data, logo: reader.result as string });
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                            </label>
                        )}
                    </div>
                </div>

                {/* Invoice Details */}
                <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div className="space-y-1.5">
                        <label className="label flex items-center gap-1.5">
                            <Hash size={11} /> Number
                        </label>
                        <input
                            type="text"
                            name="invoiceNumber"
                            value={data.invoiceNumber}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="#001"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="label flex items-center gap-1.5">
                            <DollarSign size={11} /> Currency
                        </label>
                        <select
                            name="currency"
                            value={data.currency}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="₹">INR (₹)</option>
                            <option value="$">USD ($)</option>
                            <option value="€">EUR (€)</option>
                            <option value="£">GBP (£)</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="label flex items-center gap-1.5">
                            <Calendar size={11} /> Date
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={data.date}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center mb-1.5">
                            <label className="label flex items-center gap-1.5 mb-0">
                                <Calendar size={11} /> Due
                            </label>
                            {data.dueDate && (
                                <button
                                    onClick={() => onChange({ ...data, dueDate: "" })}
                                    className="text-[10px] text-red-500 hover:text-red-600 font-medium px-1.5 py-0.5 rounded hover:bg-red-50 transition-colors"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                        <input
                            type="date"
                            name="dueDate"
                            value={data.dueDate}
                            onChange={handleChange}
                            className="input-field"
                        />
                    </div>
                </div>
            </div>

            {/* Settings Bar */}
            <div className="flex flex-wrap items-center gap-6 p-4 bg-gray-50/80 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-white rounded-md border border-gray-200 shadow-sm">
                        <Settings size={14} className="text-gray-500" />
                    </div>
                    <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Settings</span>
                </div>

                <div className="h-6 w-px bg-gray-200 hidden sm:block" />

                <div className="flex items-center gap-3">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            id="enableQuantity"
                            checked={data.enableQuantity}
                            onChange={(e) => onChange({ ...data, enableQuantity: e.target.checked })}
                            className="peer h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                        />
                        <label htmlFor="enableQuantity" className="ml-2 text-sm font-medium text-gray-700 select-none cursor-pointer">
                            Enable Quantity
                        </label>
                    </div>
                </div>

                <div className="h-6 w-px bg-gray-200 hidden sm:block" />

                <div className="flex items-center gap-3">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            id="enablePartialPayment"
                            checked={data.enablePartialPayment || false}
                            onChange={(e) => onChange({ ...data, enablePartialPayment: e.target.checked })}
                            className="peer h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                        />
                        <label htmlFor="enablePartialPayment" className="ml-2 text-sm font-medium text-gray-700 select-none cursor-pointer">
                            Partial Payment
                        </label>
                    </div>
                    {data.enablePartialPayment && (
                        <div className="relative w-32 animate-in fade-in slide-in-from-left-2 duration-200">
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.partialAmount || 0}
                                onChange={(e) => onChange({ ...data, partialAmount: parseFloat(e.target.value) || 0 })}
                                className="input-field py-1.5 pl-7"
                                placeholder="Amount"
                            />
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">{data.currency}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-6 ml-auto flex-wrap">
                    <div className="flex items-center gap-3">
                        <label className="text-xs font-medium text-gray-500 whitespace-nowrap">Discount (%):</label>
                        <div className="relative w-24">
                            <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.1"
                                value={data.discountRate ?? 0}
                                onChange={(e) => onChange({ ...data, discountRate: parseFloat(e.target.value) || 0 })}
                                className="input-field py-1.5 text-right pr-7"
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">%</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <label className="text-xs font-medium text-gray-500 whitespace-nowrap">Tax Rate:</label>
                        <div className="relative w-24">
                            <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.1"
                                value={data.taxRate}
                                onChange={(e) => onChange({ ...data, taxRate: parseFloat(e.target.value) || 0 })}
                                className="input-field py-1.5 text-right pr-7"
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-100 w-full" />

            {/* From / To */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-gray-900">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                            <User size={14} />
                        </div>
                        <h3 className="text-sm font-semibold">From</h3>
                    </div>
                    <div className="space-y-3 pl-1">
                        <input
                            type="text"
                            name="senderName"
                            value={data.senderName}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Your Name / Business"
                        />
                        <input
                            type="email"
                            name="senderEmail"
                            value={data.senderEmail}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Email address"
                        />
                        <textarea
                            name="senderAddress"
                            value={data.senderAddress}
                            onChange={handleChange}
                            className="input-field min-h-[80px] resize-none"
                            placeholder="Business address..."
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-gray-900">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                            <User size={14} />
                        </div>
                        <h3 className="text-sm font-semibold">To</h3>
                    </div>
                    <div className="space-y-3 pl-1">
                        <input
                            type="text"
                            name="receiverName"
                            value={data.receiverName}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Client Name"
                        />
                        <input
                            type="email"
                            name="receiverEmail"
                            value={data.receiverEmail}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Client email"
                        />
                        <textarea
                            name="receiverAddress"
                            value={data.receiverAddress}
                            onChange={handleChange}
                            className="input-field min-h-[80px] resize-none"
                            placeholder="Client address..."
                        />
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-100 w-full" />

            {/* Items */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-900">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                            <FileText size={14} />
                        </div>
                        <h3 className="text-sm font-semibold">Items</h3>
                    </div>
                    <button
                        onClick={addItem}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                    >
                        <Plus size={14} /> Add Item
                    </button>
                </div>

                <div className="space-y-2">
                    {/* Header Row */}
                    <div className="grid grid-cols-12 gap-3 px-3 py-2 bg-gray-50/80 rounded-lg border border-gray-100 text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                        <div className={data.enableQuantity ? "col-span-6" : "col-span-8"}>Description</div>
                        {data.enableQuantity && <div className="col-span-2 text-right">Qty</div>}
                        <div className="col-span-3 text-right">Price</div>
                        <div className="col-span-1"></div>
                    </div>

                    <div className="space-y-2">
                        {data.items.map((item) => (
                            <div key={item.id} className="grid grid-cols-12 gap-3 items-start group">
                                <div className={data.enableQuantity ? "col-span-6" : "col-span-8"}>
                                    <input
                                        type="text"
                                        value={item.description}
                                        onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                                        className="input-field"
                                        placeholder="Item description"
                                    />
                                </div>
                                {data.enableQuantity && (
                                    <div className="col-span-2">
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(item.id, "quantity", parseInt(e.target.value) || 0)}
                                            className="input-field text-right"
                                        />
                                    </div>
                                )}
                                <div className="col-span-3">
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={item.price}
                                        onChange={(e) => handleItemChange(item.id, "price", parseFloat(e.target.value) || 0)}
                                        className="input-field text-right"
                                    />
                                </div>
                                <div className="col-span-1 flex justify-center pt-2">
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-gray-300 hover:text-red-500 transition-colors p-1.5 rounded-md hover:bg-red-50"
                                        disabled={data.items.length === 1}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-100 w-full" />

            {/* Footer */}
            <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-900">
                    <div className="p-1.5 bg-gray-100 rounded-md">
                        <FileText size={14} />
                    </div>
                    <h3 className="text-sm font-semibold">Notes</h3>
                </div>
                <textarea
                    name="notes"
                    value={data.notes}
                    onChange={handleChange}
                    className="input-field min-h-[100px] resize-none"
                    placeholder="Payment terms, thank you note, etc."
                />
            </div>
        </div>
    );
}
