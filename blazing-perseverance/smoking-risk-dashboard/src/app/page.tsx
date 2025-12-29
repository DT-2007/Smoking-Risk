
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Wind, Flame, Skull, Users } from "lucide-react";

const profiles = [
  { name: "Light Smoker", href: "/light-smoker", icon: Wind, desc: "1-10 cigarettes per day" },
  { name: "Moderate Smoker", href: "/moderate-smoker", icon: Flame, desc: "11-20 cigarettes per day" },
  { name: "Heavy Smoker", href: "/heavy-smoker", icon: Skull, desc: "20+ cigarettes per day" },
  { name: "Passive Smoker", href: "/passive-smoker", icon: Users, desc: "Second-hand smoke exposure" },
];

export default function HomePage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-12 md:py-24">
      <div className="flex flex-col items-center text-center gap-6 mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Smoking Risk <span className="text-primary">Antigravity</span> Dashboard
        </h1>
        <p className="text-xl text-muted-foreground max-w-[700px]">
          A high-precision health simulation tool for analyzing the statistical probability of lung cancer based on exposure history.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {profiles.map((profile) => {
          const Icon = profile.icon;
          return (
            <Link key={profile.href} href={profile.href}>
              <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all group cursor-pointer">
                <CardHeader>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="flex justify-between items-center text-lg">
                    {profile.name}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </CardTitle>
                  <CardDescription>{profile.desc}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
