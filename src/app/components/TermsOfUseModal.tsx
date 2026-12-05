import React, { useEffect } from 'react';
import { X, FileText } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { DATA_FIDUCIARY } from './DpdpNoticeModal';

export const TERMS_VERSION = '1.0';
export const TERMS_EFFECTIVE = '1 December 2026';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-1.5">
    <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B2CF5]">{title}</h4>
    <div className="text-[11px] leading-relaxed text-[var(--text-secondary)] space-y-1.5">{children}</div>
  </section>
);

export const TermsOfUseModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm ${reducedMotion ? '' : 'animate-[fadeIn_.2s_ease]'}`}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terms of Use"
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[20px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-floating"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#8B2CF5]" />
              <h3 className="font-display font-bold text-base text-[var(--text-primary)]">Terms of Use</h3>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Version {TERMS_VERSION} · Effective {TERMS_EFFECTIVE} · {DATA_FIDUCIARY}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terms of use"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            These Terms of Use govern your access to and use of the Prabodha AI learning platform operated by{' '}
            <strong>{DATA_FIDUCIARY}</strong>. By creating an account you agree to these terms.
          </p>

          <Section title="1 · Acceptance of terms">
            <p>
              By accessing or using the Service you agree to be bound by these Terms and our Privacy Notice. If you
              do not agree, do not use the Service.
            </p>
          </Section>

          <Section title="2 · Accounts">
            <p>
              You must provide accurate registration information and keep your credentials confidential. You are
              responsible for all activity under your account. Accounts for users under 18 require verifiable
              parental or guardian consent.
            </p>
          </Section>

          <Section title="3 · Acceptable use">
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Use the Service only for lawful educational purposes.</li>
              <li>Do not scrape, reverse-engineer, overload or interfere with the Service.</li>
              <li>Do not upload unlawful, infringing or harmful content.</li>
              <li>Do not share account credentials or resell access.</li>
              <li>Do not use the Service to promise or guarantee exam results, selections, jobs or income.</li>
            </ul>
          </Section>

          <Section title="4 · Subscriptions & billing">
            <p>
              Free and paid plans are described at checkout. All displayed prices are{' '}
              <strong>inclusive of GST</strong>. Paid subscriptions renew monthly through UPI AutoPay or a card
              mandate; we send a pre-debit notification before each renewal as required by RBI recurring payment
              directions. You may cancel anytime from <strong>Settings → Account &amp; Billing</strong> — cancellation
              stops future renewals. Refunds, if any, are handled as required by applicable law.
            </p>
          </Section>

          <Section title="5 · Intellectual property">
            <p>
              The Service, its design, content and AI-generated outputs are owned by {DATA_FIDUCIARY} or its
              licensors. You retain rights to content you upload; you grant us a limited licence to process it to
              provide the Service.
            </p>
          </Section>

          <Section title="6 · AI-generated content">
            <p>
              AI Mentor responses, summaries and recommendations are generated automatically and may contain
              errors. They are for learning support only and do not constitute professional, legal, medical or
              financial advice.
            </p>
          </Section>

          <Section title="7 · Disclaimers">
            <p>
              The Service is provided <strong>"as is"</strong> without warranties of any kind, express or implied,
              including merchantability, fitness for a particular purpose and non-infringement.
            </p>
          </Section>

          <Section title="8 · Limitation of liability">
            <p>
              To the maximum extent permitted by law, {DATA_FIDUCIARY} shall not be liable for indirect,
              incidental, special or consequential damages, or for lost profits, data or goodwill.
            </p>
          </Section>

          <Section title="9 · Indemnity">
            <p>
              You agree to indemnify {DATA_FIDUCIARY} against claims arising from your misuse of the Service or
              violation of these Terms.
            </p>
          </Section>

          <Section title="10 · Governing law & disputes">
            <p>
              These Terms are governed by the laws of India. Courts at Bengaluru, Karnataka shall have exclusive
              jurisdiction, subject to applicable consumer protection laws.
            </p>
          </Section>

          <Section title="11 · Changes">
            <p>
              We may update these Terms with notice. Continued use after changes constitutes acceptance. Material
              changes are notified at least 30 days in advance.
            </p>
          </Section>

          <Section title="12 · Contact">
            <p>
              Questions about these Terms: <span className="text-[#8B2CF5] font-medium">legal@prabodha.ai</span>.
              Privacy matters:{' '}
              <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span>.
            </p>
          </Section>

          <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <span className="text-[10px] text-[var(--text-muted)]">v{TERMS_VERSION} · {DATA_FIDUCIARY}</span>
            <Button size="sm" variant="primary" onClick={onClose}>
              I Understand
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
