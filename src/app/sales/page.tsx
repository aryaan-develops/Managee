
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/utils";
import { Plus, Download, Loader2 } from "lucide-react";
import { createSale } from "@/lib/actions";

const initialSales = [
    { id: "1", date: "2026-01-01", tea: 1200, emailBilling: 4500, specialLunch: 0, partySales: 0, sodexo: 1200, sodexoUPI: 500, standardUPI: 3000, couponSales: 400 },
];

export default function SalesPage() {
    const [sales, setSales] = useState(initialSales);
    const [isPending, setIsPending] = useState(false);
    const [open, setOpen] = useState(false);

    const calculateDailyTotal = (row: any) => {
        return (
            row.tea +
            row.emailBilling +
            row.specialLunch +
            row.partySales +
            row.sodexo +
            row.sodexoUPI +
            row.standardUPI +
            row.couponSales
        );
    };

    const handleAddSale = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsPending(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            tea: Number(formData.get("tea")),
            emailBilling: Number(formData.get("emailBilling")),
            specialLunch: Number(formData.get("specialLunch")),
            partySales: Number(formData.get("partySales")),
            sodexo: Number(formData.get("sodexo")),
            sodexoUPI: Number(formData.get("sodexoUPI")),
            standardUPI: Number(formData.get("standardUPI")),
            couponSales: Number(formData.get("couponSales")),
        };

        const result = await createSale(data);

        if (result.success) {
            // In a real app, revalidatePath would handle this, but for now we update local state
            setSales([...sales, { id: Math.random().toString(), date: new Date().toISOString().split('T')[0], ...data }]);
            setOpen(false);
        } else {
            alert("Error saving sale. Make sure your database is connected!");
        }

        setIsPending(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Sales Module</h1>
                    <p className="text-muted-foreground">Manage daily revenue streams and billing records.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm">
                                <Plus className="mr-2 h-4 w-4" /> Add Record
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add Daily Sales Record</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAddSale} className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="tea">Tea</Label>
                                        <Input id="tea" name="tea" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="emailBilling">Email Billing</Label>
                                        <Input id="emailBilling" name="emailBilling" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="specialLunch">Special Lunch</Label>
                                        <Input id="specialLunch" name="specialLunch" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="partySales">Party Sales</Label>
                                        <Input id="partySales" name="partySales" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sodexo">Sodexo</Label>
                                        <Input id="sodexo" name="sodexo" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sodexoUPI">Sodexo UPI</Label>
                                        <Input id="sodexoUPI" name="sodexoUPI" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="standardUPI">Standard UPI</Label>
                                        <Input id="standardUPI" name="standardUPI" type="number" defaultValue="0" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="couponSales">Coupon Sales</Label>
                                        <Input id="couponSales" name="couponSales" type="number" defaultValue="0" />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                                    Save Record
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Daily Logging View (Jan 2026)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border overflow-hidden">
                        <Table>
                            <TableHeader className="bg-muted/50">
                                <TableRow>
                                    <TableHead className="w-[120px]">Date</TableHead>
                                    <TableHead>Tea</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Special</TableHead>
                                    <TableHead>Party</TableHead>
                                    <TableHead>Sodexo</TableHead>
                                    <TableHead>Sodexo UPI</TableHead>
                                    <TableHead>UPI</TableHead>
                                    <TableHead>Coupon</TableHead>
                                    <TableHead className="text-right font-bold">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sales.map((row) => (
                                    <TableRow key={row.id} className="hover:bg-muted/30 transition-colors">
                                        <TableCell className="font-medium">{row.date.split('T')[0]}</TableCell>
                                        <TableCell>{formatCurrency(row.tea)}</TableCell>
                                        <TableCell>{formatCurrency(row.emailBilling)}</TableCell>
                                        <TableCell>{formatCurrency(row.specialLunch)}</TableCell>
                                        <TableCell>{formatCurrency(row.partySales)}</TableCell>
                                        <TableCell>{formatCurrency(row.sodexo)}</TableCell>
                                        <TableCell>{formatCurrency(row.sodexoUPI)}</TableCell>
                                        <TableCell>{formatCurrency(row.standardUPI)}</TableCell>
                                        <TableCell>{formatCurrency(row.couponSales)}</TableCell>
                                        <TableCell className="text-right font-bold text-emerald-500">
                                            {formatCurrency(calculateDailyTotal(row))}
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
