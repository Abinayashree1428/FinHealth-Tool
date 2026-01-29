import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type KpiCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent?: boolean;
};

export default function KpiCard({
  title,
  description,
  icon,
  accent = false,
}: KpiCardProps) {
  return (
    <Card
      className={cn(
        'transition-all hover:shadow-lg',
        accent && 'bg-accent/30'
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium font-body">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
