
export type SalesRecord = {
    id: string;
    date: string;
    tea: number;
    emailBilling: number;
    specialLunch: number;
    partySales: number;
    sodexo: number;
    sodexoUPI: number;
    standardUPI: number;
    couponSales: number;
    total: number;
};

export type ExpenditureCategory =
    | 'Pav'
    | 'Coconut Water'
    | 'Milk/Curd'
    | 'Chicken'
    | 'Mutton'
    | 'Fish'
    | 'Sweet'
    | 'Veg/Fruit'
    | 'Grocery'
    | 'Gas'
    | 'Tea Leaf'
    | 'Sugar'
    | 'Salary'
    | 'Rent'
    | 'Miscellaneous';

export type ExpenditureRecord = {
    id: string;
    date: string;
    category: ExpenditureCategory;
    billNo: string;
    paidAmount: number;
    unpaidAmount: number;
};

export type InvoiceRecord = {
    id: string;
    invoiceNo: string;
    billDate: string;
    amount: number;
    gst: number; // 5%
    totalAmount: number;
    tds: number;
    finalReceivedAmount: number;
};

export type VendorPayment = {
    id: string;
    vendorName: string;
    chequeNo: string;
    issueDate: string;
    clearingStatus: 'Pending' | 'Cleared' | 'Bounced';
};

export type SummaryData = {
    totalSales: number;
    totalExpenses: number;
    salaries: number;
    rent: number;
    netProfit: number;
};
