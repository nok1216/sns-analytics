import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyAccounts } from '@/data/dummy';
import { platformLabel } from '@/lib/utils/format';
import { Link, Plus, CheckCircle } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

const platformColors: Record<Platform, string> = {
  instagram: 'from-pink-500 to-orange-400',
  tiktok: 'from-gray-800 to-gray-600',
  youtube: 'from-red-500 to-red-400',
};

export default function SettingsPage() {
  return (
    <>
      <Header title="設定" subtitle="アカウント連携・プロフィール設定" />
      <div className="flex-1 p-6 space-y-6 max-w-2xl">
        {/* Connected Accounts */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-bold text-gray-900">連携済みアカウント</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {dummyAccounts.map(acc => (
                <div key={acc.id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${platformColors[acc.platform]} flex items-center justify-center`}>
                    <img src={acc.avatarUrl} className="w-8 h-8 rounded-full" alt="" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900">{acc.displayName}</p>
                      <Badge variant={platformBadgeVariant[acc.platform]}>{platformLabel[acc.platform]}</Badge>
                    </div>
                    <p className="text-xs text-gray-500">{acc.username}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                    <CheckCircle className="w-4 h-4" />連携済み
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Add Account */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-bold text-gray-900">アカウントを追加連携</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(['instagram', 'tiktok', 'youtube'] as Platform[]).map(p => (
                <button
                  key={p}
                  className="w-full flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${platformColors[p]} flex items-center justify-center`}>
                    <Link className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-gray-900">{platformLabel[p]}を連携</p>
                    <p className="text-xs text-gray-500">Phase2以降で実装予定</p>
                  </div>
                  <Plus className="w-4 h-4 text-gray-400 group-hover:text-violet-600 transition-colors" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Development Roadmap */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-bold text-gray-900">開発ロードマップ</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { phase: 'Phase 1', label: 'ダッシュボード・UI（ダミーデータ）', status: 'done' },
                { phase: 'Phase 2', label: 'Instagram API連携', status: 'next' },
                { phase: 'Phase 3', label: 'TikTok API連携', status: 'planned' },
                { phase: 'Phase 4', label: 'YouTube API連携', status: 'planned' },
                { phase: 'Phase 5', label: 'AI分析（OpenAI API）', status: 'planned' },
                { phase: 'Phase 6', label: '世界トレンドリアルタイム分析', status: 'planned' },
              ].map(({ phase, label, status }) => (
                <div key={phase} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    status === 'done' ? 'bg-emerald-500' : status === 'next' ? 'bg-violet-500' : 'bg-gray-200'
                  }`} />
                  <span className="text-xs font-bold text-gray-500 w-16">{phase}</span>
                  <span className="text-sm text-gray-700">{label}</span>
                  {status === 'done' && <Badge variant="success" className="ml-auto">完了</Badge>}
                  {status === 'next' && <Badge variant="warning" className="ml-auto">次</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
