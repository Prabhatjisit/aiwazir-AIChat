import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MatCardModule],
  template: `
    <!-- Navigation -->
    <header class="landing-nav">
      <div class="nav-brand">
        <div class="logo">A</div>
        <span>AIWazir</span>
      </div>
      <nav class="nav-links">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="nav-actions">
        <a routerLink="/login" mat-button>Sign In</a>
        <a routerLink="/register" mat-flat-button color="primary">Get Started</a>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <div class="badge">🚀 Enterprise AI Platform</div>
        <h1>AIWazir</h1>
        <p class="tagline">Enterprise AI Solutions for Modern Businesses</p>
        <p class="subtitle">Build, deploy, and scale intelligent chatbots with the power of GPT, Claude, Gemini, and more. Secure, fast, and beautifully designed.</p>
        <div class="hero-actions">
          <a routerLink="/register" mat-flat-button color="primary" class="cta">Start Free Trial</a>
          <a routerLink="/chat" mat-stroked-button class="cta-secondary">Try Demo</a>
        </div>
      </div>

      <div class="demo-card">
        <div class="demo-header">
          <div class="dots"><span></span><span></span><span></span></div>
          <div class="demo-title">AIWazir Chat</div>
        </div>
        <div class="demo-messages">
          <div class="msg assistant">
            <div class="msg-avatar">A</div>
            <div class="msg-bubble">Hello! I am AIWazir, your enterprise AI assistant. How can I help you today?</div>
          </div>
          <div class="msg user">
            <div class="msg-bubble">Summarize our Q3 sales report and suggest action items.</div>
          </div>
          <div class="msg assistant">
            <div class="msg-avatar">A</div>
            <div class="msg-bubble">Based on your Q3 report, revenue grew 24% YoY. Top action items: 1) expand enterprise pipeline, 2) optimize CAC, 3) invest in customer success.</div>
          </div>
        </div>
        <div class="demo-input">
          <input type="text" placeholder="Message AIWazir..." disabled>
          <button mat-icon-button><mat-icon>arrow_upward</mat-icon></button>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="features">
      <div class="section-header">
        <h2>Powerful AI Features</h2>
        <p>Everything you need to deliver world-class AI experiences to your customers and team.</p>
      </div>
      <div class="features-grid">
        <mat-card *ngFor="let f of features" class="feature-card">
          <mat-icon class="feature-icon" [style.color]="f.color">{{ f.icon }}</mat-icon>
          <mat-card-title>{{ f.title }}</mat-card-title>
          <mat-card-content>
            <p>{{ f.description }}</p>
          </mat-card-content>
        </mat-card>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="pricing">
      <div class="section-header">
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose a plan that fits your business. Upgrade or downgrade anytime.</p>
      </div>
      <div class="pricing-grid">
        <mat-card *ngFor="let plan of plans" [class.popular]="plan.popular" class="pricing-card">
          <div *ngIf="plan.popular" class="popular-badge">Most Popular</div>
          <mat-card-header>
            <mat-card-title>{{ plan.name }}</mat-card-title>
            <mat-card-subtitle>{{ plan.description }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="price"><span class="currency">$</span>{{ plan.price }}<span class="period">/month</span></div>
            <ul class="features-list">
              <li *ngFor="let feat of plan.features">
                <mat-icon>check_circle</mat-icon> {{ feat }}
              </li>
            </ul>
          </mat-card-content>
          <mat-card-actions>
            <a routerLink="/register" mat-flat-button [color]="plan.popular ? 'primary' : ''" class="full-width">{{ plan.cta }}</a>
          </mat-card-actions>
        </mat-card>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
      <div class="section-header">
        <h2>Loved by Teams Worldwide</h2>
      </div>
      <div class="testimonials-grid">
        <mat-card *ngFor="let t of testimonials" class="testimonial-card">
          <mat-card-content>
            <p class="quote">"{{ t.quote }}"</p>
            <div class="author">
              <div class="author-avatar">{{ t.initials }}</div>
              <div>
                <p class="author-name">{{ t.name }}</p>
                <p class="author-role">{{ t.role }}</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="faq">
      <div class="section-header">
        <h2>Frequently Asked Questions</h2>
      </div>
      <div class="faq-grid">
        <mat-card *ngFor="let item of faq" class="faq-card">
          <mat-card-title>{{ item.q }}</mat-card-title>
          <mat-card-content><p>{{ item.a }}</p></mat-card-content>
        </mat-card>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="contact">
      <div class="contact-card">
        <h2>Ready to transform your business with AI?</h2>
        <p>Get in touch with our enterprise team for a custom demo.</p>
        <a routerLink="/register" mat-flat-button color="primary" class="cta">Contact Sales</a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-brand">
        <div class="logo">A</div>
        <span>AIWazir</span>
      </div>
      <p>© 2026 AIWazir. Enterprise AI Solutions for Modern Businesses.</p>
    </footer>
  `,
  styles: [`
    :host { display: block; background: var(--bg-color); color: var(--text-color); }

    .landing-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 2rem; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.08); }
    .nav-brand { display: flex; align-items: center; gap: 0.75rem; font-weight: 700; font-size: 1.25rem; color: white; }
    .logo { width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; }
    .nav-links { display: flex; gap: 2rem; }
    .nav-links a { color: rgba(255,255,255,0.7); text-decoration: none; font-weight: 500; transition: 0.2s; }
    .nav-links a:hover { color: white; }
    .nav-actions { display: flex; gap: 0.75rem; align-items: center; }
    .nav-actions a { color: white; }

    .hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; gap: 4rem; padding: 8rem 2rem 4rem; overflow: hidden; }
    .hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at top, rgba(37, 99, 235, 0.18), transparent 60%), radial-gradient(ellipse at bottom right, rgba(20, 184, 166, 0.12), transparent 50%); z-index: 0; }
    .hero-content { position: relative; z-index: 1; max-width: 600px; text-align: center; }
    .badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(37, 99, 235, 0.15); border: 1px solid rgba(37, 99, 235, 0.3); color: #60A5FA; padding: 0.5rem 1rem; border-radius: 999px; font-size: 0.875rem; font-weight: 600; margin-bottom: 1.5rem; }
    .hero h1 { font-size: 4rem; font-weight: 800; margin: 0; background: linear-gradient(135deg, #ffffff, #94A3B8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .tagline { font-size: 1.5rem; color: #60A5FA; margin: 0.5rem 0 1rem; font-weight: 500; }
    .subtitle { font-size: 1.125rem; color: rgba(255,255,255,0.65); line-height: 1.7; margin-bottom: 2rem; }
    .hero-actions { display: flex; gap: 1rem; justify-content: center; }
    .cta { height: 48px; border-radius: 12px; padding: 0 1.5rem; font-weight: 600; }
    .cta-secondary { height: 48px; border-radius: 12px; padding: 0 1.5rem; color: white; border-color: rgba(255,255,255,0.3); }

    .demo-card { position: relative; z-index: 1; width: 420px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 1.5rem; box-shadow: 0 50px 100px -20px rgba(0,0,0,0.5); backdrop-filter: blur(10px); }
    .demo-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
    .dots { display: flex; gap: 0.4rem; }
    .dots span { width: 10px; height: 10px; border-radius: 50%; background: #EF4444; }
    .dots span:nth-child(2) { background: #F59E0B; } .dots span:nth-child(3) { background: #10B981; }
    .demo-title { color: white; font-weight: 600; }
    .demo-messages { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1rem; }
    .msg { display: flex; gap: 0.75rem; }
    .msg.user { justify-content: flex-end; }
    .msg-avatar { width: 30px; height: 30px; border-radius: 50%; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; }
    .msg-bubble { padding: 0.75rem 1rem; border-radius: 16px; font-size: 0.9rem; max-width: 80%; }
    .msg.assistant .msg-bubble { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.9); }
    .msg.user .msg-bubble { background: linear-gradient(135deg, #2563EB, #1D4ED8); color: white; }
    .demo-input { display: flex; gap: 0.5rem; background: rgba(255,255,255,0.05); border-radius: 12px; padding: 0.5rem 0.75rem; }
    .demo-input input { flex: 1; background: transparent; border: none; color: white; outline: none; }

    .features, .pricing, .testimonials, .faq, .contact { padding: 6rem 2rem; max-width: 1200px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 3rem; }
    .section-header h2 { font-size: 2.5rem; font-weight: 700; color: var(--text-color); margin-bottom: 0.75rem; }
    .section-header p { color: var(--muted-color); font-size: 1.1rem; max-width: 600px; margin: 0 auto; }
    .features-grid, .testimonials-grid, .faq-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
    .feature-card, .testimonial-card, .faq-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 20px; padding: 1.5rem; }
    .feature-icon { width: 48px; height: 48px; font-size: 28px; margin-bottom: 1rem; display: flex; align-items: center; justify-content: center; border-radius: 12px; background: rgba(37, 99, 235, 0.1); }
    .feature-card mat-card-title { font-size: 1.25rem; margin-bottom: 0.5rem; }
    .feature-card p { color: var(--muted-color); line-height: 1.6; }

    .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; align-items: start; }
    .pricing-card { background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 20px; padding: 1.5rem; position: relative; }
    .pricing-card.popular { border: 2px solid #2563EB; transform: translateY(-10px); }
    .popular-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; padding: 0.35rem 0.9rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; }
    .price { font-size: 3rem; font-weight: 800; color: var(--text-color); margin: 1rem 0; }
    .price .currency { font-size: 1.5rem; vertical-align: super; }
    .price .period { font-size: 1rem; color: var(--muted-color); font-weight: 500; }
    .features-list { list-style: none; padding: 0; margin: 0 0 1.5rem; }
    .features-list li { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0; color: var(--text-color); font-size: 0.95rem; }
    .features-list mat-icon { color: #14B8A6; font-size: 20px; width: 20px; height: 20px; }
    .full-width { width: 100%; border-radius: 12px; height: 44px; }

    .testimonial-card .quote { font-size: 1.1rem; color: var(--text-color); line-height: 1.6; margin-bottom: 1.5rem; }
    .author { display: flex; align-items: center; gap: 0.75rem; }
    .author-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #2563EB, #14B8A6); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; }
    .author-name { font-weight: 600; color: var(--text-color); margin: 0; }
    .author-role { color: var(--muted-color); margin: 0; font-size: 0.875rem; }

    .faq-card mat-card-title { font-size: 1.1rem; font-weight: 600; color: var(--text-color); margin-bottom: 0.75rem; }
    .faq-card p { color: var(--muted-color); line-height: 1.6; }

    .contact { text-align: center; }
    .contact-card { background: linear-gradient(135deg, rgba(37, 99, 235, 0.15), rgba(20, 184, 166, 0.1)); border: 1px solid rgba(37, 99, 235, 0.3); border-radius: 24px; padding: 4rem 2rem; }
    .contact-card h2 { font-size: 2rem; color: var(--text-color); margin-bottom: 0.75rem; }
    .contact-card p { color: var(--muted-color); margin-bottom: 1.5rem; }

    .footer { text-align: center; padding: 3rem 2rem; border-top: 1px solid var(--border-color); color: var(--muted-color); }
    .footer-brand { display: flex; align-items: center; justify-content: center; gap: 0.75rem; font-weight: 700; font-size: 1.25rem; color: var(--text-color); margin-bottom: 1rem; }

    @media (max-width: 900px) {
      .hero { flex-direction: column; padding-top: 7rem; }
      .hero h1 { font-size: 2.5rem; }
      .demo-card { width: 100%; max-width: 420px; }
      .nav-links { display: none; }
    }
  `]
})
export class HomeComponent {
  features = [
    { title: 'Multi-Model AI', description: 'Switch between GPT, Claude, Gemini, Llama, Mistral, DeepSeek, and Qwen seamlessly.', icon: 'psychology', color: '#2563EB' },
    { title: 'Real-time Streaming', description: 'Experience instant, token-by-token streaming responses with SignalR.', icon: 'stream', color: '#14B8A6' },
    { title: 'Secure File Uploads', description: 'Upload PDF, DOCX, TXT, Excel, and images for document-aware answers.', icon: 'upload_file', color: '#8B5CF6' },
    { title: 'Enterprise Security', description: 'JWT auth, RBAC, rate limiting, XSS/CSRF protection, and secure uploads.', icon: 'security', color: '#F59E0B' },
    { title: 'Dark & Light Themes', description: 'Beautiful, polished UI with automatic system theme detection.', icon: 'dark_mode', color: '#2563EB' },
    { title: 'Analytics Dashboard', description: 'Track usage, tokens, active users, and storage with rich charts.', icon: 'dashboard', color: '#14B8A6' }
  ];

