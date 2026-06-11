import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyCompetitors } from '@/data/dummy';
import { formatNumber, platformLabel } from '@/lib/utils/format';
import { TrendingUp, Users } from 'lucide-react';
import { Platform } from '@/lib/types';
import clsx from 'clsx';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram',
  tiktok: 'tiktok',
  youtube: 'youtube',
};

export function CompetitorRanking() {
  const sorted = [...dummyCompetitors].sort((a, b) => b.growthRate - a.growthRate);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-violet-600" />
          <h2 className="text-base font-bold text-gray-900">競合成長率ランキング</h2>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sorted.map((comp, idx) => (
            <div key={comp.id} className="flex items-center gap-3">
              <div className={clsx(
                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                idx === 0 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'
              )}>
                {idx + 1}
              </div>
              <img src={comp.avatarUrl} alt={comp.displayName} className="w-9 h-9 rounded-full flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <p className="text-sm font-medium text-gray-900 truncate">{comp.displayName}</p>
                  <Badge variant={platformBadgeVariant[comp.platform]}>{platformLabel[comp.platform]}</Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{formatNumber(comp.followersCount)} フォロワー</span>
                  <span className="flex items-center gap-0.5 text-emerald-600 font-medium">
                    <TrendingUp className="w-3 h-3" />
                    +{comp.growthRate}%/月
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
