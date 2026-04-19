"use client";

import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Eye, Users, Wallet } from "lucide-react";

const SPARK = [22, 38, 30, 55, 48, 70, 64, 90, 78, 96, 88, 110];
const PIE = [
  { label: "Oberbayern", value: 32, color: "#0057B8" },
  { label: "Schwaben", value: 18, color: "#5BC0EB" },
  { label: "Mittelfranken", value: 16, color: "#f43f5e" },
  { label: "Niederbayern", value: 12, color: "#7c3aed" },
  { label: "Andere", value: 22, color: "#71717a" },
];

export default function DashboardPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Dashboard</h2>
          <p className="text-ink-400 text-sm">
            Live-Überblick über die SU Bayern.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-accent-cyan">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            Live
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPI icon={Users} label="Mitglieder" value="12.483" trend="+8,2 %" />
        <KPI icon={Eye} label="Webseitenbesuche (30T)" value="84.910" trend="+24 %" />
        <KPI icon={Activity} label="Aktive Sessions" value="312" trend="live" />
        <KPI icon={Wallet} label="Beiträge YTD" value="148.220 €" trend="+12 %" />
      </div>

      <div className="grid lg:grid-cols-3 gap-3">
        <div className="bento p-6 lg:col-span-2">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs text-ink-400 uppercase tracking-wider">
                Wachstum 12 Monate
              </p>
              <p className="text-xl font-semibold tracking-tight mt-1">
                Mitgliederentwicklung
              </p>
            </div>
            <p className="text-xs text-accent-cyan inline-flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +18,4 %
            </p>
          </div>
          <SparkChart values={SPARK} />
        </div>

        <div className="bento p-6">
          <p className="text-xs text-ink-400 uppercase tracking-wider">
            Verteilung Bezirke
          </p>
          <p className="text-xl font-semibold tracking-tight mt-1 mb-4">
            Anteil Mitglieder
          </p>
          <DonutChart slices={PIE} />
          <ul className="mt-4 space-y-1.5">
            {PIE.map((p) => (
              <li key={p.label} className="flex items-center gap-2 text-xs">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: p.color }}
                />
                <span className="text-ink-300">{p.label}</span>
                <span className="ml-auto text-ink-400">{p.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function KPI({
  icon: Icon,
  label,
  value,
  trend,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="bento p-5">
      <div className="flex items-center gap-2 text-xs text-ink-400 mb-3">
        <Icon className="w-3.5 h-3.5" />
        <span>{label}</span>
      </div>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-xs text-accent-cyan mt-1">{trend}</p>
    </div>
  );
}

function SparkChart({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${100 - (v / max) * 90}`)
    .join(" ");
  const area = `0,100 ${points} 100,100`;
  return (
    <div className="relative h-44">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5BC0EB" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0057B8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.polygon
          points={area}
          fill="url(#grad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.polyline
          points={points}
          fill="none"
          stroke="#5BC0EB"
          strokeWidth="0.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}

function DonutChart({ slices }: { slices: { value: number; color: string; label: string }[] }) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  let acc = 0;
  const C = 2 * Math.PI * 36;
  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg viewBox="0 0 100 100" className="-rotate-90">
        {slices.map((s, i) => {
          const len = (s.value / total) * C;
          const dasharray = `${len} ${C - len}`;
          const dashoffset = -((acc / total) * C);
          acc += s.value;
          return (
            <motion.circle
              key={s.label}
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke={s.color}
              strokeWidth="14"
              strokeDasharray={dasharray}
              strokeDashoffset={dashoffset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-semibold tracking-tight">7</p>
          <p className="text-[10px] uppercase text-ink-400">Bezirke</p>
        </div>
      </div>
    </div>
  );
}
