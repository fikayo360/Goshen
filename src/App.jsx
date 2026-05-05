import { useState, useEffect } from "react";


/* ── Navigation Data ────────────────────────────────────── */
const NAV_LINKS = [
  { href: "#home",       label: "Home" },
  { href: "#about",      label: "About" },
  { href: "#membership", label: "Membership" },
  { href: "#loans",      label: "Loans" },
  { href: "#savings",    label: "Savings" },
  { href: "#faq",        label: "FAQ" },
  { href: "#contact",    label: "Contact" },
];

/* ── Static Content ─────────────────────────────────────── */
const VALUES = [
  { icon: "⚖️", title: "Integrity",       text: "We uphold honesty and ethical conduct in every transaction and relationship within our cooperative." },
  { icon: "🔍", title: "Transparency",    text: "Open books, clear processes and honest communication with every member at all times." },
  { icon: "🌱", title: "Stewardship",     text: "Responsible management of member resources and prudent decisions for collective long-term growth." },
  { icon: "🤝", title: "Mutual Support",  text: "We stand together — sharing burdens, celebrating milestones and lifting one another in need." },
];

const LOAN_TYPES = [
  {
    icon: "🏠",
    title: "Emergency Loan",
    text: "Fast-tracked support for urgent personal or family needs.",
    features: ["Up to 3× monthly savings", "1–3 month repayment", "Minimal documentation", "Approved within 48 hrs"],
    featured: false,
  },
  {
    icon: "📈",
    title: "Development Loan",
    text: "Invest in your business, education or personal growth.",
    features: ["Up to 6× monthly savings", "3–12 month repayment", "Moderate documentation", "Guaranteed by 2 members"],
    featured: true,
  },
  {
    icon: "🎓",
    title: "School Fees Loan",
    text: "Timely support so education is never interrupted.",
    features: ["Up to 4× monthly savings", "2–6 month repayment", "School letter required", "Quick turnaround"],
    featured: false,
  },
];

const PROCESS_STEPS = [
  { num: "01", label: "Submit Application", text: "Fill the Google Form with your details and loan purpose." },
  { num: "02", label: "Document Review",    text: "The welfare committee verifies eligibility and documents." },
  { num: "03", label: "Board Approval",     text: "Applications reviewed at the next scheduled meeting." },
  { num: "04", label: "Disbursement",       text: "Loan credited directly to your account upon approval." },
];

const FAQS = [
  {
    q: "Who can join the cooperative?",
    a: "Any confirmed member of Goshen who is in good standing and commits to the monthly savings contribution may join. A letter of recommendation from the church leadership may be required.",
  },
  {
    q: "Who can apply for a loan?",
    a: "Only registered, dues-paying members of the cooperative are eligible to apply. Members must have completed at least 3 consecutive months of contributions before applying.",
  },
  {
    q: "How long does loan approval take?",
    a: "Emergency loans are reviewed within 48 hours. Development and school fees loans are presented at the next scheduled board meeting, which holds once a month.",
  },
  {
    q: "What documents are required to apply?",
    a: "You will need a valid ID (church ID or government-issued), your most recent 3-month savings statement, a completed loan application form, and a guarantor letter from at least one fellow member.",
  },
  {
    q: "Can non-members apply for a loan?",
    a: "No. Loans are an exclusive benefit for cooperative members only. We encourage non-members to first become members and begin contributing before applying.",
  },
  {
    q: "Who do I contact for more information?",
    a: "You can reach our welfare officer via WhatsApp at +234 800 000 0000, email us at coop@firstchurch.org, or speak to any executive member after Sunday service.",
  },
];

const MARQUEE_ITEMS = [
  "Building Financial Community", "✦",
  "Savings & Loans", "✦",
  "Trust & Growth", "✦",
  "Goshen Cooperative", "✦",
];

