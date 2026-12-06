import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  FolderKanban,
  Users,
  Eye,
  PlusCircle,
  UserPlus,
  Megaphone,
  Video,
  Clock,
  SlidersHorizontal,
} from 'lucide-react';

const dashboardMetrics = [
  { label: 'Total Articles', value: '1,284', delta: '+48 this week', icon: FileText, tone: 'purple' },
  { label: 'Published Articles', value: '1,142', delta: '88.9% live', icon: CheckCircle2, tone: 'green' },
  { label: 'Categories', value: '12', delta: '28 subcategories', icon: FolderKanban, tone: 'blue' },
  { label: 'Reporters', value: '18', delta: '4 editorial roles', icon: Users, tone: 'violet' },
  { label: 'Total Views', value: '2.4M', delta: '+18.4% monthly', icon: Eye, tone: 'pink' },
];

const recentArticles = [
  {
    title: 'Parliament Monsoon Session: Key Infrastructure Bills Tabled',
    category: 'Politics',
    reporter: 'Ananya Sharma',
    time: '14 mins ago',
    views: '42.8K',
    status: 'Published',
  },
  {
    title: 'Domestic EV Manufacturing Surges 34% Across Industrial Corridors',
    category: 'Business',
    reporter: 'Vikram Nair',
    time: '1 hr ago',
    views: '19.3K',
    status: 'Published',
  },
  {
    title: 'National Athletics Meet: Record Timings in 400m Finals',
    category: 'Sports',
    reporter: 'Rohan Kulkarni',
    time: '2 hrs ago',
    views: '—',
    status: 'In Review',
  },
  {
    title: 'AI Chip Startups Expand R&D Hubs in Bengaluru and Hyderabad',
    category: 'Technology',
    reporter: 'Meera Iyer',
    time: '4 hrs ago',
    views: '—',
    status: 'Draft',
  },
];

const quickActions = [
  { label: 'Publish New Article', icon: PlusCircle, tone: 'primary' },
  { label: 'Assign Reporter', icon: UserPlus, tone: 'default' },
  { label: 'Manage Ad Banners', icon: Megaphone, tone: 'default' },
  { label: 'Live TV & Video', icon: Video, tone: 'default' },
];

const statusFilters = ['All', 'Published', 'In Review', 'Draft'];

function NewsPortalDashboardPreview() {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredArticles =
    statusFilter === 'All'
      ? recentArticles
      : recentArticles.filter((article) => article.status === statusFilter);

  return (
    <div className="np-sub-section" id="news-portal-dashboard">
      <div className="section-header">
        <span className="section-badge">Centralized CMS</span>
        <h3 className="section-title">
          Powerful <span className="text-gradient">Admin Dashboard</span> Preview
        </h3>
        <p className="section-description">
          A clean, role-based newsroom workspace built for editors, reporters, and publishers.
        </p>
      </div>

      <div className="np-dashboard-shell">
        <div className="np-dashboard-topbar">
          <div className="np-dashboard-brand">
            <span className="np-brand-mark">BN</span>
            <div>
              <strong>Bharat News CMS</strong>
              <span>Newsroom Control Center</span>
            </div>
          </div>
          <div className="np-dashboard-topbar-meta">
            <span className="np-live-dot-badge">
              <span className="badge-pulse" />
              Portal Live &amp; Synced
            </span>
          </div>
        </div>

        <div className="np-dashboard-metrics">
          {dashboardMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className={`np-dash-metric-card ${metric.tone}`}>
                <div className="np-dash-metric-top">
                  <span className="np-dash-metric-label">{metric.label}</span>
                  <span className="np-dash-metric-icon">
                    <Icon size={16} />
                  </span>
                </div>
                <div className="np-dash-metric-value">{metric.value}</div>
                <div className="np-dash-metric-delta">{metric.delta}</div>
              </div>
            );
          })}
        </div>

        <div className="np-dashboard-main-grid">
          <div className="np-dashboard-articles-panel">
            <div className="np-panel-header-row">
              <div>
                <h4>Recent Articles &amp; Publishing Status</h4>
                <p>Track editorial workflow from draft to live publication</p>
              </div>
              <div className="np-filter-pills" role="tablist" aria-label="Filter articles by status">
                {statusFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={statusFilter === filter}
                    className={`np-filter-pill ${statusFilter === filter ? 'active' : ''}`}
                    onClick={() => setStatusFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="np-articles-table">
              {filteredArticles.map((article) => {
                const statusClass =
                  article.status === 'Published'
                    ? 'published'
                    : article.status === 'In Review'
                      ? 'review'
                      : 'draft';

                return (
                  <div key={article.title} className="np-article-row">
                    <div className="np-article-info">
                      <div className="np-article-title">{article.title}</div>
                      <div className="np-article-meta">
                        <span className="np-article-cat">{article.category}</span>
                        <span>By {article.reporter}</span>
                        <span>
                          <Clock size={12} /> {article.time}
                        </span>
                      </div>
                    </div>
                    <div className="np-article-right">
                      <span className="np-article-views">{article.views} views</span>
                      <span className={`np-status-pill ${statusClass}`}>{article.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="np-dashboard-actions-panel">
            <div className="np-actions-header">
              <SlidersHorizontal size={16} />
              <h4>Quick Actions</h4>
            </div>
            <div className="np-quick-actions-list">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <div key={action.label} className={`np-quick-action-item ${action.tone}`}>
                    <Icon size={17} />
                    <span>{action.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="np-workflow-summary">
              <h5>Editorial Publishing Status</h5>
              <div className="np-workflow-bar">
                <span className="seg-published" style={{ width: '74%' }} title="Published" />
                <span className="seg-review" style={{ width: '16%' }} title="In Review" />
                <span className="seg-draft" style={{ width: '10%' }} title="Drafts" />
              </div>
              <div className="np-workflow-legend">
                <span><i className="dot-pub" /> 1,142 Published</span>
                <span><i className="dot-rev" /> 84 In Review</span>
                <span><i className="dot-drf" /> 58 Drafts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="np-dashboard-caption">
        <h4>Your entire newsroom, managed from one dashboard.</h4>
        <p>
          Your editorial team can publish breaking news, organize categories, manage reporters, upload videos, and update ad placements independently—without waiting on a developer for routine content updates.
        </p>
      </div>
    </div>
  );
}

export default NewsPortalDashboardPreview;
