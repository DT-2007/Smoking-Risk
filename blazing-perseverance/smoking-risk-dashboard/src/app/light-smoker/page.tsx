
import { RiskDashboard } from "@/components/dashboard/RiskDashboard";

export default function LightSmokerPage() {
    return (
        <RiskDashboard
            smokerType="LIGHT"
            defaultCigarettes={5}
            title="Light Smoker Analysis"
            description="Risk simulation for individuals with occasional or low-volume smoking habits."
        />
    );
}
