import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: LucideIcon;
    color: 'blue' | 'green' | 'purple' | 'amber';
}

const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-violet-50 text-violet-600',
    amber: 'bg-amber-50 text-amber-600',
};

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
    color,
}: StatCardProps) {
    return (
        <div className="rounded-xl border border-slate-200
                        bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className={`rounded-lg p-2.5 ${colors[color]}`}>
                    <Icon size={21} />
                </div>
            </div>

            <p className="mt-3 text-3xl font-bold
                          tracking-tight text-slate-900">
                {value}
            </p>

            <p className="mt-2 text-xs text-slate-500">
                {description}
            </p>
        </div>
    );
}