import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Zap,
  Shield,
  Globe,
  BarChart3,
  Lock,
  Gauge,
  CheckCircle2,
  ArrowRight,
  Users,
  TrendingUp,
  Star
} from 'lucide-react';

function ScrollRevealElement({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">Modern Stack</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">How It Works</a>
              <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">Customers</a>
              <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg hover:scale-105 duration-300">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-900 hover:text-blue-600 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 animate-fadeIn">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
                <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">How It Works</a>
                <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">Customers</a>
                <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                  Get Started
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slideInLeft">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6 hover:text-blue-600 transition-colors duration-500">
                Infrastructure That Scales With Your Vision
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Modern Stack delivers enterprise-grade cloud infrastructure with zero complexity. Deploy, scale, and manage your applications with confidence across 45+ global regions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2 font-semibold duration-300">
                  Start Free Trial <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-all font-semibold duration-300 hover:scale-105">
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer">
                  <CheckCircle2 size={18} className="text-green-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer">
                  <CheckCircle2 size={18} className="text-green-500" />
                  14-day free trial
                </div>
              </div>
            </div>
            <div className="animate-slideInRight">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-2xl blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl shadow-2xl border border-gray-200 hover:shadow-3xl transition-all duration-500 group-hover:scale-105">
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Global Response Time</span>
                        <span className="text-2xl font-bold text-green-500">23ms</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-11/12"></div>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Active Deployments</span>
                        <span className="text-2xl font-bold text-blue-600">1,847</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-green-600">
                        <TrendingUp size={14} />
                        <span>+28% from last month</span>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-700">System Status</span>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">All Systems Operational</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollRevealElement>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Built For Modern Development Teams
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to deploy, scale, and monitor your applications with enterprise-grade reliability and developer-friendly tools.
              </p>
            </div>
          </ScrollRevealElement>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Lightning Fast', color: 'blue', desc: 'Deploy in seconds with our optimized build pipeline. Modern Stack\'s global CDN ensures your applications load instantly anywhere in the world with sub-50ms response times.' },
              { icon: Shield, title: 'Enterprise Security', color: 'green', desc: 'Bank-level encryption, SOC 2 Type II compliance, and automated security patches. Your data is protected with military-grade security protocols and 24/7 threat monitoring.' },
              { icon: Globe, title: 'Global Scale', color: 'orange', desc: 'Serve users from 45+ edge locations worldwide. Auto-scaling infrastructure adapts to traffic spikes instantly, handling millions of requests without configuration.' },
              { icon: BarChart3, title: 'Real-Time Analytics', color: 'cyan', desc: 'Monitor performance, track errors, and optimize costs with comprehensive dashboards. Get actionable insights with custom alerts and detailed request logs.' },
              { icon: Lock, title: 'Zero-Trust Access', color: 'red', desc: 'Fine-grained access controls, role-based permissions, and audit logs for complete visibility. Integrate with your existing identity providers in minutes.' },
              { icon: Gauge, title: '99.99% Uptime', color: 'yellow', desc: 'Industry-leading SLA backed by redundant infrastructure. Automatic failover and self-healing systems ensure your applications stay online 24/7/365.' },
            ].map((benefit, idx) => {
              const colorMap: Record<string, string> = {
                blue: 'bg-blue-100 text-blue-600',
                green: 'bg-green-100 text-green-600',
                orange: 'bg-orange-100 text-orange-600',
                cyan: 'bg-cyan-100 text-cyan-600',
                red: 'bg-red-100 text-red-600',
                yellow: 'bg-yellow-100 text-yellow-600',
              };
              const Icon = benefit.icon;
              return (
                <ScrollRevealElement key={idx} className="w-full">
                  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100 hover:border-blue-200 duration-300 group cursor-pointer">
                    <div className={`w-14 h-14 ${colorMap[benefit.color]} rounded-lg flex items-center justify-center mb-6 group-hover:scale-125 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {benefit.desc}
                    </p>
                  </div>
                </ScrollRevealElement>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollRevealElement>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Everything You Need, Nothing You Don't
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Powerful features designed to accelerate your development workflow and scale your business effortlessly.
              </p>
            </div>
          </ScrollRevealElement>

          <div className="space-y-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollRevealElement>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6 hover:text-blue-600 transition-colors duration-300">One-Click Deployments</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Connect your Git repository and deploy automatically on every push. Modern Stack intelligently detects your framework, installs dependencies, and optimizes your build for production. Preview deployments for every pull request let your team review changes before going live.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Automatic framework detection for React, Vue, Next.js, and more</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Zero-downtime deployments with instant rollback capability</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Preview URLs for every branch and pull request</span>
                    </li>
                  </ul>
                </div>
              </ScrollRevealElement>
              <ScrollRevealElement className="w-full">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                  <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm text-green-400 hover:text-green-300 transition-colors duration-300">
                    <div className="mb-2">$ git push origin main</div>
                    <div className="text-gray-500">Deploying to production...</div>
                    <div className="text-gray-500">✓ Build completed in 23s</div>
                    <div className="text-gray-500">✓ Assets optimized</div>
                    <div className="text-gray-500">✓ Deployed to 45 regions</div>
                    <div className="mt-4 text-blue-400">https://modernstack.app deployed!</div>
                  </div>
                </div>
              </ScrollRevealElement>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollRevealElement className="w-full order-2 md:order-1">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-blue-100 hover:shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-gray-900">api.modernstack.app</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Active</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="hover:scale-110 transition-transform duration-300">
                          <div className="text-2xl font-bold text-gray-900">847K</div>
                          <div className="text-xs text-gray-600">Requests</div>
                        </div>
                        <div className="hover:scale-110 transition-transform duration-300">
                          <div className="text-2xl font-bold text-gray-900">18ms</div>
                          <div className="text-xs text-gray-600">Avg Time</div>
                        </div>
                        <div className="hover:scale-110 transition-transform duration-300">
                          <div className="text-2xl font-bold text-gray-900">99.98%</div>
                          <div className="text-xs text-gray-600">Success</div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg border border-blue-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                        <div className="text-xs text-gray-600 mb-1">Bandwidth</div>
                        <div className="text-lg font-bold text-gray-900">2.4 TB</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-blue-100 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                        <div className="text-xs text-gray-600 mb-1">Cache Hit Rate</div>
                        <div className="text-lg font-bold text-gray-900">94.2%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollRevealElement>
              <ScrollRevealElement className="w-full order-1 md:order-2">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6 hover:text-blue-600 transition-colors duration-300">Advanced Performance Monitoring</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Get complete visibility into your application's performance with real-time metrics, detailed logs, and intelligent alerts. Identify bottlenecks, track user behavior, and optimize your infrastructure with data-driven insights.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Real-time dashboard with customizable metrics and visualizations</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Intelligent alerting via email, Slack, and PagerDuty integration</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Detailed request logs with filtering and search capabilities</span>
                    </li>
                  </ul>
                </div>
              </ScrollRevealElement>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollRevealElement>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6 hover:text-blue-600 transition-colors duration-300">Enterprise-Grade Security</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Security isn't an afterthought at Modern Stack. Every layer of our infrastructure is designed with security best practices, from automatic SSL certificates to DDoS protection and compliance certifications that meet the strictest industry standards.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Automatic SSL certificates with one-click HTTPS for all domains</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">DDoS protection and web application firewall included</span>
                    </li>
                    <li className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">SOC 2 Type II, GDPR, and HIPAA compliance ready</span>
                    </li>
                  </ul>
                </div>
              </ScrollRevealElement>
              <ScrollRevealElement className="w-full">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-500">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <Shield className="w-8 h-8 text-green-500" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">SSL Certificate</div>
                        <div className="text-sm text-gray-600">Auto-renewed, expires Dec 2026</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <Lock className="w-8 h-8 text-blue-500" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">DDoS Protection</div>
                        <div className="text-sm text-gray-600">Active on all endpoints</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer">
                      <CheckCircle2 className="w-8 h-8 text-orange-500" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Security Scan</div>
                        <div className="text-sm text-gray-600">Last run 2 hours ago - No issues</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollRevealElement>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollRevealElement>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                From Code to Production in Minutes
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A streamlined workflow that takes you from development to deployment without the complexity of traditional infrastructure management.
              </p>
            </div>
          </ScrollRevealElement>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Connect Repository', desc: 'Link your GitHub, GitLab, or Bitbucket repository with a single click. Modern Stack automatically detects your project configuration.' },
              { num: '2', title: 'Configure Settings', desc: 'Set environment variables, choose your regions, and customize build settings. Our intelligent defaults work for most projects immediately.' },
              { num: '3', title: 'Deploy Instantly', desc: 'Push your code and watch Modern Stack build, optimize, and deploy across our global network. Zero-downtime deployments every time.' },
              { num: '4', title: 'Monitor & Scale', desc: 'Track performance in real-time and scale automatically as your traffic grows. Your infrastructure adapts without manual intervention.' },
            ].map((step, idx) => (
              <ScrollRevealElement key={idx} className="w-full">
                <div className="relative group">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 group-hover:bg-blue-700 group-hover:scale-125 transition-all duration-300 shadow-lg">
                      {step.num}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{step.title}</h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{step.desc}</p>
                  </div>
                  {idx < 3 && <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-300 to-transparent"></div>}
                </div>
              </ScrollRevealElement>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollRevealElement>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Trusted By Development Teams Worldwide
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From fast-growing startups to established enterprises, thousands of teams rely on Modern Stack to power their applications.
              </p>
            </div>
          </ScrollRevealElement>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { name: 'Sarah Hopkins', company: 'TechFlow Solutions', title: 'CTO', initials: 'SH', colors: 'from-blue-400 to-cyan-400', text: 'Modern Stack transformed our deployment process. What used to take hours now takes minutes. The automatic scaling saved us during our product launch when traffic spiked 10x overnight.' },
              { name: 'Marcus Chen', company: 'CloudSync', title: 'Lead Developer', initials: 'MC', colors: 'from-green-400 to-emerald-400', text: 'The monitoring and analytics are incredible. We identified and fixed a performance bottleneck within hours that would have taken weeks to diagnose with our old setup.' },
              { name: 'Elena Patel', company: 'DataVault', title: 'VP Engineering', initials: 'EP', colors: 'from-orange-400 to-red-400', text: 'Security was our biggest concern moving to the cloud. Modern Stack\'s compliance certifications and security features gave us complete confidence. The team is responsive and knowledgeable.' },
            ].map((testimonial, idx) => (
              <ScrollRevealElement key={idx} className="w-full">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:scale-105 hover:border-blue-200 transition-all duration-300 group">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 group-hover:scale-125 transition-transform duration-300" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.colors} rounded-full flex items-center justify-center text-white font-bold group-hover:scale-125 transition-transform duration-300`}>
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.title}, {testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </ScrollRevealElement>
            ))}
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, num: '50,000+', label: 'Active Developers' },
              { icon: Globe, num: '45+', label: 'Global Regions' },
              { icon: TrendingUp, num: '99.99%', label: 'Uptime SLA' },
              { icon: Zap, num: '2.5B+', label: 'Requests Per Day' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <ScrollRevealElement key={idx} className="w-full">
                  <div className="p-6 hover:scale-110 transition-transform duration-300 cursor-pointer group">
                    <div className="flex items-center justify-center mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{stat.num}</div>
                    <div className="text-gray-600 group-hover:text-gray-900 transition-colors duration-300">{stat.label}</div>
                  </div>
                </ScrollRevealElement>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all duration-500">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollRevealElement>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 hover:scale-110 transition-transform duration-300 cursor-pointer">
              Ready to Transform Your Infrastructure?
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Join thousands of developers who trust Modern Stack to power their applications. Start your free 14-day trial today, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-all hover:shadow-xl hover:scale-110 font-semibold text-lg flex items-center justify-center gap-2 duration-300">
                Start Free Trial <ArrowRight size={22} />
              </button>
              <button className="px-10 py-4 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-all font-semibold text-lg border-2 border-blue-400 hover:scale-110 hover:shadow-xl duration-300">
                Schedule Demo
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-8 text-blue-100 text-sm">
              <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <CheckCircle2 size={18} />
                No credit card required
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <CheckCircle2 size={18} />
                14-day free trial
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <CheckCircle2 size={18} />
                Cancel anytime
              </div>
            </div>
          </ScrollRevealElement>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="hover:text-white transition-colors duration-300">
              <div className="flex items-center space-x-2 mb-4 hover:scale-110 transition-transform">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center hover:scale-125 transition-transform">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Modern Stack</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed hover:text-gray-300 transition-colors duration-300">
                Enterprise-grade cloud infrastructure built for modern development teams.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 hover:text-blue-400 transition-colors">Product</h4>
              <ul className="space-y-2 text-sm">
                {['Features', 'Pricing', 'Documentation', 'API Reference', 'Changelog'].map((link) => (
                  <li key={link}><a href="#" className="hover:text-white hover:translate-x-1 transition-all duration-300 inline-block">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 hover:text-blue-400 transition-colors">Company</h4>
              <ul className="space-y-2 text-sm">
                {['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact'].map((link) => (
                  <li key={link}><a href="#" className="hover:text-white hover:translate-x-1 transition-all duration-300 inline-block">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 hover:text-blue-400 transition-colors">Legal</h4>
              <ul className="space-y-2 text-sm">
                {['Privacy Policy', 'Terms of Service', 'Security', 'Compliance', 'SLA'].map((link) => (
                  <li key={link}><a href="#" className="hover:text-white hover:translate-x-1 transition-all duration-300 inline-block">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="text-gray-400 hover:text-gray-300 transition-colors duration-300">
              © 2026 Modern Stack, Inc. All rights reserved.
            </div>
            <div className="flex gap-6">
              {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-white hover:scale-125 transition-all duration-300 inline-block">{social}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
