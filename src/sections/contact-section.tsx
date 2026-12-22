import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { portfolioConfig } from '../content/home/portfolio';

export default function ContactSection() {
  const configWithOptionalContact = portfolioConfig as { contact?: { email?: string } };
  const email = configWithOptionalContact.contact?.email ?? '';
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the address stays visible for manual copy.
    }
  };

  return (
    <section id="contact" className="flex items-center justify-center py-16 md:py-24">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Get In Touch
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Feel free to reach out via email.
          </p>
        </motion.div>

        {/* Button */}
        <div className="max-w-2xl mx-auto">
          {email && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="flex flex-col items-center gap-2"
          >
            <Button
              variant="outline"
              size="md"
              className="px-6 py-3 text-base min-w-[180px]"
              asChild
              style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}
            >
              <a href={`mailto:${email}`} className="flex items-center justify-center">
                <Mail className="h-4 w-4 mr-2 text-[var(--accent)]" />
                Send Email
              </a>
            </Button>

            <span className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
              {email}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={copyEmail}
              className="text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
              {copied ? 'Copied' : 'Copy email'}
            </Button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
