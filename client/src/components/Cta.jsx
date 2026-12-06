import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

function Cta({ toggleModal }) {
  return (
    <section className="cta-section section-lg" id="contact">
      <div className="container">
        <div className="cta-content">
          <span className="section-badge">
            <Sparkles size={13} style={{ marginRight: 6, verticalAlign: '-2px' }} />
            Start Building Today
          </span>
          <h2 className="cta-title">
            Ready to Upgrade Your <span className="text-gradient">Digital Assets?</span>
          </h2>
          <p className="cta-description">
            Let's build reliable scalable software systems that accelerate your organizational output.
          </p>
          <div className="cta-actions">
            <button onClick={toggleModal} className="btn btn-primary btn-lg">
              <span>Start Your Project</span>
              <ArrowRight size={18} />
            </button>
            <a href="#portfolio" className="btn btn-secondary btn-lg">
              View Our Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cta;
