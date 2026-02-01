'use client';

import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertCircle, Bot } from 'lucide-react';
import FileUploader from './file-uploader';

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

const languages = ['English', 'Hindi'];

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
        Upload your company&apos;s latest financial statement. The AI will
        analyze it to provide personalized insights and recommendations.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FileUploader errors={errors?.financialStatementFile} />

        <div className="space-y-6">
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
          <div className="space-y-2">
            <Label htmlFor="language">Output Language</Label>
            <Select name="language" required>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map(lang => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors?.language && <FormError message={errors.language[0]} />}
          </div>
        </div>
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
