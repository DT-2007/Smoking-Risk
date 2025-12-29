
import { RiskDashboard } from "@/components/dashboard/RiskDashboard";

export default function ModerateSmokerPage() {
    return (
        <RiskDashboard
            smokerType="MODERATE"
            defaultCigarettes={15}
            title="Moderate Smoker Analysis"
            description="Risk simulation for regular daily smokers with moderate nicotine dependency."
        />
    );
}
