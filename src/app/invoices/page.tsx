
"use client";

import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Receipt, Download, ExternalLink } from "lucide-react";

const initialInvoices = [
    { id: "1", invoiceNo: "INV-2026-001", date: "2026-01-10", amount: 50000, tds: 1000, received: 51500 },
    { id: "2", invoiceNo: "INV-2026-002", date: "2026-01-20", amount: 75000, tds: 1500, received: 77250 },
];

export default function InvoicesPage() {
    const [invoices] = useState(initialInvoices);

    const calculateTotal = (base: number) => base + (base * 0.05);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Invoicing (AR)</h1>
                    <p className="text-muted-foreground">Manage raised service invoices and tax deductions.</p>
                </div>
                <Button><Receipt className="mr-2 h-4 w-4" /> Raise New Invoice</Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Accounts Receivable Ledger</CardTitle>
                    <CardDescription>All invoices including 5% GST and TDS logging.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Invoice No</TableHead>
                                    <TableHead>Bill Date</TableHead>
                                    <TableHead>Base Amount</TableHead>
                                    <TableHead>GST (5%)</TableHead>
                                    <TableHead>Total Amount</TableHead>
                                    <TableHead>TDS Deductions</TableHead>
                                    <TableHead>Net Received</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-mono font-medium">{inv.invoiceNo}</TableCell>
                                        <TableCell>{inv.date}</TableCell>
                                        <TableCell>{formatCurrency(inv.amount)}</TableCell>
                                        <TableCell>{formatCurrency(inv.amount * 0.05)}</TableCell>
                                        <TableCell className="font-bold">{formatCurrency(calculateTotal(inv.amount))}</TableCell>
                                        <TableCell className="text-rose-500">-{formatCurrency(inv.tds)}</TableCell>
                                        <TableCell className="text-emerald-600 font-bold">{formatCurrency(inv.received)}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon"><ExternalLink className="h-4 w-4" /></Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
