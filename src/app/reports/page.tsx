"use client";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { FileDown, Printer, Share2, Wallet } from "lucide-react";

export default function ReportsPage() {
    // Mock aggregated data for Jan 2026
    const data = {
        grossSales: 452310,
        adjustments: -2310,
        netSales: 450000,
        totalExpenses: 280000,
        salaries: 65000,
        rent: 20000,
        saiCuisineRent: 5000,
        sodexoSale: 45000,
        sodexoReceived: 43200,
    };

    const totalOperationalCosts = data.totalExpenses + data.salaries + data.rent + data.saiCuisineRent;
    const netProfit = data.netSales - totalOperationalCosts;
    const sodexoDiscrepancy = data.sodexoSale - data.sodexoReceived;

    const handleExportCSV = () => {
        // In a real app, this would generate and download a CSV file
        const headers = ["Category", "Amount"];
        const rows = [
            ["Gross Sales", data.grossSales],
            ["Net Sales", data.netSales],
            ["Total Expenses", data.totalExpenses],
            ["Operational Costs", totalOperationalCosts],
            ["Net Profit", netProfit]
        ];

        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "NABARD_Summary_Jan_2026.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Summary</h1>
                    <p className="text-muted-foreground">Monthly P&L statement and operational reconciliation.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline"><Printer className="mr-2 h-4 w-4" /> Print</Button>
                    <Button onClick={handleExportCSV}><FileDown className="mr-2 h-4 w-4" /> Export CSV</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2 shadow-lg">
                    <CardHeader className="border-b bg-muted/20">
                        <CardTitle>Profit & Loss Statement (Jan 2026)</CardTitle>
                        <CardDescription>Consolidated financial performance across all modules.</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="font-medium">Total Gross Sales</TableCell>
                                    <TableCell className="text-right font-semibold">{formatCurrency(data.grossSales)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium text-rose-500">Sales Adjustments (Returns/Discounts)</TableCell>
                                    <TableCell className="text-right text-rose-500">({formatCurrency(Math.abs(data.adjustments))})</TableCell>
                                </TableRow>
                                <TableRow className="bg-muted font-bold italic border-y-2">
                                    <TableCell>Adjusted Net Sales</TableCell>
                                    <TableCell className="text-right">{formatCurrency(data.netSales)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={2} className="h-6"></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Direct Expenses (Raw Materials, Gas, etc.)</TableCell>
                                    <TableCell className="text-right text-rose-600">({formatCurrency(data.totalExpenses)})</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Operational: Salaries</TableCell>
                                    <TableCell className="text-right text-rose-600">({formatCurrency(data.salaries)})</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Operational: Rent</TableCell>
                                    <TableCell className="text-right text-rose-600">({formatCurrency(data.rent)})</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Operational: Rent to Sai Cuisine</TableCell>
                                    <TableCell className="text-right text-rose-600">({formatCurrency(data.saiCuisineRent)})</TableCell>
                                </TableRow>
                                <TableRow className="border-t-4 border-emerald-500 pt-4">
                                    <TableCell className="font-bold text-xl uppercase tracking-wider">Net Profit (Take Home)</TableCell>
                                    <TableCell className="text-right text-2xl font-black text-emerald-600">
                                        {formatCurrency(netProfit)}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card className="bg-primary/5 border-primary/20 overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Profit Margin</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-black text-primary">
                                {((netProfit / data.netSales) * 100).toFixed(1)}%
                            </div>
                            <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-primary" style={{ width: '18%' }}></div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">Target: 18.0% Benchmark</p>
                        </CardContent>
                    </Card>

                    <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-900 shadow-sm">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-bold text-amber-700 dark:text-amber-400">Sodexo Reconciliation</CardTitle>
                                <Wallet className="h-4 w-4 text-amber-600" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-xs text-muted-foreground">Sodexo Sales Logged</p>
                                <p className="text-lg font-bold">{formatCurrency(data.sodexoSale)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Actual Bank Received</p>
                                <p className="text-lg font-bold text-emerald-600">{formatCurrency(data.sodexoReceived)}</p>
                            </div>
                            <div className="pt-2 border-t border-amber-200 dark:border-amber-800">
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300">Net Discrepancy</p>
                                <p className="text-xl font-black text-rose-600">-{formatCurrency(sodexoDiscrepancy)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
