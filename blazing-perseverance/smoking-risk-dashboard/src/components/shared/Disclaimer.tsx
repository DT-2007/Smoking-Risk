
import React from 'react';
import { AlertCircle } from 'lucide-react';

export function Disclaimer() {
    return (
        <div className="bg-muted/50 border border-muted-foreground/20 rounded-lg p-4 mt-8 max-w-2xl mx-auto flex items-start gap-4 shadow-sm backdrop-blur-sm">
            <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground leading-relaxed">
                <p className="font-semibold text-foreground mb-1">Educational Disclaimer</p>
                This application is a statistical simulation for educational purposes only. The results are estimates based on generalized epidemiological models and do not constitute medical advice, diagnosis, or treatment. Always consult a healthcare professional for clinical health concerns.
            </div>
        </div>
    );
}
