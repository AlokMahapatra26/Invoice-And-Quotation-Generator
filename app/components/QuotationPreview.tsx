"use client";

import React from "react";
import { QuotationData } from "../types";

interface QuotationPreviewProps {
    data: QuotationData;
}

export default function QuotationPreview({ data }: QuotationPreviewProps) {
    const subtotal = data.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const discountAmount = (subtotal * (data.discountRate || 0)) / 100;
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = (taxableAmount * data.taxRate) / 100;
    const total = taxableAmount + taxAmount;

    return (
        <div className="w-full bg-white text-[#1d1d1f] p-8 md:p-10 relative text-sm" id="quotation-preview">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
                <div className="flex flex-col gap-4">
                    {data.logo && (
                        <div className="w-16 h-16 relative rounded-xl overflow-hidden">
                            <img src={data.logo} alt="Company Logo" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight mb-0.5">Quotation</h1>
                        <p className="text-[#86868b] font-medium">#{data.quotationNumber}</p>
                    </div>
                </div>
                <div className="text-right space-y-0.5">
                    <div className="text-xs">
                        <span className="text-[#86868b] mr-3">Date</span>
                        <span className="font-medium">{data.date}</span>
                    </div>
                    {data.validUntil && (
                        <div className="text-xs">
                            <span className="text-[#86868b] mr-3">Valid Until</span>
                            <span className="font-medium">{data.validUntil}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Addresses */}
            <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                    <h3 className="text-[11px] font-medium text-[#86868b] mb-2 uppercase tracking-wide">From</h3>
                    <div className="text-[13px] leading-relaxed break-words">
                        <p className="font-semibold text-[#1d1d1f] mb-0.5">{data.senderName || "Sender Name"}</p>
                        <p className="text-[#86868b]">{data.senderEmail}</p>
                        <p className="text-[#86868b] whitespace-pre-line">{data.senderAddress}</p>
                    </div>
                </div>
                <div className="text-right">
                    <h3 className="text-[11px] font-medium text-[#86868b] mb-2 uppercase tracking-wide">Quotation For</h3>
                    <div className="text-[13px] leading-relaxed break-words">
                        <p className="font-semibold text-[#1d1d1f] mb-0.5">{data.receiverName || "Client Name"}</p>
                        <p className="text-[#86868b]">{data.receiverEmail}</p>
                        <p className="text-[#86868b] whitespace-pre-line">{data.receiverAddress}</p>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <div className="mb-8">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-[#e5e5e5]">
                            <th className="text-left py-2 text-[11px] font-medium text-[#86868b] uppercase tracking-wide">Description</th>
                            {data.enableQuantity && <th className="text-right py-2 text-[11px] font-medium text-[#86868b] uppercase tracking-wide w-16">Qty</th>}
                            {data.enableQuantity && <th className="text-right py-2 text-[11px] font-medium text-[#86868b] uppercase tracking-wide w-24">Price</th>}
                            <th className="text-right py-2 text-[11px] font-medium text-[#86868b] uppercase tracking-wide w-24">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="text-[13px]">
                        {data.items.map((item) => (
                            <tr key={item.id} className="border-b border-[#e5e5e5] last:border-0">
                                <td className="py-3 font-medium text-[#1d1d1f] break-words max-w-[200px]">{item.description}</td>
                                {data.enableQuantity && <td className="py-3 text-right text-[#86868b]">{item.quantity}</td>}
                                {data.enableQuantity && <td className="py-3 text-right text-[#86868b]">{data.currency}{item.price.toFixed(2)}</td>}
                                <td className="py-3 text-right font-medium text-[#1d1d1f]">
                                    {data.currency}{(item.quantity * item.price).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-8">
                <div className="w-64 space-y-2">
                    <div className="flex justify-between text-[13px] text-[#86868b]">
                        <span>Subtotal</span>
                        <span className="text-[#1d1d1f]">{data.currency}{subtotal.toFixed(2)}</span>
                    </div>
                    {data.discountRate > 0 && (
                        <div className="flex justify-between text-[13px] text-[#86868b]">
                            <span>Discount ({data.discountRate}%)</span>
                            <span className="text-[#1d1d1f]">{data.currency}{discountAmount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-[13px] text-[#86868b]">
                        <span>Tax ({data.taxRate}%)</span>
                        <span className="text-[#1d1d1f]">{data.currency}{taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-[#1d1d1f] pt-4 border-t border-[#e5e5e5]">
                        <span>Total</span>
                        <span>{data.currency}{total.toFixed(2)}</span>
                    </div>
                    {data.upfrontPercentage > 0 && (
                        <>
                            <div className="flex justify-between text-[13px] text-[#86868b] pt-2">
                                <span>Upfront ({data.upfrontPercentage}%)</span>
                                <span className="text-[#1d1d1f]">{data.currency}{((total * data.upfrontPercentage) / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-[13px] font-medium text-[#1d1d1f]">
                                <span>Balance Due</span>
                                <span>{data.currency}{(total - (total * data.upfrontPercentage) / 100).toFixed(2)}</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Footer / Notes */}
            {data.notes && (
                <div className="pt-6 border-t border-[#e5e5e5]">
                    <h3 className="text-[11px] font-medium text-[#86868b] mb-1 uppercase tracking-wide">Notes</h3>
                    <p className="text-[12px] text-[#86868b] whitespace-pre-line leading-relaxed">{data.notes}</p>
                </div>
            )}

            <div className="mt-8 text-right">
                <p className="text-[10px] text-[#86868b]">
                    Bill generated using IAQG billing and quotation tool by DAVLabs Solution, create your bill visit <a href="https://iaqg.vercel.app" target="_blank" rel="noreferrer" className="underline">iaqg.vercel.app</a>
                </p>
            </div>
        </div>
    );
}
