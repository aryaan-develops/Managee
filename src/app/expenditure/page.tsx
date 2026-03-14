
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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";
import { Plus, Filter, Loader2 } from "lucide-react";
import { createExpenditure } from "@/lib/actions";

const categories = [
    'Pav', 'Coconut Water', 'Milk/Curd', 'Chicken', 'Mutton',
    'Fish', 'Sweet', 'Veg/Fruit', 'Grocery', 'Gas', 'Miscellaneous'
];

const initialExpenses = [
    { id: "1", date: "2026-01-01", category: "Chicken", billNo: "EXP-001", paidAmount: 4500, unpaidAmount: 0 },
];

export default function ExpenditurePage() {
    const [expenses, setExpenses] = useState(initialExpenses);
    const [isPending, setIsPending] = useState(false);
    const [open, setOpen] = useState(false);

    const handleAddExpense = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsPending(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            category: formData.get("category") as string,
            billNo: formData.get("billNo") as string,
            paidAmount: Number(formData.get("paidAmount")),
            unpaidAmount: Number(formData.get("unpaidAmount")),
            date: new Date(),
        };

        const result = await createExpenditure(data);

        if (result.success) {
            setExpenses([{ id: Math.random().toString(), ...data, date: data.date.toISOString().split('T')[0] }, ...expenses]);
            setOpen(false);
        } else {
            alert("Error saving expenditure. Check your database connection.");
        }

        setIsPending(false);
    };

    const totalPaid = expenses.reduce((acc, curr) => acc + curr.paidAmount, 0);
    const totalUnpaid = expenses.reduce((acc, curr) => acc + curr.unpaidAmount, 0);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Expenditure Ledger</h1>
                    <p className="text-muted-foreground">Track daily purchases and pending liabilities.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button><Plus className="mr-2 h-4 w-4" /> New Expense</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add Expenditure</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAddExpense} className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label>Category</Label>
                                    <Select name="category" required>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map(cat => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="billNo">Bill Number</Label>
                                    <Input id="billNo" name="billNo" placeholder="INV-001" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="paidAmount">Paid Amount</Label>
                                        <Input id="paidAmount" name="paidAmount" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="unpaidAmount">Unpaid Amount</Label>
                                        <Input id="unpaidAmount" name="unpaidAmount" type="number" defaultValue="0" />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                                    Save Expense
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Total Paid</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{formatCurrency(totalPaid)}</div>
                    </CardContent>
                </Card>
                <Card className="bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-rose-600 dark:text-rose-400">Total Unpaid (Liability)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-rose-700 dark:text-rose-300">{formatCurrency(totalUnpaid)}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Daily Purchase Grid</CardTitle>
                    <CardDescription>Consolidated view of all vendor bills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Bill No</TableHead>
                                    <TableHead>Paid Amount</TableHead>
                                    <TableHead>Unpaid Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {expenses.map((row) => (
                                    <TableRow key={row.id}>
                                        <TableCell>{row.date.toString().split('T')[0]}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{row.category}</Badge>
                                        </TableCell>
                                        <TableCell className="font-mono text-xs">{row.billNo}</TableCell>
                                        <TableCell>{formatCurrency(row.paidAmount)}</TableCell>
                                        <TableCell className={row.unpaidAmount > 0 ? "text-rose-500 font-medium" : ""}>
                                            {formatCurrency(row.unpaidAmount)}
                                        </TableCell>
                                        <TableCell>
                                            {row.unpaidAmount === 0 ? (
                                                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">Full Paid</Badge>
                                            ) : (
                                                <Badge variant="destructive">Partial/Unpaid</Badge>
                                            )}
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
