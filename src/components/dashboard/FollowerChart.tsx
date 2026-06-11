'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { dummyFollowerData } from '@/data/dummy';
import { formatNumber, platformColor } from '@/lib/utils/format';

export function FollowerChart() {
  // Pivot: date → { instagram, tiktok, youtube }
  const pivoted = dummyFollowerData.reduce<Record<string, Record<string, number>>>((acc, d) => {
    if (!acc[d.date]) acc[d.date] = {};
    acc[d.date][d.platform] = d.followers;
    return acc;
  }, {});

  const chartData = Object.entries(pivoted)
    .map(([date, vals]) => ({ date: date.slice(5), ...vals }))
    .slice(-14);

  return (
    <Card>
      <CardHeader>
        <h2 className="text-base font-bold text-gray-900">フォロワー推移（30日）</h2>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={formatNumber} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => formatNumber(Number(v))} />
            <Legend />
            <Line type="monotone" dataKey="instagram" stroke={platformColor.instagram} strokeWidth={2} dot={false} name="Instagram" />
            <Line type="monotone" dataKey="tiktok" stroke="#6366f1" strokeWidth={2} dot={false} name="TikTok" />
            <Line type="monotone" dataKey="youtube" stroke={platformColor.youtube} strokeWidth={2} dot={false} name="YouTube" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
