'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, UploadCloud } from 'lucide-react';
import { useState } from 'react';

export default function FileUploader({ errors }: { errors?: string[] }) {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    } else {
      setFileName(null);
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="financial-statement-file">Financial Statement</Label>
      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="financial-statement-file"
          className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
            <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
            {fileName ? (
              <p className="font-semibold text-primary">{fileName}</p>
            ) : (
              <>
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, CSV, or XLSX (MAX. 5MB)
                </p>
              </>
            )}
          </div>
          <Input
            id="financial-statement-file"
            name="financialStatementFile"
            type="file"
            className="hidden"
            accept=".pdf,.csv,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
            onChange={handleFileChange}
          />
        </label>
      </div>
      {errors && (
        <p className="flex items-center gap-1 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {errors[0]}
        </p>
      )}
    </div>
  );
}
