'use client';

import { useFormState } from 'react-dom';
import { getFinancialAnalysis, type AnalysisState } from '@/app/actions';
import FinancialInputForm from './financial-input-form';
import RiskAssessmentDisplay from './risk-assessment-display';
import ActionableInsightsDisplay from './actionable-insights-display';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart, CreditCard, TrendingUp, Lightbulb } from 'lucide-react';
import KpiCard from './kpi-card';
import { useEffect, useRef } from 'react';

const initialState: AnalysisState = {
  message: null,
  analysis: null,
};

export default function DashboardPage() {
  const [state, formAction] = useFormState(getFinancialAnalysis, initialState);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.analysis) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [state.analysis]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Revenue Analysis"
          description="Insights on your income"
          icon={<BarChart className="h-6 w-6 text-primary" />}
        />
        <KpiCard
          title="Expense Tracking"
          description="Monitor your spending"
          icon={<CreditCard className="h-6 w-6 text-primary" />}
        />
        <KpiCard
          title="Growth Potential"
          description="Identify opportunities"
          icon={<TrendingUp className="h-6 w-6 text-accent-foreground" />}
          accent
        />
        <KpiCard
          title="Smart Suggestions"
          description="AI-powered tips for you"
          icon={<Lightbulb className="h-6 w-6 text-primary" />}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Financial Health Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <FinancialInputForm errors={state.errors} />
          </form>
        </CardContent>
      </Card>

      {state.analysis && (
        <div ref={resultsRef} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ActionableInsightsDisplay insights={state.analysis.insights} />
          <RiskAssessmentDisplay risk={state.analysis.risk} />
        </div>
      )}
    </div>
  );
}
