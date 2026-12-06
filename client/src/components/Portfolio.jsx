import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowRight } from 'lucide-react';

const portfolioProjects = [
  {
    id: 1,
    title: "Enterprise Analytics Platform",
    category: "enterprise",
    categoryLabel: "Enterprise",
    image: "/project-analytics.png",
    description: "Real-time data visualization dashboard for a Fortune 500 company. Slashes report aggregation time by 75%.",
    details: "Architected a high-throughput streaming pipeline and interactive React dashboard capable of rendering 100K+ live data points without UI jank, complete with role-based access control and automated PDF executive exports.",
    metrics: [
      { label: "Time Saved", value: "75%" },
      { label: "Daily Users", value: "10K+" }
    ],
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    image: "/project-ecommerce.png",
    description: "Custom vendor marketplace connecting local merchants with retail consumers. Handled $2M+ in transactions in year 1.",
    details: "Built a multi-vendor storefront and merchant portal using Next.js SSR for instant page loads and SEO, integrated with Stripe Connect split payouts, real-time inventory sync, and containerized microservices.",
    metrics: [
      { label: "Revenue", value: "$2M+" },
      { label: "Vendors", value: "500+" }
    ],
    tech: ["Next.js", "Stripe", "MongoDB", "Docker"],
  },
  {
    id: 3,
    title: "Learning Management System",
    category: "education",
    categoryLabel: "Education",
    image: "/project-lms.png",
    description: "Interactive online academy software featuring WebRTC video rooms, online test grading, and learning progress tracks.",
    details: "Engineered low-latency live classroom sessions with WebRTC, automated quiz evaluation, cohort analytics, and resilient Redis-backed session caching supporting 50,000+ active learners.",
    metrics: [
      { label: "Students", value: "50K+" },
      { label: "Satisfaction", value: "95%" }
    ],
    tech: ["Vue.js", "Python", "Redis", "WebRTC"],
  }
];

function Portfolio({ toggleModal }) {
  const [portfolioFilter, setPortfolioFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = portfolioFilter === 'all' 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.category === portfolioFilter);

  // Helper to format tab filter label nicely
  const getFilterLabel = (val) => {
    if (val === 'all') return 'All Projects';
    if (val === 'enterprise') return 'Enterprise';
    if (val === 'ecommerce') return 'E-Commerce';
    if (val === 'education') return 'Education';
    return val;
  };

  return (
    <section className="portfolio-section section-lg" id="portfolio">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-description">
            Real code architectures that solve tangible digital business problems.
          </p>

          <div className="portfolio-filter-bar-wrapper">
            <div className="portfolio-filter-bar">
              {['all', 'enterprise', 'ecommerce', 'education'].map(filterVal => (
                <button
                  key={filterVal}
                  className={`filter-btn ${portfolioFilter === filterVal ? 'active' : ''}`}
                  onClick={() => setPortfolioFilter(filterVal)}
                >
                  {getFilterLabel(filterVal)}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="portfolio-cards-wrapper-premium">
          <div key={portfolioFilter} className="portfolio-grid-premium fade-in-grid">
            {filteredProjects.map(project => (
              <div key={project.id} className={`project-card-premium ${project.category}`}>
                {/* Visual hover spotlight blur overlay */}
                <div className="project-card-spotlight"></div>
                
                <div className="project-image-container">
                  <img src={project.image} alt={project.title} className="project-image-premium" />
                  <div className="project-image-overlay-gradient"></div>
                  
                  <div className="project-floating-status">
                    <span className="status-badge-premium success">Completed</span>
                    <span className="project-category-tag-premium">{project.categoryLabel}</span>
                  </div>
                </div>
                
                <div className="project-content-premium">
                  <h3 className="project-title-premium">{project.title}</h3>
                  <p className="project-description-premium">{project.description}</p>
                  
                  <div className="project-metrics-premium">
                    {project.metrics.map((met, idx) => (
                      <div key={idx} className="metric-item-premium">
                        <span className="metric-value-premium">{met.value}</span>
                        <span className="metric-label-premium">{met.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="project-tech-tags">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="project-tech-badge">{t}</span>
                    ))}
                  </div>
                  
                  <div className="project-footer-link">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="project-link-premium"
                    >
                      View Case Study
                      <span className="arrow-icon">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && createPortal(
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content case-study-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              <X size={20} />
            </button>
            <div className="case-study-hero">
              <img src={selectedProject.image} alt={selectedProject.title} />
              <div className="case-study-hero-overlay"></div>
            </div>
            <div className="case-study-body">
              <div className="case-study-meta">
                <span className="status-badge-premium success">Completed</span>
                <span className="project-category-tag-premium">{selectedProject.categoryLabel}</span>
              </div>
              <h3 className="case-study-title">{selectedProject.title}</h3>
              <p className="case-study-desc">{selectedProject.details}</p>

              <div className="case-study-highlights">
                {selectedProject.metrics.map((met, idx) => (
                  <div key={idx} className="metric-item-premium">
                    <span className="metric-value-premium">{met.value}</span>
                    <span className="metric-label-premium">{met.label}</span>
                  </div>
                ))}
              </div>

              <div className="project-tech-tags">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="project-tech-badge">{t}</span>
                ))}
              </div>

              <div className="case-study-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    setSelectedProject(null);
                    if (toggleModal) toggleModal();
                  }}
                >
                  <span>Build Something Similar</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

export default Portfolio;
