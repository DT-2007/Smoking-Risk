
export const SMOKER_MULTIPLIERS = {
    LIGHT: 5,     // 5x risk
    MODERATE: 10, // 10x risk
    HEAVY: 25,    // 25x risk
    PASSIVE: 1.3, // 1.3x risk
};

export const BASE_VITALITY_LOST_PER_YEAR = 0.5; // % health loss per year for non-smokers (aging)

/**
 * Calculates the estimated lung cancer risk probability.
 * This is a simulated educational model, not a medical diagnosis tool.
 *
 * Formula concept:
 * Base Risk + (Cigarettes per day * Years Smoked * Multiplier Factor) / Smoothing Constant
 */
export function calculateLungCancerRisk(
    cigarettesPerDay: number,
    yearsSmoked: number,
    smokerType: 'LIGHT' | 'MODERATE' | 'HEAVY' | 'PASSIVE'
): number {
    const baseRisk = 0.5; // Everyone has a non-zero baseline risk

    let multiplier = SMOKER_MULTIPLIERS.LIGHT;
    if (smokerType === 'MODERATE') multiplier = SMOKER_MULTIPLIERS.MODERATE;
    if (smokerType === 'HEAVY') multiplier = SMOKER_MULTIPLIERS.HEAVY;
    if (smokerType === 'PASSIVE') multiplier = SMOKER_MULTIPLIERS.PASSIVE;

    // Impact factor increases non-linearly with cigarettes and years
    const dosageImpact = (cigarettesPerDay * 0.1) * (yearsSmoked * 0.2);

    // Total risk calculation
    const calculatedRisk = baseRisk + (dosageImpact * multiplier);

    // Cap risk at 99.9%
    if (calculatedRisk > 99.9) return 99.9;

    return Number(calculatedRisk.toFixed(1));
}

export function getRiskLevel(percentage: number): { label: string; color: string } {
    if (percentage < 2) return { label: 'Low Risk', color: 'text-green-500' };
    if (percentage < 15) return { label: 'Moderate Risk', color: 'text-yellow-500' };
    if (percentage < 40) return { label: 'High Risk', color: 'text-orange-500' };
    return { label: 'Critical Risk', color: 'text-red-600' };
}
