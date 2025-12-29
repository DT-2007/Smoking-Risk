
import { RiskDashboard } from "@/components/dashboard/RiskDashboard";

export default function PassiveSmokerPage() {
    return (
        <RiskDashboard
            smokerType="PASSIVE"
            defaultCigarettes={0}
            title="Passive Exposure Analysis"
            description="Risk simulation based on environmental tobacco smoke (ETS) exposure rather than personal consumption."
        />
    );
}