/* ─────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────── */
function Navbar({ scrolled, menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--top"}`}>
        <div className="navbar__inner">

          {/* Logo */}
          <a href="#home" className="navbar__logo" onClick={closeMenu}>
            <span className="navbar__logo-name">Goshen</span>
            <span className="navbar__logo-sub">Cooperative Society</span>
          </a>

          {/* Desktop links */}
          <div className="navbar__links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="navbar__link">{l.label}</a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* Fullscreen mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} role="dialog" aria-label="Navigation">
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="mobile-menu__link"
            onClick={closeMenu}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   MARQUEE STRIP
───────────────────────────────────────────────────────── */
function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-inner">
        {doubled.map((t, i) => (
          <span key={i} className="marquee-text">{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   HERO
───────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" />
      <div className="hero__pattern" />
      <div className="hero__gold-bar" />

      <div className="hero__content">
        <span className="hero__eyebrow">Goshen Cooperative Society</span>

        <h1 className="hero__title">
          Building
          <span className="hero__title-accent"> Financial</span>{" "}
          Trust
        </h1>

        <p className="hero__subtitle">
          Building financial support, trust, and growth within our church
          community — one member at a time.
        </p>

        <div className="hero__actions">
          <a
            href="https://docs.google.com/forms/d/14rZtk7HdUJDsWLK8qDmnuPzP_O2Km2aQRYbtr2zO0ug/edit?usp=forms_home&ouid=118089902455658218329&ths=true"
            target="_blank"
            rel="noreferrer"
            className="btn btn--accent btn--lg"
          >
            Apply for a Loan
          </a>
          <a href="https://docs.google.com/forms/d/1WT_gCeyxjzkD7uZOY9XMV0q6cBTxGRUcxPaTu_PpXS8/edit" className="btn btn--ghost btn--lg">
            Become a Member
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="4" y="1" width="6" height="12" rx="3"
            stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <circle cx="7" cy="4.5" r="1.75" fill="rgba(201,168,76,0.7)" />
          <path d="M3 17l4 4 4-4"
            stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="section section--light">
      <div className="container">
        <span className="eyebrow">Our Story</span>
        <h2 className="section-title">Who We Are</h2>
        <hr className="gold-rule" />

        <div className="about-body">

          {/* Left — intro + mission/vision */}
          <div className="about-intro">
            <p>
              Goshen Cooperative Society was founded by members of First
              Church with a singular vision — to create a trusted, faith-based
              financial safety net where members can save, borrow, and grow
              together. Rooted in biblical stewardship and community love, we
              believe that when we pool our resources with integrity, every
              member thrives.
            </p>

            <div className="mvv-stack">
              <div className="mvv-item">
                <div className="mvv-item__label">Our Mission</div>
                <p className="mvv-item__text">
                  To provide accessible, affordable, and transparent financial
                  services that empower church members to meet their needs and
                  pursue their aspirations with dignity.
                </p>
              </div>
              <div className="mvv-item">
                <div className="mvv-item__label">Our Vision</div>
                <p className="mvv-item__text">
                  A thriving church community where no member faces financial
                  hardship alone — a cooperative that models generosity, trust,
                  and shared prosperity.
                </p>
              </div>
            </div>
          </div>

          {/* Right — values */}
          <div>
            <span className="eyebrow">Core Values</span>
            <div className="values-grid">
              {VALUES.map((v) => (
                <div key={v.title} className="value-card">
                  <div className="value-card__icon">{v.icon}</div>
                  <div className="value-card__title">{v.title}</div>
                  <p className="value-card__text">{v.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   MEMBERSHIP
───────────────────────────────────────────────────────── */
function MembershipSection() {
  return (
    <section id="membership" className="section section--warm">
      <div className="container">
        <span className="eyebrow">Join Us</span>
        <h2 className="section-title">Membership</h2>
        <hr className="gold-rule" />

        <div className="membership-cards">

          <div className="mem-card">
            <div className="mem-card__icon-wrap">👥</div>
            <div className="mem-card__title">Who Can Join</div>
            <ul className="mem-card__list">
              <li className="mem-card__item">Confirmed members of Goshen</li>
              <li className="mem-card__item">Members in good standing with church leadership</li>
              <li className="mem-card__item">Individuals committed to consistent monthly savings</li>
              <li className="mem-card__item">Must be 18 years and above</li>
            </ul>
          </div>

          <div className="mem-card">
            <div className="mem-card__icon-wrap">📋</div>
            <div className="mem-card__title">Requirements</div>
            <ul className="mem-card__list">
              <li className="mem-card__item">Completed membership application form</li>
              <li className="mem-card__item">Valid government-issued ID or church ID</li>
              <li className="mem-card__item">One-time registration fee (as set by the board)</li>
              <li className="mem-card__item">Commitment to the monthly savings amount</li>
              <li className="mem-card__item">Agreement to the cooperative's constitution</li>
            </ul>
          </div>

          <div className="mem-card">
            <div className="mem-card__icon-wrap">🎁</div>
            <div className="mem-card__title">Member Benefits</div>
            <ul className="mem-card__list">
              <li className="mem-card__item">Access to low-interest cooperative loans</li>
              <li className="mem-card__item">Annual dividend on savings</li>
              <li className="mem-card__item">Emergency welfare support</li>
              <li className="mem-card__item">Financial literacy training</li>
              <li className="mem-card__item">Voting rights in general meetings</li>
              <li className="mem-card__item">Safe, structured savings culture</li>
            </ul>
          </div>

        </div>

        {/* CTA block */}
        <div className="membership-cta">
          <span className="eyebrow">Ready to Begin?</span>
          <h3 className="membership-cta__title">Join the Cooperative Today</h3>
          <p>
            Complete the membership form and one of our welfare officers will
            reach out within 3 working days to guide you through the onboarding
            process.
          </p>
          <a
            href="https://docs.google.com/forms/d/1WT_gCeyxjzkD7uZOY9XMV0q6cBTxGRUcxPaTu_PpXS8/edit"
            target="_blank"
            rel="noreferrer"
            className="btn btn--accent btn--lg"
          >
            Join the Cooperative →
          </a>
        </div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   LOANS
───────────────────────────────────────────────────────── */
function LoansSection() {
  return (
    <section id="loans" className="section section--light">
      <div className="container">

        {/* Intro */}
        <div className="loans-intro">
          <span className="eyebrow">Financial Assistance</span>
          <h2 className="section-title section-title--center">Cooperative Loans</h2>
          <hr className="gold-rule gold-rule--center" />
          <p>
            Our loan facility exists to meet real, pressing needs — from school
            fees to business capital. Affordable, fair, and accessible to every
            qualifying member.
          </p>
        </div>

        {/* Loan type cards */}
        <div className="loan-types-grid">
          {LOAN_TYPES.map((lt) => (
            <div
              key={lt.title}
              className={`loan-type-card${lt.featured ? " loan-type-card--featured" : ""}`}
            >
              {lt.featured && (
                <span className="loan-featured-badge">Most Requested</span>
              )}
              <div className="loan-type-card__icon">{lt.icon}</div>
              <div className="loan-type-card__title">{lt.title}</div>
              <p className="loan-type-card__text">{lt.text}</p>
              <ul className="mem-card__list">
                {lt.features.map((f) => (
                  <li key={f} className="mem-card__item">{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Detail panels */}
        <div className="loans-details-grid">
          <div className="detail-panel">
            <div className="detail-panel__title">
              <span>📄</span> Documents Required
            </div>
            <ul className="detail-list">
              <li>Valid ID (church or government-issued)</li>
              <li>Completed loan application form</li>
              <li>Last 3 months savings statement</li>
              <li>Guarantor letter from a fellow member</li>
              <li>Supporting document for loan purpose (e.g. school invoice)</li>
            </ul>
          </div>

          <div className="detail-panel">
            <div className="detail-panel__title">
              <span>✅</span> Eligibility Criteria
            </div>
            <ul className="detail-list">
              <li>Active member for at least 3 months</li>
              <li>No outstanding defaulted loan</li>
              <li>Monthly contributions up to date</li>
              <li>Loan amount within approved member limit</li>
              <li>At least one approved guarantor</li>
            </ul>
          </div>

          <div className="detail-panel">
            <div className="detail-panel__title">
              <span>📅</span> Repayment Expectations
            </div>
            <ul className="detail-list">
              <li>Repayment begins the month after disbursement</li>
              <li>Monthly deductions from savings or direct payment</li>
              <li>Early repayment is allowed at no extra cost</li>
              <li>Late payments attract a small penalty as per bylaws</li>
              <li>Persistent default may affect future loan eligibility</li>
            </ul>
          </div>

          <div className="detail-panel">
            <div className="detail-panel__title">
              <span>🛡️</span> Our Commitment to You
            </div>
            <ul className="detail-list">
              <li>Fair, reasonable interest rates set by the board</li>
              <li>No hidden charges or surprise fees</li>
              <li>Confidential handling of all applications</li>
              <li>Appeals process for declined applications</li>
              <li>Member welfare always prioritized</li>
            </ul>
          </div>
        </div>

        {/* Approval process */}
        <div className="loan-process">
          <div className="loan-process__title">The Approval Process</div>
          <div className="process-steps">
            {PROCESS_STEPS.map((s) => (
              <div key={s.num} className="process-step">
                <div className="process-step__num">{s.num}</div>
                <div className="process-step__label">{s.label}</div>
                <p className="process-step__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Big CTA */}
        <div className="loans-big-cta">
          <span className="loans-big-cta__eyebrow">Ready to Apply?</span>
          <div className="loans-big-cta__title">Apply for a Loan</div>
          <p className="loans-big-cta__text">
            Complete the loan application form. Our welfare team will review
            your request and be in touch promptly.
          </p>
          <a
            href="https://docs.google.com/forms/d/14rZtk7HdUJDsWLK8qDmnuPzP_O2Km2aQRYbtr2zO0ug/edit?usp=forms_home&ouid=118089902455658218329&ths=true"
            target="_blank"
            rel="noreferrer"
            className="btn btn--accent btn--xl"
          >
            Apply for a Loan →
          </a>
        </div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   SAVINGS
───────────────────────────────────────────────────────── */
function SavingsSection() {
  return (
    <section id="savings" className="section section--warm">
      <div className="container">
        <span className="eyebrow">Financial Discipline</span>
        <h2 className="section-title">Savings</h2>
        <hr className="gold-rule" />

        <div className="savings-layout">

          <div className="savings-feature">
            <span className="savings-feature__eyebrow">Build Your Future</span>
            <h3 className="savings-feature__title">
              A Culture of Consistent Saving
            </h3>
            <p className="savings-feature__text">
              Regular contributions are the heartbeat of our cooperative. When
              every member saves consistently, the pool grows — enabling us to
              serve one another more generously. We believe financial discipline
              is an act of worship and community love.
            </p>
          </div>

          <div className="savings-panels">

            <div className="savings-panel">
              <div className="savings-panel__title">
                <span>💰</span> Monthly Contributions
              </div>
              <ul className="detail-list">
                <li>Fixed monthly amount determined by the board</li>
                <li>Paid by the last Sunday of each month</li>
                <li>Direct bank transfer or in-person payment</li>
                <li>Receipts issued for every payment</li>
              </ul>
            </div>

            <div className="savings-panel">
              <div className="savings-panel__title">
                <span>📤</span> Withdrawal Guidelines
              </div>
              <ul className="detail-list">
                <li>Withdrawals processed at year-end or on exit</li>
                <li>Emergency withdrawal with board approval</li>
                <li>At least 30 days written notice required</li>
                <li>Outstanding loans must be cleared before withdrawal</li>
              </ul>
            </div>

            <div className="savings-panel">
              <div className="savings-panel__title">
                <span>📌</span> Member Responsibilities
              </div>
              <ul className="detail-list">
                <li>Pay monthly contributions promptly</li>
                <li>Notify the board of any payment challenges</li>
                <li>Attend quarterly general meetings</li>
                <li>Keep personal contact information updated</li>
                <li>Honour all loan repayment commitments</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   FAQ
───────────────────────────────────────────────────────── */
function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section id="faq" className="section section--light">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <span className="eyebrow">Got Questions?</span>
          <h2 className="section-title section-title--center">
            Frequently Asked Questions
          </h2>
          <hr className="gold-rule gold-rule--center" />
        </div>

        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`faq-item${openIdx === i ? " open" : ""}`}
            >
              <button
                className="faq-trigger"
                onClick={() => toggle(i)}
                aria-expanded={openIdx === i}
              >
                <span>{faq.q}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-body">
                <p className="faq-answer">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────────────────── */
function ContactSection() {
  return (
    <section id="contact" className="section section--warm">
      <div className="container">
        <span className="eyebrow">Get in Touch</span>
        <h2 className="section-title">Contact Us</h2>
        <hr className="gold-rule" />

        <div className="contact-grid">

          {/* Contact info list */}
          <div className="contact-info">

            <div className="contact-item">
              <div className="contact-item__icon-wrap">📞</div>
              <div>
                <div className="contact-item__label">Phone</div>
                <p className="contact-item__value">
                  <a href="tel:+2348000000000">+234 800 000 0000</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item__icon-wrap">💬</div>
              <div>
                <div className="contact-item__label">WhatsApp</div>
                <p className="contact-item__value">
                  <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer">
                    +234 7064456183
                  </a>
                  <br />
                  <small>Quickest way to reach us</small>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item__icon-wrap">✉️</div>
              <div>
                <div className="contact-item__label">Email</div>
                <p className="contact-item__value">
                  <a href="mailto:coop@firstchurch.org">coop@firstchurch.org</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item__icon-wrap">📍</div>
              <div>
                <div className="contact-item__label">Church Address</div>
                <p className="contact-item__value">
                  1 Goshen Drive,<br />
                  Victoria Island, Lagos, Nigeria.
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item__icon-wrap">🗓️</div>
              <div>
                <div className="contact-item__label">Meeting Days</div>
                <p className="contact-item__value">
                  Board Meetings: Last Saturday of every month<br />
                  <small>General meetings: Quarterly (announced in church)</small>
                </p>
              </div>
            </div>

          </div>

          {/* CTA card */}
          <div className="contact-card">
            <span className="contact-card__eyebrow">We'd love to hear from you</span>
            <h3 className="contact-card__title">
              Have a Question or Ready to Join?
            </h3>
            <p className="contact-card__text">
              Whether you want to become a member, apply for a loan, or just
              want to learn more — our welfare team is always available to help.
            </p>
            <div className="contact-card__btns">
              <a
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noreferrer"
                className="btn btn--accent btn--lg"
              >
                💬 WhatsApp Us
              </a>
              <a
                href="mailto:coop@firstchurch.org"
                className="btn btn--ghost btn--lg"
              >
                ✉️ Send Email
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">

          <div className="footer__brand">
            <div className="footer__brand-name">Goshen</div>
            <div className="footer__brand-sub">Cooperative Society</div>
            <p className="footer__brand-text">
              Building financial support, trust, and growth within our church
              community. Founded on faith, integrity, and mutual care.
            </p>
          </div>

          <div className="footer__cols">
            <div>
              <div className="footer__col-title">Quick Links</div>
              <ul className="footer__links">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="footer__link">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer__col-title">Take Action</div>
              <ul className="footer__links">
                <li>
                  <a href="https://forms.google.com" target="_blank" rel="noreferrer" className="footer__link">
                    Apply for a Loan →
                  </a>
                </li>
                <li>
                  <a href="https://forms.google.com" target="_blank" rel="noreferrer" className="footer__link">
                    Become a Member →
                  </a>
                </li>
                <li>
                  <a href="mailto:coop@firstchurch.org" className="footer__link">Email Us</a>
                </li>
                <li>
                  <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer" className="footer__link">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Goshen Cooperative Society. All rights reserved.
          </p>
          <p className="footer__copy">Built with faith &amp; community</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────────────────── */
export default function App() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <Navbar
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <MembershipSection />
        <LoansSection />
        <SavingsSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
