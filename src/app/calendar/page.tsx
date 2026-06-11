import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyCalendar } from '@/data/dummy';
import { platformLabel } from '@/lib/utils/format';
import { CalendarDays, CheckCircle, Clock, Circle } from 'lucide-react';
import { Platform } from '@/lib/types';
import clsx from 'clsx';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

const goalLabel: Record<string, string> = {
  awareness: '認知拡大', engagement: 'エンゲージ', conversion: '転換', retention: '維持',
};
const goalColor: Record<string, string> = {
  awareness: 'bg-blue-50 text-blue-700', engagement: 'bg-violet-50 text-violet-700',
  conversion: 'bg-emerald-50 text-emerald-700', retention: 'bg-amber-50 text-amber-700',
};
const statusIcon: Record<string, React.ReactNode> = {
  posted: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  in_progress: <Clock className="w-4 h-4 text-amber-500" />,
  planned: <Circle className="w-4 h-4 text-gray-300" />,
};

export default function CalendarPage() {
  const weeks: typeof dummyCalendar[] = [];
  let currentWeek: typeof dummyCalendar = [];

  dummyCalendar.forEach((entry, i) => {
    currentWeek.push(entry);
    if (currentWeek.length === 4 || i === dummyCalendar.length - 1) {
      weeks.push([...currentWeek]);
      currentWeek = [];
    }
  });

  return (
    <>
      <Header title="AI投稿カレンダー" subtitle="30日分の投稿企画を自動生成" />
      <div className="flex-1 p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: '計画済み', count: dummyCalendar.filter(e => e.status === 'planned').length, color: 'text-gray-600' },
            { label: '作業中', count: dummyCalendar.filter(e => e.status === 'in_progress').length, color: 'text-amber-600' },
            { label: '投稿済み', count: dummyCalendar.filter(e => e.status === 'posted').length, color: 'text-emerald-600' },
            { label: '総企画数', count: dummyCalendar.length, color: 'text-violet-600' },
          ].map(({ label, count, color }) => (
            <Card key={label} className="p-5 text-center">
              <p className={clsx('text-2xl font-bold', color)}>{count}</p>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </Card>
          ))}
        </div>

        {/* Calendar */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-violet-600" />
              <h2 className="text-base font-bold text-gray-900">30日間投稿カレンダー</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {dummyCalendar.map(entry => (
                <div
                  key={entry.id}
                  className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  {/* Status */}
                  <div className="flex-shrink-0">{statusIcon[entry.status]}</div>

                  {/* Date */}
                  <div className="w-20 flex-shrink-0">
                    <p className="text-sm font-bold text-gray-900">
                      {new Date(entry.date).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(entry.date).toLocaleDateString('ja-JP', { weekday: 'short' })}
                    </p>
                  </div>

                  {/* Platform */}
                  <div className="flex-shrink-0">
                    <Badge variant={platformBadgeVariant[entry.platform]}>{platformLabel[entry.platform]}</Badge>
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{entry.title}</p>
                  </div>

                  {/* Format */}
                  <div className="flex-shrink-0">
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full capitalize">{entry.format}</span>
                  </div>

                  {/* Goal */}
                  <div className="flex-shrink-0">
                    <span className={clsx('text-xs px-2 py-0.5 rounded-full', goalColor[entry.goal])}>
                      {goalLabel[entry.goal]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
