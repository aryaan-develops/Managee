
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
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, CheckCircle2, Clock, XCircle } from "lucide-react";

const initialPayments = [
    { id: "1", vendor: "Sai Cuisine", amount: 15000, chequeNo: "CHQ-88210", date: "2026-01-05", status: "Cleared" },
    { id: "2", vendor: "Daily Milk Co", amount: 4500, chequeNo: "CHQ-88211", date: "2026-01-12", status: "Pending" },
    { id: "3", vendor: "Fresh Veggies Ltd", amount: 8200, chequeNo: "CHQ-88212", date: "2026-01-15", status: "Pending" },
    { id: "4", vendor: "Gourmet Groceries", amount: 12500, chequeNo: "CHQ-88213", date: "2026-01-18", status: "Bounced" },
];

export default function VendorsPage() {
    const [payments] = useState(initialPayments);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Cleared":
                return <Badge className="bg-emerald-100 text-emerald-700 border-none"><CheckCircle2 className="mr-1 h-3 w-3" /> Cleared</Badge>;
            case "Pending":
                return <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>;
            case "Bounced":
                return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" /> Bounced</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Vendor Payments (AP)</h1>
                    <p className="text-muted-foreground">Track outgoing payments, cheque status, and accounts payable.</p>
                </div>
                <Button><Plus className="mr-2 h-4 w-4" /> Issue New Payment</Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search vendors or cheques..." className="pl-8" />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Accounts Payable Ledger</CardTitle>
                    <CardDescription>Consolidated tracking of all vendor settlements.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Vendor Name</TableHead>
                                    <TableHead>Amount Issued</TableHead>
                                    <TableHead>Cheque No.</TableHead>
                                    <TableHead>Issue Date</TableHead>
                                    <TableHead>Clearing Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {payments.map((p) => (
                                    <TableRow key={p.id}>
                                        <TableCell className="font-medium">{p.vendor}</TableCell>
                                        <TableCell>₹{p.amount.toLocaleString()}</TableCell>
                                        <TableCell className="font-mono text-sm">{p.chequeNo}</TableCell>
                                        <TableCell>{p.date}</TableCell>
                                        <TableCell>{getStatusBadge(p.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm">Update Status</Button>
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
