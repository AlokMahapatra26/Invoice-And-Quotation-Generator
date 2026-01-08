# Invoice & Quotation Generator

A modern, minimal, and professional web application for generating invoices and quotations instantly. Built with Next.js and Tailwind CSS, this tool offers a premium user experience with real-time previews and PDF export functionality.

## Features

### 📄 Invoice Generation
- **Professional Template**: Clean, Apple-inspired aesthetic design.
- **Customizable Fields**: Easily add sender/receiver details, dates, and invoice numbers.
- **Item Management**: Add multiple items with descriptions, quantities, and prices.
- **Tax & Discount**: Apply tax rates and discount percentages to the total.
- **Currency Support**: Switch between INR (₹), USD ($), EUR (€), and GBP (£).

### 💬 Quotation Generation
- **Dedicated Mode**: Switch seamlessly between Invoice and Quotation modes via tabs.
- **Upfront Payment**: Specify an upfront payment percentage for quotations.
- **Balance Calculation**: Automatically calculates and displays the upfront amount and remaining balance.
- **Validity Date**: Set a "Valid Until" date for quotations.

### ⚙️ Smart Settings
- **Toggle Quantity**: Option to hide the quantity column for service-based billing.
- **Logo Upload**: Upload your company logo (automatically styled with rounded corners).
- **Real-time Preview**: See changes instantly as you type.

### 🖨️ Export
- **PDF Download**: Generate high-quality PDFs with a single click using `html2pdf.js`.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/)
- **Font**: [Outfit](https://fonts.google.com/specimen/Outfit)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1.  **Select Mode**: Choose between "Invoice" or "Quotation" tabs at the top.
2.  **Fill Details**: Enter the sender and receiver information.
3.  **Add Items**: List the products or services.
4.  **Configure Settings**:
    *   Upload your logo.
    *   Set the currency.
    *   Enable/Disable quantity if needed.
    *   Add Tax and Discount rates.
    *   (For Quotations) Set an Upfront Payment percentage.
5.  **Download**: Click the "Download PDF" button to save your document.

## License

This project is open-source and available for personal and commercial use.
