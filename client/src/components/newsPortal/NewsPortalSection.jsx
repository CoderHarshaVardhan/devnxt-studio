import React from 'react';
import {
  Newspaper,
  FileEdit,
  FolderTree,
  Users,
  Video,
  Megaphone,
  Search,
  Palette,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Database,
  Server,
  Cloud,
  Code2,
  Rocket,
  Smartphone,
  Layers,
  TrendingUp,
  Headphones,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  CalendarClock,
} from 'lucide-react';
import { NEWS_PORTAL_OFFER } from '../../config/newsPortalOffer';
import NewsPortalMockups from './NewsPortalMockups';
import NewsPortalDashboardPreview from './NewsPortalDashboardPreview';
import './NewsPortal.css';

const portalFeatures = [
  {
    icon: FileEdit,
    title: 'Content Management System',
    accent: 'purple',
    items: [
      'Create, edit, save and publish articles.',
      'Draft and published article management.',
      'Rich-text content editor.',
      'Centralized content management.',
    ],
  },
  {
    icon: FolderTree,
    title: 'Categories & Sections',
    accent: 'blue',
    items: [
      'Manage news categories and subcategories.',
      'Organize politics, sports, business, entertainment, technology and local news.',
      'Control homepage sections and navigation.',
    ],
  },
  {
    icon: Users,
    title: 'Editorial & Reporter Management',
    accent: 'violet',
    items: [
      'Manage journalists and reporters.',
      'Role-based access permissions.',
      'Admin, editor, reporter and author roles.',
      'Article review and approval workflows.',
    ],
  },
  {
    icon: Video,
    title: 'Media Management',
    accent: 'pink',
    items: [
      'Upload and manage images and videos.',
      'YouTube video integration.',
      'Live TV and video support.',
      'Short videos and reels management.',
    ],
  },
  {
    icon: Megaphone,
    title: 'Advertisement Management',
    accent: 'amber',
    items: [
      'Manage website banners.',
      'Advertisement placements.',
      'Google AdSense integration support.',
      'Control promotional content.',
    ],
  },
  {
    icon: Search,
    title: 'SEO & Performance',
    accent: 'emerald',
    items: [
      'SEO-friendly article URLs.',
      'Metadata and search engine optimization.',
      'Mobile-friendly layouts.',
      'Performance-focused architecture.',
    ],
  },
  {
    icon: Palette,
    title: 'Customization',
    accent: 'cyan',
    items: [
      'Custom website branding.',
      'Custom colors, layouts and navigation.',
      'Configurable homepage sections.',
      'Expandable functionality.',
    ],
  },
];

const whyDevNxtPoints = [
  'Built using modern technologies.',
  'No dependency on third-party CMS platforms.',
  'No WordPress or Joomla dependency.',
  'Complete ownership of website data.',
  'Independent hosting architecture.',
  'Fully customizable and scalable.',
  'Responsive and modern UI.',
  'Ongoing support and future enhancements.',
];

const controlPillars = [
  'Articles',
  'Categories',
  'Reporters',
  'Media',
  'Advertisements',
  'Publishing Operations',
];

const portalTechStack = [
  {
    name: 'React',
    role: 'Frontend & Interactive CMS',
    description:
      'Component-driven public news interface and responsive editorial dashboard engineered for fast page transitions.',
    icon: Code2,
    tone: 'blue',
  },
  {
    name: 'Node.js & Express',
    role: 'Backend API & Workflows',
    description:
      'High-concurrency REST APIs powering article publishing, role-based access control, and media routing.',
    icon: Server,
    tone: 'emerald',
  },
  {
    name: 'MongoDB',
    role: 'Database Architecture',
    description:
      'Flexible document storage for articles, categories, reporter profiles, ad slots, and publishing states.',
    icon: Database,
    tone: 'purple',
  },
  {
    name: 'Cloud Infrastructure',
    role: 'Hosting, CDN & Media',
    description:
      'Independent cloud deployment with SSL, automated backups, and scalable delivery for traffic spikes.',
    icon: Cloud,
    tone: 'pink',
  },
];

