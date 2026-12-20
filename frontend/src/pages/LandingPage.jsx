
import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Play,
  Megaphone,
  Search,
  BarChart3,
  WandSparkles
} from "lucide-react";
import "./LandingPage.css";

function BrandLogo() {
  return (
    <div className="landing-brand">
      <div className="landing-logo">
        <svg viewBox="0 0 100 100">
          <g fill="none" stroke="#ff9a52" strokeWidth="1.5">
            <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(-15 50 50)" />
            <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(55 50 50)" />
            <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(-55 50 50)" />
          </g>
          <path
            d="M50 27 C55 42 58 45 73 50 C58 55 55 58 50 73 C45 58 42 55 27 50 C42 45 45 42 50 27Z"
            fill="#ff7900"
          />
          <g fill="#ff9a52">
            <circle cx="13" cy="42" r="2.5" />
            <circle cx="79" cy="16" r="2.5" />
            <circle cx="87" cy="68" r="2" />
          </g>
        </svg>
      </div>
      <span>Market</span><strong>AI</strong>
    </div>
  );
}

const features = [
  {
    icon: WandSparkles,
    title: "AI Content Studio",
    description: "Create engaging content for Instagram, Facebook and LinkedIn."
  },
  {
    icon: Megaphone,
    title: "Campaign Management",
    description: "Create, manage and monitor your marketing campaigns."
  },
  {
    icon: Search,
    title: "SEO Analysis",
    description: "Analyze website SEO elements and discover improvements."
  },
  {
    icon: BarChart3,
    title: "Marketing Analytics",
    description: "Understand your marketing performance in one workspace."
  }
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-navbar">
        <Link to="/" className="landing-brand-link">
          <BrandLogo />
        </Link>

        <nav className="landing-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="landing-login">Log in</Link>
          <Link to="/register" className="landing-nav-button">
            Get started
          </Link>
        </div>
      </header>

      <main>
        <section className="landing-hero" id="home">
          <div className="landing-hero-content">
            <div className="landing-eyebrow">
              <Sparkles size={15} /> THE AI MARKETING WORKSPACE
            </div>

            <h1>
              Transform Your
              <span> Marketing with AI</span>
            </h1>

            <h3>Smarter Marketing, Powered by AI</h3>

            <p>
              Create content, launch campaigns, and understand what drives
              your marketing in one AI-powered workspace.
            </p>

            <div className="landing-hero-buttons">
              <Link to="/register" className="landing-primary-button">
                Get started <ArrowRight size={18} />
              </Link>

              <Link to="/login" className="landing-secondary-button">
                <Play size={16} /> Explore dashboard
              </Link>
            </div>

            <div className="landing-trust-line">
              <span>✦</span> Your marketing, all in one place.
            </div>
          </div>

          <div className="landing-hero-art">
            <div className="landing-art-glow"></div>
            <div className="landing-orbit orbit-one"></div>
            <div className="landing-orbit orbit-two"></div>
            <div className="landing-orbit orbit-three"></div>
            <div className="landing-art-star">✦</div>
            <div className="landing-art-dot dot-one"></div>
            <div className="landing-art-dot dot-two"></div>
            <div className="landing-art-dot dot-three"></div>

            <div className="landing-stat-card">
              <span>Marketing workspace</span>
              <strong>One place.</strong>
              <small>Smarter decisions with AI.</small>
            </div>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span>WHAT YOU CAN DO</span>
            <h2>Everything you need to market smarter.</h2>
            <p>Powerful tools to simplify your digital marketing workflow.</p>
          </div>

          <div className="landing-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="landing-feature-card" key={feature.title}>
                  <div className="landing-feature-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-about" id="about">
          <span>ABOUT MARKETAI</span>
          <h2>Make your marketing work smarter.</h2>
          <p>
            MarketAI brings content creation, campaign management, SEO
            analysis and marketing insights together in a single workspace.
          </p>
          <Link to="/register" className="landing-primary-button">
            Start with MarketAI <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <BrandLogo />
        <span>© 2026 MarketAI. All rights reserved.</span>
      </footer>
    </div>
  );
}
