
"use client"

import React from 'react';
import { getRiskLevel } from "@/lib/calculations";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

interface RiskLevelDisplayProps {
    percentage: number;
    exposureIndex: number; // Simplified index for visualization
}

export function RiskLevelDisplay({ percentage, exposureIndex }: RiskLevelDisplayProps) {
    const risk = getRiskLevel(percentage);

    return (
        <div className="flex flex-col gap-4 p-6 bg-card rounded-xl border border-border shadow-sm h-full">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Risk Status</h3>
                <Info className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="flex flex-col gap-1">
                <span className={cn("text-3xl font-bold tracking-tight", risk.color)}>
                    {risk.label}
                </span>
                <p className="text-xs text-muted-foreground">
                    Based on current smoking trajectory and duration.
                </p>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                    <span>Exposure Index</span>
                    <span className="font-mono font-bold bg-muted px-2 py-0.5 rounded">{exposureIndex.toFixed(1)}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                    <div
                        className={cn("h-full transition-all duration-700", risk.color.replace('text', 'bg'))}
                        style={{ width: `${Math.min(exposureIndex * 2, 100)}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
