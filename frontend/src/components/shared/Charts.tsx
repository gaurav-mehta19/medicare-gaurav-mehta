import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CHART_COLORS } from '@/lib/constants';
import { formatCompactCurrency, formatCurrency } from '@/lib/format';
import type { RevenuePoint, TrendPoint } from '@/types';

const axis = { tick: { fontSize: 12, fill: '#64748b' }, axisLine: false, tickLine: false };
const tooltipStyle = { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12, boxShadow: '0 8px 24px rgb(15 23 42 / 0.08)' };

export const AppointmentsBarChart = ({ data, highlightDate }: { data: TrendPoint[]; highlightDate: string }) => (
  <ResponsiveContainer width="100%" height={260}>
    <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
      <XAxis dataKey="label" {...axis} />
      <YAxis allowDecimals={false} {...axis} />
      <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={tooltipStyle} labelFormatter={(_, payload) => payload[0]?.payload.date ?? ''} />
      <Bar dataKey="total" name="Appointments" radius={[8, 8, 0, 0]} maxBarSize={44}>
        {data.map((point) => (
          <Cell key={point.date} fill={point.date === highlightDate ? '#f59e0b' : '#14a898'} />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

export const DepartmentDonut = ({ data }: { data: { department: string; patients: number }[] }) => {
  const total = data.reduce((sum, entry) => sum + entry.patients, 0);
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="patients" nameKey="department" innerRadius={62} outerRadius={92} paddingAngle={2} strokeWidth={0} cy="42%">
            {data.map((entry, index) => (
              <Cell key={entry.department} fill={CHART_COLORS[index % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value} patients`, '']} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 text-center">
        <p className="text-2xl font-bold text-slate-900">{total}</p>
        <p className="text-[11px] text-slate-500">patient visits</p>
      </div>
    </div>
  );
};

export const RevenueLineChart = ({ data }: { data: RevenuePoint[] }) => (
  <ResponsiveContainer width="100%" height={260}>
    <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
      <XAxis dataKey="label" {...axis} />
      <YAxis {...axis} tickFormatter={(value: number) => formatCompactCurrency(value)} width={56} />
      <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [formatCurrency(Number(value)), name]} labelFormatter={(_, payload) => payload[0]?.payload.date ?? ''} />
      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
      <Line type="monotone" dataKey="consultations" name="Consultations" stroke="#0f766e" strokeWidth={2.5} dot={{ r: 3 }} />
      <Line type="monotone" dataKey="pharmacy" name="Pharmacy" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} />
    </LineChart>
  </ResponsiveContainer>
);
