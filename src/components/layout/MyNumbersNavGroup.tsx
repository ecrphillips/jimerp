import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Calculator, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MyNumbersNavGroup({ to, onNavigate }: { to: string; onNavigate: () => void }) {
  const location = useLocation();
  const isNumbers = location.pathname === to || (to === '/client/numbers' && location.pathname === '/portal/numbers');
  const [open, setOpen] = useState(isNumbers);
  const section = new URLSearchParams(location.search).get('section') === 'usage' ? 'usage' : 'calculator';
  const items = [
    { section: 'calculator', label: 'Pricing calculator', icon: Calculator },
    { section: 'usage', label: 'Useful data', icon: BarChart3 },
  ];

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn('flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/85',
          (open || isNumbers) && 'bg-sidebar-accent/45')}
      >
        <Calculator className="h-5 w-5" />
        <span className="flex-1 text-left">My Numbers</span>
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul className="mt-1 space-y-1 rounded-md bg-sidebar-accent/35 py-1">
          {items.map((item) => {
            const active = isNumbers && section === item.section;
            const params = new URLSearchParams(isNumbers ? location.search : '');
            params.set('section', item.section);
            return (
              <li key={item.section}>
                <Link
                  to={`${to}?${params}`}
                  onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={cn('ml-5 flex items-center gap-2 border-l-2 px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent/85',
                    active ? 'border-sidebar-primary bg-sidebar-accent font-semibold' : 'border-transparent')}
                >
                  <item.icon className="h-4 w-4" />{item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}