  plans = [
    { name: 'Free', description: 'For individuals', price: '0', features: ['10K tokens/month', 'Basic chat', 'Community support', 'No file uploads'], cta: 'Get Started', popular: false },
    { name: 'Basic', description: 'For small teams', price: '9.99', features: ['50K tokens/month', 'File uploads', 'Email support', 'Standard models'], cta: 'Start Basic', popular: false },
    { name: 'Pro', description: 'For growing businesses', price: '29.99', features: ['200K tokens/month', 'API access', 'Priority support', 'All models'], cta: 'Start Pro', popular: true },
    { name: 'Enterprise', description: 'Custom deployment', price: '99.99', features: ['1M tokens/month', 'SSO & SAML', 'Dedicated support', 'Custom SLA'], cta: 'Contact Sales', popular: false }
  ];

  testimonials = [
    { quote: 'AIWazir reduced our customer support response time by 60%. The multi-model support is a game changer.', name: 'Sarah Johnson', role: 'CTO, TechNova', initials: 'SJ' },
    { quote: 'Clean architecture, fast streaming, and secure by default. Exactly what we needed for enterprise.', name: 'Michael Chen', role: 'Engineering Lead, Apex', initials: 'MC' },
    { quote: 'The analytics dashboard helped us understand AI usage and optimize costs across teams.', name: 'Priya Patel', role: 'Product Manager, Orbital', initials: 'PP' }
  ];

  faq = [
    { q: 'Can I switch AI models mid-conversation?', a: 'Yes, each conversation is tied to a model, but you can start a new chat with any supported model.' },
    { q: 'Is my data secure?', a: 'Absolutely. We use JWT authentication, HTTPS, role-based access, and secure file upload validation.' },
    { q: 'Do you support SSO?', a: 'Enterprise plans include SSO/SAML, Google, and Microsoft login options.' },
    { q: 'Can I self-host AIWazir?', a: 'Yes. The .NET 9 backend and Angular frontend can be deployed on your own infrastructure.' }
  ];
}
