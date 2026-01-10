export interface InvoiceItem {
    id: string;
    description: string;
    quantity: number;
    price: number;
}

export interface InvoiceData {
    invoiceNumber: string;
    date: string;
    dueDate: string;
    senderName: string;
    senderEmail: string;
    senderAddress: string;
    receiverName: string;
    receiverEmail: string;
    receiverAddress: string;
    currency: string;
    items: InvoiceItem[];
    taxRate: number;
    discountRate: number;
    notes: string;
    logo: string | null;
    enableQuantity: boolean;
    enablePartialPayment?: boolean;
    partialAmount?: number;
}

export interface QuotationData {
    quotationNumber: string;
    date: string;
    validUntil: string;
    senderName: string;
    senderEmail: string;
    senderAddress: string;
    receiverName: string;
    receiverEmail: string;
    receiverAddress: string;
    currency: string;
    items: InvoiceItem[];
    taxRate: number;
    discountRate: number;
    notes: string;
    logo: string | null;
    enableQuantity: boolean;
    upfrontPercentage: number;
}

export const initialInvoiceData: InvoiceData = {
    invoiceNumber: "INV-001",
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    senderName: "",
    senderEmail: "",
    senderAddress: "",
    receiverName: "",
    receiverEmail: "",
    receiverAddress: "",
    currency: "₹",
    items: [
        { id: "1", description: "Web Development Services", quantity: 1, price: 0 },
    ],
    taxRate: 0,
    discountRate: 0,
    notes: "Thank you for your business!",
    logo: null,
    enableQuantity: true,
    enablePartialPayment: false,
    partialAmount: 0,
};

export const initialQuotationData: QuotationData = {
    quotationNumber: "QTN-001",
    date: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    senderName: "",
    senderEmail: "",
    senderAddress: "",
    receiverName: "",
    receiverEmail: "",
    receiverAddress: "",
    currency: "₹",
    items: [
        { id: "1", description: "Project Estimation", quantity: 1, price: 0 },
    ],
    taxRate: 0,
    discountRate: 0,
    notes: "This quotation is valid for 30 days.",
    logo: null,
    enableQuantity: true,
    upfrontPercentage: 0,
};
