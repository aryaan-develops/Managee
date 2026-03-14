
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  IndianRupee,
  AlertCircle,
  TrendingUp,
  CreditCard
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { SalesTrendChart, ExpenditurePieChart } from "@/components/dashboard/main-charts";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Executive Dashboard</h1>
        <p className="text-muted-foreground">Financial overview of NABARD Canteen Jan 2026.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gross Revenue</CardTitle>
            <IndianRupee className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(452310.50)}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-rose-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Liabilities</CardTitle>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(24500.00)}</div>
            <p className="text-xs text-muted-foreground">
              -4% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(85420.00)}</div>
            <p className="text-xs text-muted-foreground">
              +12% target achieved
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sodexo Pending</CardTitle>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(12350.00)}</div>
            <p className="text-xs text-muted-foreground">
              Reconciliation required
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-md overflow-hidden">
          <CardHeader>
            <CardTitle>Sales Trend</CardTitle>
            <CardDescription>Daily sales distribution for the current month.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <SalesTrendChart />
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-md overflow-hidden">
          <CardHeader>
            <CardTitle>Expenditure Split</CardTitle>
            <CardDescription>Major categories of spending (Meat vs Veg vs Grocery).</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ExpenditurePieChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
