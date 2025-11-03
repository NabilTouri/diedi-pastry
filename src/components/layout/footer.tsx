import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MessageCircle } from 'lucide-react';
import { Logo } from '@/components/logo';

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-start">
             <Link href="/" className="flex items-center gap-2 md:gap-3 mb-4">
              <Logo />
              <span className="font-headline text-xl md:text-2xl font-bold text-primary">
                Taste of Algeria
              </span>
            </Link>
            <p className="text-muted-foreground text-sm md:text-base">Authentic pastries, baked with love and tradition.</p>
          </div>
          <div>
            <h3 className="font-headline text-lg md:text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors text-sm md:text-base">+1 (234) 567-890</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-sm md:text-base">WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:orders@tasteofalgeria.com" className="hover:text-primary transition-colors text-sm md:text-base break-all">orders@tasteofalgeria.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg md:text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 md:mt-12 border-t pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Taste of Algeria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
