import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';

export const DPDP_NOTICE_VERSION = '2.1';
export const DPDP_NOTICE_EFFECTIVE = '1 December 2026';
// TODO: replace with the exact registered legal entity name before production launch
export const DATA_FIDUCIARY = 'Prabodha AI Pvt. Ltd.';
export const DATA_FIDUCIARY_JURISDICTION = 'a company incorporated in India';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-1.5">
    <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B2CF5]">{title}</h4>
    <div className="text-[11px] leading-relaxed text-[var(--text-secondary)] space-y-1.5">{children}</div>
  </section>
);

export const DpdpNoticeModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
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
        aria-label="Privacy Notice under the DPDP Act 2023"
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[20px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-floating"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8B2CF5]" />
              <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                Privacy Notice · DPDP Act, 2023
              </h3>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Version {DPDP_NOTICE_VERSION} · Effective {DPDP_NOTICE_EFFECTIVE} · Data Fiduciary:{' '}
              {DATA_FIDUCIARY} ({DATA_FIDUCIARY_JURISDICTION})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy notice"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            This notice is provided under Section 5 of the Digital Personal Data Protection Act, 2023 before we
            collect any personal data. Please read it carefully — consent is recorded with a timestamp and notice
            version for your protection.
          </p>

          <Section title="1 · Who we are">
            <p>
              <strong>{DATA_FIDUCIARY}</strong> ({DATA_FIDUCIARY_JURISDICTION}) acts as a{' '}
              <strong>Data Fiduciary</strong> for your personal data under the Digital Personal Data Protection Act,
              2023. You can reach our Grievance Officer at{' '}
              <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span> for any privacy request.
            </p>
          </Section>

          <Section title="2 · Personal data we collect">
            <ul className="list-disc pl-4 space-y-0.5">
              <li><strong>Identifiers:</strong> name, email address, date of birth.</li>
              <li><strong>Account data:</strong> hashed password, login timestamps.</li>
              <li><strong>Usage data:</strong> learning activity, assessment scores, XP, streaks, goals.</li>
              <li><strong>Content you create:</strong> notes, uploaded study documents, mentor conversations, portfolio items.</li>
              <li><strong>Technical data:</strong> device/browser type, approximate region, local storage preferences.</li>
            </ul>
          </Section>

          <Section title="3 · Why we use it (purposes)">
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Providing and securing your learning workspace (necessary).</li>
              <li>Personalizing learning paths, assessments and AI Mentor responses (optional consent).</li>
              <li>Product analytics to improve the platform (optional consent).</li>
              <li>Product updates and learning communications (optional consent).</li>
            </ul>
          </Section>

          <Section title="4 · Legal basis">
            <p>
              Processing is based on your <strong>free, specific, informed and unconditional consent</strong>{' '}
              (Section 6). Optional purposes are off by default and can be changed or withdrawn anytime without
              affecting the core service.
            </p>
          </Section>

          <Section title="5 · Sharing & cross-border transfer">
            <p>
              We do not sell personal data. Data is shared only with service providers strictly needed to run the
              platform (hosting, email). Any cross-border transfer occurs only to countries meeting the adequacy
              requirements notified under the Act, or with your explicit consent.
            </p>
          </Section>

          <Section title="6 · Retention">
            <p>
              Personal data is retained while your account is active. On deletion, data is erased from live systems
              immediately and from backups within 30 days. Consent records are retained for 7 years to demonstrate
              compliance.
            </p>
          </Section>

          <Section title="7 · Your rights (Sections 11–15)">
            <ul className="list-disc pl-4 space-y-0.5">
              <li><strong>Access</strong> — obtain a summary of your data and processing activities.</li>
              <li><strong>Correction & erasure</strong> — fix inaccuracies or request deletion.</li>
              <li><strong>Grievance redressal</strong> — raise complaints with our Grievance Officer.</li>
              <li><strong>Nomination</strong> — appoint someone to exercise your rights if needed.</li>
            </ul>
            <p>
              Exercise any right via <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span> or
              in-app: <strong>Settings → Privacy & Data</strong>.
            </p>
          </Section>

          <Section title="8 · Withdrawal of consent">
            <p>
              You may withdraw consent at any time from <strong>Settings → Privacy & Data</strong> or by emailing
              privacy@prabodha.ai. Withdrawal is as easy as giving consent and does not affect processing already
              completed lawfully.
            </p>
          </Section>

          <Section title="9 · Children (under 18)">
            <p>
              We do not knowingly process data of children without <strong>verifiable parental or guardian
              consent</strong>. If we learn a child account lacks such consent, we will disable it promptly.
            </p>
          </Section>

          <Section title="10 · Grievance Officer">
            <p>
              <strong>Grievance Officer:</strong> Data Protection Cell, {DATA_FIDUCIARY} ·{' '}
              <span className="text-[#8B2CF5] font-medium">privacy@prabodha.ai</span> (privacy) ·{' '}
              <span className="text-[#8B2CF5] font-medium">legal@prabodha.ai</span> (grievance &amp; legal) · We
              acknowledge grievances
              within 24 hours and resolve them within 30 days. You may also escalate to the Data Protection Board
              of India.
            </p>
          </Section>

          <Section title="11 · Language & updates">
            <p>
              This notice is published in English; translated versions in scheduled languages are available on
              request. Material changes are notified at least 30 days in advance with a new version number.
            </p>
          </Section>

          <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <span className="text-[10px] text-[var(--text-muted)]">
              Consent is logged with timestamp · v{DPDP_NOTICE_VERSION}
            </span>
            <Button size="sm" variant="primary" onClick={onClose}>
              I Understand
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
