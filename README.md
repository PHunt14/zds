# Zion Digital Services

Professional web design and development services. Custom websites, booking platforms, and SaaS solutions built with modern frameworks and cloud infrastructure.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules + CSS Variables
- **Hosting**: AWS Amplify (planned)
- **Node**: v22.x

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page — value proposition, featured capabilities, CTA |
| Services | `/services` | Service tiers, pricing, setup fees, referral program |
| Contact | `/contact` | Contact form and business information |

---

## Project Structure

```
zds/
├── app/
│   ├── components/          # Shared UI components (Navbar, Footer)
│   │   ├── Navbar.jsx
│   │   ├── Navbar.module.css
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   ├── contact/             # Contact page
│   │   ├── page.jsx
│   │   └── page.module.css
│   ├── services/            # Services page
│   │   ├── page.jsx
│   │   └── page.module.css
│   ├── styles/              # Global styles and CSS variables
│   │   ├── globals.css
│   │   └── variables.css
│   ├── layout.jsx           # Root layout (html, body, nav, footer)
│   ├── page.jsx             # Home page
│   └── page.module.css
├── public/                  # Static assets (favicon, og-image, etc.)
├── jsconfig.json
├── next.config.js
├── package.json
└── README.md
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm run start
```

---

## Deployment

Planned deployment via AWS Amplify with automatic CI/CD from Git. Domain will be configured through Route 53 or external registrar with CNAME.

---

## Service Offerings

### 1. Custom Websites

Marketing and brochure sites built from scratch. No templates, no page builders.

- Responsive design (mobile, tablet, desktop)
- SEO-friendly structure with semantic HTML
- Performance optimization (Core Web Vitals)
- Contact forms with email delivery
- Analytics integration (GA4)
- SSL, domain configuration, and hosting setup

**Tech**: Next.js or static HTML/CSS, CSS Modules or Tailwind, AWS Amplify or Vercel

**Ideal for**: Small businesses, service providers, portfolio sites

---

### 2. Booking Platforms

Custom scheduling and appointment systems with payment processing.

- Multi-step booking flow (vendor → service → time → checkout)
- Staff scheduling with availability logic
- Online payments (Square, Stripe) with multi-party splits
- SMS + email notifications
- Vendor/admin dashboard with role-based access
- Service catalog management

**Tech**: Next.js, AWS Amplify Gen 2, DynamoDB, Cognito, Square/Stripe, SNS/SES

**Ideal for**: Multi-vendor businesses, salons, spas, anyone outgrowing Vagaro/Mindbody

---

### 3. SaaS Applications

Full-stack cloud applications with dashboards, APIs, and integrations.

- User authentication and session management
- Role-based dashboards
- RESTful or GraphQL APIs
- Third-party integrations
- CI/CD pipeline and monitoring

**Tech**: Next.js, AWS (Lambda, API Gateway, DynamoDB, Cognito), Terraform/CDK

**Ideal for**: Businesses with unique workflow requirements, MVPs, internal tools

---

### 4. Ongoing Maintenance & Support

Platform management for existing applications.

- Hosting and infrastructure management
- Dependency and security updates
- Uptime monitoring with alerting
- Incident response (SLA-based)
- Minor bug fixes within retainer hours

---

## Pricing

### Monthly Retainer Tiers

| Tier | Monthly | What's Included |
|------|---------|-----------------|
| **Baseline** | $1,500 – $2,000/mo | Hosting + management + monitoring + minor fixes (~5 hrs/mo) |
| **Standard** | $2,500 – $3,500/mo | Above + feature development retainer (~10–15 hrs/mo) |
| **Full Service** | $4,000 – $5,000/mo | Above + priority support, analytics, onboarding, training |

**Floor price: $1,500/mo.** Below this, the economics don't work long-term.

### Setup Fees (One-Time)

| Project Type | Fee Range |
|--------------|-----------|
| Brochure / Marketing Site | $2,000 – $5,000 |
| Custom Booking Platform | $5,000 – $8,000 |
| Full SaaS Application | $10,000+ |

### Hourly Rates

| Rate Type | Price |
|-----------|-------|
| Standard (new client) | $125–150/hr |
| Loyalty / Referral (existing) | $100/hr |

Hourly work covers feature development or changes outside the monthly retainer scope.