const developmentBenefits = [
  { icon: Rocket, label: 'Quick Setup & Go Live' },
  { icon: ShieldCheck, label: 'Secure & Reliable' },
  { icon: Smartphone, label: 'Mobile Responsive' },
  { icon: Layers, label: 'Scalable Architecture' },
  { icon: TrendingUp, label: 'Future Enhancements' },
  { icon: Headphones, label: 'Support & Maintenance' },
];

function NewsPortalSection() {
  const {
    originalPrice,
    offerPrice,
    discountLabel,
    offerHeadline,
    validityLabel,
    isActive,
    companyName,
    websiteUrl,
    websiteDisplay,
    phoneDisplay,
    phoneHref,
    whatsappUrl,
  } = NEWS_PORTAL_OFFER;

  return (
    <section className="np-wrapper section-lg" id="news-portal">
      <div className="np-grid-overlay" aria-hidden="true" />
      <div className="np-bg-glow np-bg-glow-1" aria-hidden="true" />
      <div className="np-bg-glow np-bg-glow-2" aria-hidden="true" />

      <div className="container">
        {/* 1. News Portal Service Hero */}
        <div className="np-hero-grid">
          <div className="np-hero-content">
            <div className="np-service-badge">
              <Newspaper size={15} />
              <span>News Portal Website Development</span>
            </div>

            <h2 className="np-hero-title">
              Launch Your Own{' '}
              <span className="text-gradient">Professional News Portal</span>
            </h2>

            <p className="np-hero-description">
              Build your own digital news platform with a powerful content management system. Publish stories, manage reporters, organize categories, control advertisements and run your entire newsroom from one centralized dashboard.
            </p>

            <div className="np-hero-actions">
              <a href="#news-portal-pricing" className="btn btn-primary btn-lg np-btn-glow">
                Get Your News Portal
                <ArrowRight size={18} />
              </a>
              <a href="#news-portal-features" className="btn btn-secondary btn-lg">
                Explore Features
              </a>
            </div>
          </div>

          <NewsPortalMockups />
        </div>

        {/* 2. Special Launch Pricing */}
        {isActive && (
          <div className="np-pricing-banner fade-in-up" id="news-portal-pricing">
            <div className="np-pricing-glow" aria-hidden="true" />
            <div className="np-pricing-left">
              <span className="np-offer-pill">
                <Sparkles size={14} />
                {offerHeadline}
              </span>
              <h3>Complete News Portal + Custom CMS</h3>
              <p>
                Everything you need to launch, publish, monetize, and scale your digital newsroom with zero third-party CMS lock-in.
              </p>
              <div className="np-validity-note">
                <CalendarClock size={14} />
                <span>{validityLabel}</span>
              </div>
            </div>

            <div className="np-pricing-right">
              <div className="np-price-card">
                <span className="np-discount-badge">{discountLabel}</span>
                <div className="np-price-row">
                  <span className="np-original-price" aria-label={`Actual price ${originalPrice}`}>
                    {originalPrice}
                  </span>
                  <span className="np-offer-price">{offerPrice}</span>
                </div>
                <span className="np-price-subtext">One-time launch package &bull; Full ownership</span>
                <a href="#news-portal-cta" className="btn btn-primary np-price-cta">
                  Claim {offerPrice} Launch Offer
                </a>
              </div>
            </div>
          </div>
        )}

        {/* 3. Complete News Portal Features */}
        <div className="np-sub-section" id="news-portal-features">
          <div className="section-header">
            <span className="section-badge">Complete Feature Suite</span>
            <h3 className="section-title">
              Everything Your <span className="text-gradient">Digital Newsroom</span> Needs
            </h3>
            <p className="section-description">
              Purpose-built modules for fast breaking news publishing, editorial governance, multimedia, and ad monetization.
            </p>
          </div>

          <div className="np-features-grid">
            {portalFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isWide = index === portalFeatures.length - 1;
              return (
                <div
                  key={feature.title}
                  className={`np-feature-card ${feature.accent} ${isWide ? 'np-feature-card-wide' : ''}`}
                >
                  <div className="np-feature-card-head">
                    <div className="np-feature-icon-box">
                      <Icon size={24} strokeWidth={1.6} />
                    </div>
                    <h4>{feature.title}</h4>
                  </div>
                  <ul className="np-feature-list">
                    {feature.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} className="np-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Powerful Admin Dashboard Preview */}
        <NewsPortalDashboardPreview />

        {/* 5. Why Choose DevNxt Studio */}
        <div className="np-sub-section" id="news-portal-why">
          <div className="np-why-card">
            <div className="np-why-left">
              <span className="section-badge">Why Choose DevNxt Studio?</span>
              <h3 className="np-why-title">
                Your website. Your content.{' '}
                <span className="text-gradient">Your control.</span>
              </h3>
              <p className="np-why-desc">
                Unlike generic templates or plugin-heavy platforms, our custom-engineered news portal gives your organization complete sovereignty over your digital publication.
              </p>

              <div className="np-control-pills">
                {controlPillars.map((pillar) => (
                  <span key={pillar} className="np-control-pill">
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            <div className="np-why-right">
              <ul className="np-why-list">
                {whyDevNxtPoints.map((point) => (
                  <li key={point} className="np-why-item">
                    <CheckCircle2 size={18} className="np-why-check" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6. Technology Stack */}
        <div className="np-sub-section" id="news-portal-tech">
          <div className="section-header">
            <span className="section-badge">Modern Architecture</span>
            <h3 className="section-title">
              Technology <span className="text-gradient">Stack</span>
            </h3>
            <p className="section-description">
              Engineered with the exact production stack powering DevNxt Studio&apos;s web applications.
            </p>
          </div>

          <div className="np-tech-grid">
            {portalTechStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <div key={tech.name} className={`np-tech-card ${tech.tone}`}>
                  <div className="np-tech-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>
                  <span className="np-tech-role">{tech.role}</span>
                  <h4>{tech.name}</h4>
                  <p>{tech.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 7. Development Benefits (Horizontal Strip) */}
        <div className="np-sub-section">
          <div className="np-benefits-strip" aria-label="Development benefits">
            {developmentBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.label} className="np-benefit-pill">
                  <span className="np-benefit-icon">
                    <Icon size={18} />
                  </span>
                  <span>{benefit.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 8. Final Pricing CTA Section */}
        <div className="np-final-cta fade-in-up" id="news-portal-cta">
          <div className="np-final-cta-glow" aria-hidden="true" />
          <span className="np-offer-pill">
            <Sparkles size={14} />
            {offerHeadline}
          </span>
          <h3 className="np-final-cta-title">
            Ready to Launch Your Own <span className="text-gradient">News Portal?</span>
          </h3>
          <p className="np-final-cta-desc">
            Get a complete, professionally developed news portal with a powerful CMS at an exclusive launch price.
          </p>

          <div className="np-final-price-box">
            <span className="np-original-price">{originalPrice}</span>
            <span className="np-offer-price">{offerPrice}</span>
            <span className="np-discount-badge">{discountLabel}</span>
          </div>

          <div className="np-final-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg np-btn-whatsapp"
            >
              <MessageCircle size={19} />
              WhatsApp Us
            </a>
            <a href={phoneHref} className="btn btn-secondary btn-lg np-btn-call">
              <PhoneCall size={19} />
              Call Now &bull; {phoneDisplay}
            </a>
          </div>

          <div className="np-final-meta">
            <span>{companyName}</span>
            <span>&bull;</span>
            <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
              {websiteDisplay}
            </a>
            <span>&bull;</span>
            <span>{validityLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsPortalSection;
