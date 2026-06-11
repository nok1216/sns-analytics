// ============================================================
// Platform Types
// ============================================================

export type Platform = 'instagram' | 'tiktok' | 'youtube';
export type Country = 'JP' | 'US' | 'KR' | 'CN' | 'GB' | 'AU';
export type Genre =
  | 'beauty'
  | 'travel'
  | 'food'
  | 'education'
  | 'camera'
  | 'wedding'
  | 'realestate'
  | 'fitness'
  | 'business'
  | 'entertainment';

// ============================================================
// Account / Profile
// ============================================================

export interface SocialAccount {
  id: string;
  platform: Platform;
  username: string;
  displayName: string;
  avatarUrl: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  connectedAt: string;
}

// ============================================================
// Post / Content
// ============================================================

export interface Post {
  id: string;
  accountId: string;
  platform: Platform;
  title: string;
  thumbnailUrl: string;
  videoUrl?: string;
  postedAt: string;
  duration: number; // seconds
  metrics: PostMetrics;
  hashtags: string[];
  caption: string;
  isViral: boolean;
}

export interface PostMetrics {
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  reach: number;
  impressions: number;
  engagementRate: number;
  retentionRate: number; // %
}

// ============================================================
// Follower Growth
// ============================================================

export interface FollowerDataPoint {
  date: string;
  followers: number;
  platform: Platform;
}

// ============================================================
// AI Analysis
// ============================================================

export interface AIAnalysis {
  postId: string;
  viralReasons: string[];
  improvementPoints: string[];
  recommendedPostTime: string;
  recommendedDuration: number;
  openingIdea: string;
  titleSuggestions: string[];
  captionSuggestion: string;
  hashtagSuggestions: string[];
  postingFrequency: string;
  generatedAt: string;
}

// ============================================================
// Competitor
// ============================================================

export interface Competitor {
  id: string;
  platform: Platform;
  username: string;
  displayName: string;
  avatarUrl: string;
  followersCount: number;
  avgViews: number;
  avgLikes: number;
  postsPerWeek: number;
  growthRate: number; // % per month
  topThemes: string[];
  viralPost?: {
    title: string;
    views: number;
    postedAt: string;
  };
}

// ============================================================
// Trends
// ============================================================

export interface TrendingVideo {
  id: string;
  platform: Platform;
  country: Country;
  genre: Genre;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  views: number;
  likes: number;
  postedAt: string;
  viralReasons: string[];
  creatorName: string;
}

// ============================================================
// Content Plan
// ============================================================

export interface ContentPlan {
  id: string;
  title: string;
  structure: string[];
  shootingInstructions: string;
  textOverlays: string[];
  openingHook: string;
  cta: string;
  thumbnailConcept: string;
  platform: Platform;
  genre: Genre;
  estimatedViews: number;
}

// ============================================================
// Calendar
// ============================================================

export interface CalendarEntry {
  id: string;
  date: string;
  platform: Platform;
  title: string;
  format: 'reel' | 'post' | 'story' | 'short';
  goal: 'awareness' | 'engagement' | 'conversion' | 'retention';
  status: 'planned' | 'in_progress' | 'posted';
}

// ============================================================
// Dashboard Summary
// ============================================================

export interface DashboardSummary {
  totalViewsThisMonth: number;
  totalSavesThisMonth: number;
  totalFollowerGainThisMonth: number;
  bestPost: Post;
  viralPosts: Post[];
  competitorRanking: Competitor[];
  worldTrendRanking: TrendingVideo[];
}
