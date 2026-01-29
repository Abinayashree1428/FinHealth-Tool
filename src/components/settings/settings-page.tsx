'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AccountSettings from './account-settings';
import LogoUploader from './logo-uploader';

export default function SettingsPage() {
  return (
    <main className="flex-1 p-4 sm:p-6 space-y-6">
      <h1 className="font-headline text-2xl font-semibold">Settings</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Update your personal and company details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AccountSettings />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Company Logo</CardTitle>
            <CardDescription>
              Upload or update your company's logo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LogoUploader />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
