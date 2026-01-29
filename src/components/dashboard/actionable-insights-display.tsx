import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Briefcase,
  HandCoins,
  PiggyBank,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import type { ActionableInsightOutput } from '@/ai/flows/actionable-insight-generator';

type Props = {
  insights: ActionableInsightOutput;
};

export default function ActionableInsightsDisplay({ insights }: Props) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Actionable Insights
        </CardTitle>
        <CardDescription>
          AI-generated recommendations to improve your business.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <InsightItem
          icon={<PiggyBank className="h-6 w-6 text-primary" />}
          title="Cost Optimization"
          text={insights.costOptimization}
        />
        <InsightItem
          icon={<Briefcase className="h-6 w-6 text-primary" />}
          title="Financial Product Selection"
          text={insights.financialProductSelection}
        />
        <InsightItem
          icon={<HandCoins className="h-6 w-6 text-primary" />}
          title="Working Capital Improvements"
          text={insights.workingCapitalImprovements}
        />
        <InsightItem
          icon={<ShieldCheck className="h-6 w-6 text-primary" />}
          title="Creditworthiness Assessment"
          text={insights.creditworthiness}
        />
        <InsightItem
          icon={<AlertTriangle className="h-6 w-6 text-destructive" />}
          title="Identified Financial Risks"
          text={insights.financialRisks}
        />
      </CardContent>
    </Card>
  );
}

function InsightItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="space-y-2">
      <h3 className="flex items-center gap-2 font-semibold text-lg font-headline">
        {icon}
        {title}
      </h3>
      <p className="text-muted-foreground">{text}</p>
    </div>
  );
}
