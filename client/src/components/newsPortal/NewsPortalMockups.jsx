import React from 'react';
import {
  Radio,
  TrendingUp,
  Play,
  FileText,
  CheckCircle2,
  Users,
  Eye,
  Plus,
  Globe,
  Clock,
} from 'lucide-react';

function NewsPortalMockups() {
  return (
    <div className="np-hero-mockups" aria-label="Bharat News public portal and CMS admin dashboard preview">
      {/* Back Mockup: Public News Portal ("Bharat News") */}
      <div className="np-mockup-window np-mockup-portal">
        <div className="np-window-bar">
          <div className="np-window-dots">
            <span className="dot dot-close" />
            <span className="dot dot-min" />
            <span className="dot dot-max" />
          </div>
          <div className="np-browser-url">
            <Globe size={11} />
            <span>bharatnews.in</span>
          </div>
          <span className="np-live-pill">
            <Radio size={10} />
            LIVE
          </span>
        </div>

        <div className="np-portal-masthead">
          <div className="np-portal-brand">
            <span className="np-brand-mark">BN</span>
            <div>
              <div className="np-brand-name">Bharat News</div>
              <div className="np-brand-tag">Digital News Network</div>
            </div>
          </div>
          <div className="np-portal-nav">
            <span className="active">Home</span>
            <span>Politics</span>
            <span>Business</span>
            <span>Tech</span>
            <span>Sports</span>
          </div>
        </div>

        <div className="np-breaking-bar">
          <span className="np-breaking-label">BREAKING</span>
          <span className="np-breaking-text">
            National Digital Infrastructure Summit Announces Next-Gen Broadband Expansion
          </span>
        </div>

        <div className="np-portal-grid">
          <div className="np-lead-story">
            <div className="np-lead-media">
              <span className="np-cat-tag">Top Story</span>
              <div className="np-media-overlay">
                <h4>India&apos;s Clean Energy Capacity Crosses New Milestone in Q4</h4>
                <div className="np-story-meta">
                  <span><Clock size={10} /> 12 mins ago</span>
                  <span>By Editorial Desk</span>
                </div>
              </div>
            </div>
            <div className="np-sub-stories">
              <div className="np-mini-card">
                <span className="np-mini-cat">Markets</span>
                <p>Sensex &amp; Nifty hit fresh highs led by banking and IT stocks</p>
              </div>
              <div className="np-mini-card">
                <span className="np-mini-cat">Sports</span>
                <p>Squad announced for upcoming international test series</p>
              </div>
            </div>
          </div>

          <div className="np-portal-sidebar">
            <div className="np-video-widget">
              <div className="np-video-thumb">
                <span className="np-play-btn"><Play size={12} fill="currentColor" /></span>
                <span className="np-video-badge">Live TV</span>
              </div>
              <span className="np-video-caption">Evening Bulletin &bull; Watch Live</span>
            </div>
            <div className="np-trending-box">
              <div className="np-trending-title">
                <TrendingUp size={12} />
                <span>Trending Now</span>
              </div>
              <ul>
                <li>1. Metro Rail Phase-2 Route Map</li>
                <li>2. Startup Funding Report 2026</li>
                <li>3. Monsoon Forecast Update</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Front Overlapping Mockup: CMS Admin Dashboard */}
      <div className="np-mockup-window np-mockup-cms">
        <div className="np-window-bar">
          <div className="np-window-dots">
            <span className="dot dot-close" />
            <span className="dot dot-min" />
            <span className="dot dot-max" />
          </div>
          <span className="np-cms-bar-title">Bharat News &mdash; CMS Admin</span>
          <span className="np-cms-role-pill">Editor</span>
        </div>

        <div className="np-cms-body">
          <div className="np-cms-top-row">
            <div>
              <div className="np-cms-greeting">Newsroom Overview</div>
              <div className="np-cms-sub">All systems operational</div>
            </div>
            <span className="np-cms-new-btn">
              <Plus size={12} /> New Article
            </span>
          </div>

          <div className="np-cms-mini-stats">
            <div className="np-cms-stat">
              <FileText size={13} className="np-stat-icon purple" />
              <div>
                <strong>1,284</strong>
                <span>Articles</span>
              </div>
            </div>
            <div className="np-cms-stat">
              <Users size={13} className="np-stat-icon blue" />
              <div>
                <strong>18</strong>
                <span>Reporters</span>
              </div>
            </div>
            <div className="np-cms-stat">
              <Eye size={13} className="np-stat-icon pink" />
              <div>
                <strong>2.4M</strong>
                <span>Views</span>
              </div>
            </div>
          </div>

          <div className="np-cms-queue">
            <div className="np-cms-queue-row">
              <span className="np-queue-title">Budget Session Highlights</span>
              <span className="np-status-pill published">
                <CheckCircle2 size={10} /> Published
              </span>
            </div>
            <div className="np-cms-queue-row">
              <span className="np-queue-title">EV Policy State Rollout</span>
              <span className="np-status-pill review">In Review</span>
            </div>
            <div className="np-cms-queue-row">
              <span className="np-queue-title">Weekend Tech Roundup</span>
              <span className="np-status-pill draft">Draft</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsPortalMockups;
