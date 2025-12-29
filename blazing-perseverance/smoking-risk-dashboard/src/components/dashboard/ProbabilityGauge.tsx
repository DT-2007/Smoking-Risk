
"use client"

import React from 'react';
import { cn } from "@/lib/utils";

interface ProbabilityGaugeProps {
    percentage: number;
}

export function ProbabilityGauge({ percentage }: ProbabilityGaugeProps) {
    // Determine color based on risk percentage
    const getColor = (val: number) => {
        if (val < 2) return "text-green-500";
        if (val < 15) return "text-yellow-500";
        if (val < 40) return "text-orange-500";
        return "text-red-600";
    };

    const getStrokeDash = (val: number) => {
        const radius = 45;
        const circumference = 2 * Math.PI * radius;
        return (val / 100) * circumference;
    };

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-card rounded-xl border border-border shadow-sm">
            <div className="relative w-48 h-48 flex items-center justify-center">
                {/* SVG Gauge */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="96"
                        cy="96"
                        r="45"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted/20"
                    />
                    <circle
                        cx="96"
                        cy="96"
                        r="45"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeDasharray={`${getStrokeDash(percentage)} 283`}
                        strokeLinecap="round"
                        className={cn("transition-all duration-500 ease-out", getColor(percentage))}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className={cn("text-4xl font-bold tracking-tighter transition-colors duration-500", getColor(percentage))}>
                        {percentage}%
                    </span>
                    <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-widest mt-1">
                        Cancer Probability
                    </span>
                </div>
            </div>
        </div>
    );
}
