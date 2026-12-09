import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePreview } from '@/contexts/PreviewContext';
import { Button } from '@/components/ui/button';
import { AccountSheet } from '@/components/account/AccountSheet';
import { ProspectSignupBanner } from '@/components/prospect/ProspectSignupBanner';
import { MyNumbersNavGroup } from './MyNumbersNavGroup';
import { CalendarDays, BarChart3, User, LogOut, Menu, X, Eye, Calculator } from 'lucide-react';
import { cn } from '@/lib/utils';
import hiIcon from '@/assets/home-island-icon.png';

interface MemberPortalLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { to: '/member-portal', label: 'My Schedule', icon: CalendarDays, end: true, requiresBookingPerm: false },
  { to: '/member-portal/billing', label: 'My Hours & Billing', icon: BarChart3, requiresBookingPerm: false },
  { to: '/member-portal/numbers', label: 'My Numbers', icon: Calculator, requiresBookingPerm: true },
  { to: '/member-portal/account', label: 'My Account', icon: User, requiresBookingPerm: false },
];

export function MemberPortalLayout({ children }: MemberPortalLayoutProps) {
  const { authUser, signOut } = useAuth();
  const { isPreviewMode, previewAccountName, exitPreview, effectivePermissions } = usePreview();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [accountSheetOpen, setAccountSheetOpen] = React.useState(false);

  const canBookRoaster = isPreviewMode
    ? !!effectivePermissions?.canBookRoaster
    : !!authUser?.canBookRoaster;
  const visibleNavItems = navItems.filter(
    (item) => !item.requiresBookingPerm || canBookRoaster,
  );

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {isPreviewMode && (
        <div className="sticky top-0 z-[60] flex items-center justify-between gap-4 bg-amber-400 px-4 py-2 text-amber-950">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Eye className="h-4 w-4" />
            Previewing as {previewAccountName}
          </div>
          <Button
            size="sm"
            variant="outline"
            className="h-7 border-amber-600 bg-amber-300 text-amber-950 hover:bg-amber-200"
            onClick={() => { exitPreview(); navigate('/dashboard'); }}
          >
            Exit Preview
          </Button>
        </div>
      )}
      <div className="flex flex-1">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
            <img src={hiIcon} alt="Home Island" className="h-9 w-9" />
            <div className="flex flex-col leading-tight font-brand">
              <span className="text-base font-bold tracking-wide text-sidebar-foreground">Home Island</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-sidebar-foreground/60">Member Portal</span>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {visibleNavItems.map((item) => (
                <li key={item.to}>
                  {item.to === '/member-portal/numbers' ? (
                    <ul><MyNumbersNavGroup to={item.to} onNavigate={() => setSidebarOpen(false)} /></ul>
                  ) : <NavLink
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors text-sidebar-foreground",
                      isActive
                        ? "bg-sidebar-accent"
                        : "hover:bg-sidebar-accent/85"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </NavLink>}
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-sidebar-border p-4">
            <button
              onClick={() => setAccountSheetOpen(true)}
              className="w-full mb-3 px-3 py-2 rounded-md text-left transition-colors hover:bg-sidebar-accent/85 group"
            >
              <p className="text-sm font-medium text-sidebar-foreground group-hover:underline">
                {authUser?.profile?.name || authUser?.email}
              </p>
              <p className="text-xs text-sidebar-foreground/60">Member</p>
            </button>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent/85 hover:text-sidebar-foreground"
              onClick={handleSignOut}
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <AccountSheet open={accountSheetOpen} onOpenChange={setAccountSheetOpen} />

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 lg:hidden">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <div className="flex items-center gap-2">
            <img src={hiIcon} alt="Home Island" className="h-7 w-7" />
            <div className="flex flex-col leading-tight font-brand">
              <span className="text-sm font-bold text-hi-navy">Home Island</span>
              <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Member Portal</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <ProspectSignupBanner />
          {children}
        </main>
      </div>
    </div>
    </div>
  );
}
