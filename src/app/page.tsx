import { Header } from '@/components/layout/Header';
import { StatCard } from '@/components/dashboard/StatCard';
import { FollowerChart } from '@/components/dashboard/FollowerChart';
import { TopPosts } from '@/components/dashboard/TopPosts';
import { WorldTrendRanking } from '@/components/dashboard/WorldTrendRanking';
import { CompetitorRanking } from '@/components/dashboard/CompetitorRanking';
import { dummyDashboardSummary } from '@/data/dummy';
import { formatNumber } from '@/lib/utils/format';
import { Eye, Bookmark, UserPlus, Flame } from 'lucide-react';

export default function DashboardPage() {
  const { totalViewsThisMonth, totalSavesThisMonth, totalFollowerGainThisMonth } = dummyDashboardSummary;

  return (
    <>
      <Header title="ダッシュボード" subtitle="2024年6月のサマリー" />
      <div className="flex-1 p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="今月の総再生数"
            value={formatNumber(totalViewsThisMonth)}
            change={23.4}
            icon={<Eye className="w-5 h-5 text-violet-600" />}
            color="bg-violet-50"
          />
          <StatCard
            label="今月の総保存数"
            value={formatNumber(totalSavesThisMonth)}
            change={18.2}
            icon={<Bookmark className="w-5 h-5 text-pink-600" />}
            color="bg-pink-50"
          />
          <StatCard
            label="フォロワー増加数"
            value={`+${formatNumber(totalFollowerGainThisMonth)}`}
            change={8.7}
            icon={<UserPlus className="w-5 h-5 text-emerald-600" />}
            color="bg-emerald-50"
          />
          <StatCard
            label="バズ投稿数"
            value="3"
            change={50.0}
            icon={<Flame className="w-5 h-5 text-amber-600" />}
            color="bg-amber-50"
          />
        </div>

        {/* Follower Chart + Competitor */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FollowerChart />
          </div>
          <CompetitorRanking />
        </div>

        {/* Top Posts + World Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TopPosts />
          <WorldTrendRanking />
        </div>
      </div>
    </>
  );
}
