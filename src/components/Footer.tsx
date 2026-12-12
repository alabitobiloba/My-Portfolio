import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: DEVELOPER_PROFILE.githubUrl,
    icon: Github,
  },
  {
    label: 'Portfolio v1',
    href: DEVELOPER_PROFILE.portfolioV1Url,
    icon: Globe,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: `mailto:${DEVELOPER_PROFILE.email}`,
    icon: Mail,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#181D23] bg-[#050607] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-white hover:text-[#45D645] transition-colors"
            >
              {DEVELOPER_PROFILE.fullName}
            </a>
            <p className="mt-1.5 text-sm text-[#8D96A0]">
              {DEVELOPER_PROFILE.role}
              <span className="mx-2 text-[#454D56]" aria-hidden="true">·</span>
              {DEVELOPER_PROFILE.location}
            </p>
          </div>

          {/* All Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#B8C0C8] hover:text-[#45D645] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Media Icons & Links */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              const isExternal = social.href.startsWith('http');
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E242B] bg-[#0B0E11] text-[#B8C0C8] hover:border-[#FF6B1A] hover:text-[#FF8A47] transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#14181D] pt-6 text-xs text-[#7F8892] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {DEVELOPER_PROFILE.fullName}. All rights reserved.</p>
          <p>Designed & built with React, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