---

## Referral Discount Program

Bring in new clients, save on your monthly rate. No cap.

| Referral Type | Discount Per Referral |
|---------------|----------------------|
| **Standard** (any signed client) | 5% off monthly rate |
| **Same-Level** (client at $800+/mo) | 10% off monthly rate |

### Rules

- Referral must sign and pay for at least 3 months to count
- Discounts are permanent once earned
- Applies to base monthly rate only, not hourly work
- Compounds multiplicatively (each referral discounts the current rate)
- No floor — 100% discount is theoretically achievable

### Progression Example (5% Standard)

| Referrals | Approx. Monthly | Total Discount |
|-----------|----------------|----------------|
| 0 | $800 | — |
| 1 | $760 | 5% |
| 5 | $619 | 23% |
| 10 | $479 | 40% |
| 20+ | <$250 | 60%+ |

---

## Loyalty Pricing (Early Clients)

For clients who came in early or provide significant referral value:

| Year | Monthly | Notes |
|------|---------|-------|
| Year 1 | $300/mo | Loyalty + referral discount |
| Year 2 | $350/mo | ~17% increase |
| Year 3 | $425/mo | Approaching mid-range |
| Year 4 | $500/mo | Nearing standard |
| Year 5+ | $600–800/mo | Market rate |

---

## What's NOT Included in Retainers

- New feature development beyond monthly hours
- Major redesigns or new pages
- Third-party integration changes
- Training sessions beyond initial onboarding
- Analytics/reporting buildout (unless Full Service tier)

---

## Cost Justification

### Monthly Infrastructure

- AWS hosting: $50–150/mo (usage-dependent)
- Domain + SSL + DNS: ~$15/mo amortized
- Monitoring + alerting: included in AWS
- **Total**: ~$100–200/mo

### Why $1,500/mo is the Floor

| Component | Value |
|-----------|-------|
| Infrastructure costs | $100–200 |
| Monitoring + incident response | $300–500 |
| Dependency/security updates | $200–300 |
| On-call availability | $300–500 |
| Margin | necessary for sustainability |

### Competitive Landscape

- **DIY (Squarespace, Wix)**: $30–60/mo — limited customization
- **Managed WordPress agency**: $500–2,000/mo
- **Dev shop hourly**: $150–250/hr, no ongoing relationship
- **Booking SaaS (Vagaro, Mindbody)**: $200–500/mo per vendor, less customization, no multi-party payment splits

---

## Delivery Process

1. **Discovery** — Free consultation to understand requirements
2. **Proposal** — Scope document with timeline, deliverables, and pricing
3. **Build** — Iterative development with weekly check-ins
4. **Launch** — Deployment, testing, and go-live support
5. **Maintain** — Ongoing retainer for hosting, monitoring, and updates

---

## What We Don't Do

- WordPress sites
- Native mobile apps (iOS/Android)
- Graphic design / branding
- Ongoing SEO marketing campaigns
- Content writing (clients provide copy)

---

## Roadmap

### Phase 1: MVP (Current)

- [x] Home page — value proposition, capabilities, CTA
- [x] Services page — tiers, setup fees, referral program
- [x] Contact page — form, business info
- [ ] Deploy to AWS Amplify or Vercel
- [ ] Configure custom domain
- [ ] Wire up contact form (SES, Formspree, or similar)

### Phase 2: Polish & Launch

- [ ] Replace lorem ipsum with real copy
- [ ] Favicon and Open Graph images
- [ ] SEO meta tags on all pages
- [ ] Performance audit (Lighthouse 90+)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Mobile navigation (hamburger menu)
- [ ] Google Analytics (GA4) integration

### Phase 3: Portfolio & Social Proof

- [ ] Portfolio page — showcase completed projects
- [ ] Case studies (before/after, tech stack, results)
- [ ] Client testimonials

### Phase 4: Content & Lead Generation

- [ ] Blog / articles page
- [ ] FAQ section on Services page
- [ ] Comparison table (ZDS vs. agencies vs. freelancers vs. DIY)
- [ ] Consultation scheduler

### Phase 5: Advanced Features

- [ ] Client portal (project status, invoices)
- [ ] Dark/light theme toggle
- [ ] Live chat or chatbot

---

## License

Proprietary — Zion Digital Services. All rights reserved.
