
import { RiskDashboard } from "@/components/dashboard/RiskDashboard";

export default function HeavySmokerPage() {
    return (
        <RiskDashboard
            smokerType="HEAVY"
            defaultCigarettes={30}
            title="Heavy Smoker Analysis"
            description="Risk simulation for high-intensity smokers. This profile often shows the highest statistical probability of adverse health outcomes."
        />
    );
}
