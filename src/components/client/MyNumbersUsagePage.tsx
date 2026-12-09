import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePreview } from '@/contexts/PreviewContext';
import { Card, CardContent } from '@/components/ui/card';
import { AccountUsageDashboard } from './AccountUsageDashboard';

export function MyNumbersUsagePage({ homePath }: { homePath: string }) {
  const { authUser } = useAuth();
  const { previewAccountId, isPreviewMode } = usePreview();
  const accountId = previewAccountId ?? authUser?.accountId;

  if (!isPreviewMode && !authUser?.isOwner) return <Navigate to={homePath} replace />;

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-4 sm:p-6">
      <h1 className="text-2xl font-bold">My Numbers</h1>
      {accountId ? <AccountUsageDashboard accountId={accountId} standalone /> : (
        <Card><CardContent className="p-6 text-sm text-muted-foreground">
          You need to be linked to an account to use My Numbers.
        </CardContent></Card>
      )}
    </div>
  );
}