import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MessageCircle } from 'lucide-react';
import { Logo } from '@/components/logo';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
             <Link href="/" className="flex items-center gap-3 mb-4">
              <Logo />
              <span className="font-headline text-2xl font-bold text-primary">
                Taste of Algeria
              </span>
            </Link>
            <p className="text-muted-foreground">Authentic pastries, baked with love and tradition.</p>
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">+1 (234) 567-890</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:orders@tasteofalgeria.com" className="hover:text-primary transition-colors">orders@tasteofalgeria.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-xl font-bold mb-4">Follow Us</h3>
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
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Taste of Algeria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
