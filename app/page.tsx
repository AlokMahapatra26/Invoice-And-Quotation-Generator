"use client";

import React, { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import QuotationForm from "./components/QuotationForm";
import QuotationPreview from "./components/QuotationPreview";
import { initialInvoiceData, InvoiceData, initialQuotationData, QuotationData } from "./types";
import { Download, FileText, FileSpreadsheet } from "lucide-react";

type Mode = "invoice" | "quotation";

export default function Home() {
  const [mode, setMode] = useState<Mode>("invoice");
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(initialInvoiceData);
  const [quotationData, setQuotationData] = useState<QuotationData>(initialQuotationData);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const elementId = mode === "invoice" ? "invoice-preview" : "quotation-preview";
      const element = document.getElementById(elementId);
      const filename = mode === "invoice"
        ? `invoice-${invoiceData.invoiceNumber}.pdf`
        : `quotation-${quotationData.quotationNumber}.pdf`;

      const opt = {
        margin: 0,
        filename: filename,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      } as const;

      if (!element) {
        throw new Error("Preview element not found");
      }

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen p-6 md:p-8 lg:p-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Branding Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://3m5xtway2q.ufs.sh/f/S42A1xYeZVRMFUjVvlJsHQbNlzWy89D0147ZIuM3twYRxUKJ"
                alt="DAVLabs Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">IAQG</h1>
              <p className="text-sm text-gray-500 font-medium">Bill and Quotation Generator by DAVLabs</p>
            </div>
          </div>
        </div>

        {/* Controls Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setMode("invoice")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${mode === "invoice"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              <FileText size={16} />
              Invoice
            </button>
            <button
              onClick={() => setMode("quotation")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${mode === "quotation"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              <FileSpreadsheet size={16} />
              Quotation
            </button>
          </div>

          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="btn-primary"
          >
            {isGenerating ? (
              <>Generating...</>
            ) : (
              <>
                <Download size={16} />
                Download PDF
              </>
            )}
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Editor Section */}
          <section>
            <div className="bg-white rounded-xl border border-gray-100 p-6 md:p-8 shadow-sm">
              {mode === "invoice" ? (
                <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
              ) : (
                <QuotationForm data={quotationData} onChange={setQuotationData} />
              )}
            </div>
          </section>

          {/* Preview Section */}
          <section className="lg:sticky lg:top-8 h-fit">
            <div className="relative w-full bg-white rounded-xl shadow-lg ring-1 ring-black/5 overflow-hidden group">
              <div className="overflow-hidden hover:overflow-y-auto transition-all scrollbar-hide">
                <div className="min-w-[800px] origin-top-left transform scale-[0.4] sm:scale-[0.5] md:scale-[0.6] lg:scale-[0.7] xl:scale-[0.8]">
                  {mode === "invoice" ? (
                    <InvoicePreview data={invoiceData} />
                  ) : (
                    <QuotationPreview data={quotationData} />
                  )}
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">
              Preview scales to fit screen. PDF will be full resolution.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
