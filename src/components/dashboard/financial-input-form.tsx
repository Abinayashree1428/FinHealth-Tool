'use client';

import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertCircle, Bot } from 'lucide-react';

type FinancialInputFormProps = {
  errors?: {
    [key: string]: string[] | undefined;
  };
};

const industries = [
  'Manufacturing',
  'Retail',
  'Agriculture',
  'Services',
  'Logistics',
  'E-commerce',
  'Other',
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Analyzing...
        </>
      ) : (
        <>
          <Bot className="mr-2" />
          Run AI Analysis
        </>
      )}
    </Button>
  );
}

export default function FinancialInputForm({ errors }: FinancialInputFormProps) {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Provide your company's financial details below. The more accurate the
        data, the better the AI-powered insights will be. This form simulates
        uploading financial documents.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="revenueStreams">Revenue Streams</Label>
          <Textarea
            id="revenueStreams"
            name="revenueStreams"
            placeholder="e.g., Sales of Product A, Subscription services, Consulting fees..."
            rows={3}
            required
          />
          {errors?.revenueStreams && (
            <FormError message={errors.revenueStreams[0]} />
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="costStructures">Cost Structures</Label>
          <Textarea
            id="costStructures"
            name="costStructures"
            placeholder="e.g., Raw material costs, Production overhead, Marketing expenses..."
            rows={3}
            required
          />
          {errors?.costStructures && (
            <FormError message={errors.costStructures[0]} />
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="expenseCategories">Expense Categories</Label>
          <Textarea
            id="expenseCategories"
            name="expenseCategories"
            placeholder="e.g., Salaries, Rent, Utilities, Software licenses..."
            rows={3}
            required
          />
          {errors?.expenseCategories && (
            <FormError message={errors.expenseCategories[0]} />
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="accountsReceivable">Accounts Receivable</Label>
          <Textarea
            id="accountsReceivable"
            name="accountsReceivable"
            placeholder="e.g., Average collection period is 45 days, 10% of receivables are over 90 days..."
            rows={3}
            required
          />
          {errors?.accountsReceivable && (
            <FormError message={errors.accountsReceivable[0]} />
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="accountsPayable">Accounts Payable</Label>
          <Textarea
            id="accountsPayable"
            name="accountsPayable"
            placeholder="e.g., Payments to suppliers are made within 30 days, Key suppliers are X and Y..."
            rows={3}
            required
          />
          {errors?.accountsPayable && (
            <FormError message={errors.accountsPayable[0]} />
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">Industry</Label>
          <Select name="industry" required>
            <SelectTrigger>
              <SelectValue placeholder="Select your industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map(industry => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors?.industry && <FormError message={errors.industry[0]} />}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="loanObligations">
          Loan / Credit Obligations (Optional)
        </Label>
        <Input
          id="loanObligations"
          name="loanObligations"
          placeholder="e.g., $50,000 loan from ABC Bank at 5% interest."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="inventoryLevels">Inventory Levels (Optional)</Label>
        <Input
          id="inventoryLevels"
          name="inventoryLevels"
          placeholder="e.g., Average inventory turnover is 60 days."
        />
      </div>

      <div className="flex justify-end pt-4">
        <SubmitButton />
      </div>
    </div>
  );
}

function FormError({ message }: { message: string }) {
  return (
    <p className="flex items-center gap-1 text-sm text-destructive">
      <AlertCircle className="h-4 w-4" />
      {message}
    </p>
  );
}
