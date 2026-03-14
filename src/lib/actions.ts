"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createSale(data: {
    tea: number;
    emailBilling: number;
    specialLunch: number;
    partySales: number;
    sodexo: number;
    sodexoUPI: number;
    standardUPI: number;
    couponSales: number;
}) {
    const total = Object.values(data).reduce((acc, curr) => acc + curr, 0);

    try {
        await db.sale.create({
            data: {
                ...data,
                total,
            },
        });
        revalidatePath("/sales");
        return { success: true };
    } catch (error) {
        console.error("Failed to create sale:", error);
        return { success: false, error: "Database error" };
    }
}

export async function createExpenditure(data: {
    category: string;
    billNo: string;
    paidAmount: number;
    unpaidAmount: number;
    date: Date;
}) {
    try {
        await db.expenditure.create({
            data,
        });
        revalidatePath("/expenditure");
        return { success: true };
    } catch (error) {
        console.error("Failed to create expenditure:", error);
        return { success: false, error: "Database error" };
    }
}
