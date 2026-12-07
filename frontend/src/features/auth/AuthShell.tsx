import { CalendarCheck, ClipboardList, Pill, Plus } from 'lucide-react';
import type { ReactNode } from 'react';

const highlights = [
  { icon: CalendarCheck, text: 'Book verified doctors with live slot availability' },
  { icon: ClipboardList, text: 'Digital prescriptions linked to every visit' },
  { icon: Pill, text: 'Order medicines with real-time pharmacy stock' },
];

type AuthShellProps = { title: string; subtitle: string; aside?: ReactNode; children: ReactNode };

export const AuthShell = ({ title, subtitle, aside, children }: AuthShellProps) => (
  <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
    <section className="relative hidden flex-col justify-between overflow-hidden bg-brand-800 p-10 text-white lg:flex">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-600/40" aria-hidden />
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-900/60" aria-hidden />
      <div className="relative">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-800">
            <Plus className="h-5 w-5" strokeWidth={3} />
          </span>
          <span className="text-xl font-bold tracking-tight">MediCare</span>
        </div>
        <h2 className="mt-12 max-w-sm text-4xl leading-tight font-bold tracking-tight">Your health, organised.</h2>
        <p className="mt-3 max-w-sm text-brand-100">Appointments, prescriptions, lab reports and medicines in one secure place.</p>
        <ul className="mt-8 space-y-3">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm text-brand-50">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <Icon className="h-4 w-4" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative">{aside}</div>
    </section>

    <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-2.5 lg:hidden">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white">
            <Plus className="h-5 w-5" strokeWidth={3} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">MediCare</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  </div>
);
