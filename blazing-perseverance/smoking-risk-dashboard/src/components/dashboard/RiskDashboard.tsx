
"use client"

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { ProbabilityGauge } from "./ProbabilityGauge";
import { RiskLevelDisplay } from "./RiskLevelDisplay";
import { calculateLungCancerRisk } from "@/lib/calculations";
import { Disclaimer } from "@/components/shared/Disclaimer";

interface RiskDashboardProps {
    smokerType: 'LIGHT' | 'MODERATE' | 'HEAVY' | 'PASSIVE';
    defaultCigarettes: number;
    title: string;
    description: string;
}

export function RiskDashboard({
    smokerType,
    defaultCigarettes,
    title,
    description
}: RiskDashboardProps) {
    const [years, setYears] = useState([10]);
    const [cigsPerDay, setCigsPerDay] = useState([defaultCigarettes]);

    const riskProbability = useMemo(() => {
        return calculateLungCancerRisk(cigsPerDay[0], years[0], smokerType);
    }, [cigsPerDay, years, smokerType]);

    const exposureIndex = useMemo(() => {
        // Arbitrary index for visualization purposes
        return (cigsPerDay[0] * years[0]) / 20;
    }, [cigsPerDay, years]);

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col gap-8">
            <header className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
                <p className="text-lg text-muted-foreground">{description}</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Inputs */}
                <Card className="lg:col-span-1 shadow-lg border-primary/10">
                    <CardHeader>
                        <CardTitle>Simulation Parameters</CardTitle>
                        <CardDescription>Adjust variables to see real-time risk updates.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="years" className="text-sm font-medium">Smoking Duration (Years)</Label>
                                <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{years[0]}y</span>
                            </div>
                            <Slider
                                id="years"
                                min={1}
                                max={60}
                                step={1}
                                value={years}
                                onValueChange={setYears}
                                aria-label="Adjust years smoked"
                            />
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="cigs" className="text-sm font-medium">Cigarettes per Day</Label>
                                <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{cigsPerDay[0]}</span>
                            </div>
                            <Slider
                                id="cigs"
                                min={0}
                                max={100}
                                step={1}
                                value={cigsPerDay}
                                onValueChange={setCigsPerDay}
                                aria-label="Adjust cigarettes per day"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Results */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ProbabilityGauge percentage={riskProbability} />
                    <RiskLevelDisplay percentage={riskProbability} exposureIndex={exposureIndex} />
                </div>
            </div>

            <Disclaimer />
        </div>
    );
}
