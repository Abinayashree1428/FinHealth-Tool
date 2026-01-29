import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ShieldCheck, AlertTriangle, ListChecks } from 'lucide-react';
import type { FinancialRiskAssessmentOutput } from '@/ai/flows/financial-risk-assessment';

type Props = {
  risk: FinancialRiskAssessmentOutput;
};

export default function RiskAssessmentDisplay({ risk }: Props) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Risk Assessment
        </CardTitle>
        <CardDescription>
          AI-powered evaluation of your company's financial risks.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-semibold text-lg font-headline">
            <ShieldCheck className="h-6 w-6 text-primary" />
            Creditworthiness
          </h3>
          <p className="text-muted-foreground">{risk.creditworthiness}</p>
        </div>
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-semibold text-lg font-headline">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            Potential Financial Risks
          </h3>
          <p className="text-muted-foreground">{risk.financialRisks}</p>
        </div>
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-semibold text-lg font-headline">
            <ListChecks className="h-6 w-6 text-primary" />
            Mitigation Recommendations
          </h3>
          <p className="text-muted-foreground">{risk.recommendations}</p>
        </div>
      </CardContent>
    </Card>
  );
}
