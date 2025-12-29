
import { calculateLungCancerRisk, getRiskLevel } from '../src/lib/calculations';

describe('Lung Cancer Risk Calculation Logic', () => {

    test('calculateLungCancerRisk returns baseline risk for 0 exposure', () => {
        expect(calculateLungCancerRisk(0, 0, 'LIGHT')).toBeCloseTo(0.5);
    });

    test('calculateLungCancerRisk scales with years smoked (Light Smoker)', () => {
        // 5 cigs/day * 10 years
        const risk10Years = calculateLungCancerRisk(5, 10, 'LIGHT');
        // 5 cigs/day * 20 years 
        const risk20Years = calculateLungCancerRisk(5, 20, 'LIGHT');

        expect(risk20Years).toBeGreaterThan(risk10Years);
    });

    test('Heavy smoker has significantly higher risk than Light smoker for same duration', () => {
        const lightRisk = calculateLungCancerRisk(20, 10, 'LIGHT'); // Using 20 just for volume comparison
        const heavyRisk = calculateLungCancerRisk(20, 10, 'HEAVY');

        expect(heavyRisk).toBeGreaterThan(lightRisk);
    });

    test('Risk is capped at 99.9%', () => {
        // Extreme values
        const extremeRisk = calculateLungCancerRisk(100, 100, 'HEAVY');
        expect(extremeRisk).toBe(99.9);
    });

    test('Passive smoker has lower multiplier impact', () => {
        const passiveRisk = calculateLungCancerRisk(0, 10, 'PASSIVE');
        const lightRisk = calculateLungCancerRisk(1, 10, 'LIGHT');
        // Note: logic might needed adjustment if passive inputs differ, but assuming years exposure
        // Passive usually implies 0 cigs per day personal, but we might track "hours exposed" or just years living with smoker.
        // For this sim, we might pass 0 cigs but the multiplier acts on years? 
        // Actually, looking at the formula: (cigarettesPerDay * 0.1) * (yearsSmoked * 0.2)
        // If cigs is 0, risk is base. 
        // We should treat passive smoker input as "cigarettes equivalent exposure" or just check logic.
        // Let's assume for Passive, user inputs "Hours of exposure" mapped to cigs or just use years.
        // For now, testing that a non-zero input works.
        expect(calculateLungCancerRisk(5, 10, 'PASSIVE')).toBeLessThan(calculateLungCancerRisk(5, 10, 'LIGHT'));
    });
});

describe('getRiskLevel', () => {
    test('returns Low Risk for low percentage', () => {
        const result = getRiskLevel(1.5);
        expect(result.label).toBe('Low Risk');
        expect(result.color).toContain('green');
    });

    test('returns Critical Risk for high percentage', () => {
        const result = getRiskLevel(85);
        expect(result.label).toBe('Critical Risk');
        expect(result.color).toContain('red');
    });
});
