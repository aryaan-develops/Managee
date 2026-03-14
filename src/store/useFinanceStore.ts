
import { create } from 'zustand';
import { SalesRecord, ExpenditureRecord, InvoiceRecord, VendorPayment } from '../types/finance';

interface FinanceState {
    sales: SalesRecord[];
    expenditures: ExpenditureRecord[];
    invoices: InvoiceRecord[];
    vendorPayments: VendorPayment[];

    // Actions
    setSales: (sales: SalesRecord[]) => void;
    addSale: (sale: SalesRecord) => void;
    updateSale: (id: string, sale: Partial<SalesRecord>) => void;

    setExpenditures: (expenditures: ExpenditureRecord[]) => void;
    addExpenditure: (expenditure: ExpenditureRecord) => void;
    updateExpenditure: (id: string, expenditure: Partial<ExpenditureRecord>) => void;

    setInvoices: (invoices: InvoiceRecord[]) => void;
    addInvoice: (invoice: InvoiceRecord) => void;

    setVendorPayments: (payments: VendorPayment[]) => void;
    addVendorPayment: (payment: VendorPayment) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
    sales: [],
    expenditures: [],
    invoices: [],
    vendorPayments: [],

    setSales: (sales) => set({ sales }),
    addSale: (sale) => set((state) => ({ sales: [...state.sales, sale] })),
    updateSale: (id, updatedSale) => set((state) => ({
        sales: state.sales.map((s) => (s.id === id ? { ...s, ...updatedSale } : s)),
    })),

    setExpenditures: (expenditures) => set({ expenditures }),
    addExpenditure: (expenditure) => set((state) => ({ expenditures: [...state.expenditures, expenditure] })),
    updateExpenditure: (id, updatedExp) => set((state) => ({
        expenditures: state.expenditures.map((e) => (e.id === id ? { ...e, ...updatedExp } : e)),
    })),

    setInvoices: (invoices) => set({ invoices }),
    addInvoice: (invoice) => set((state) => ({ invoices: [...state.invoices, invoice] })),

    setVendorPayments: (vendorPayments) => set({ vendorPayments }),
    addVendorPayment: (payment) => set((state) => ({ vendorPayments: [...state.vendorPayments, payment] })),
}));
