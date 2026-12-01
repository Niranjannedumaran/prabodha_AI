import React from 'react';
import { Crown, GraduationCap, Lock, CheckCircle2 } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Card, Badge } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

interface ProFeatureTeaserProps {
  title: string;
  badge?: string;
  description: string;
  highlights: string[];
  children?: React.ReactNode;
}

/**
 * Displays a blurred/teased preview of the actual Pro feature underneath
 * with a clean Student (30% off) / Pro checkout trigger card over top.
 */
export const ProFeatureTeaser: React.FC<ProFeatureTeaserProps> = ({
  title,
  badge = 'Student / Pro Feature',
  description,
  highlights,
  children,
}) => {
  const { openCheckout } = useWorkspace();

  return (
    <div className="relative rounded-[20px] overflow-hidden min-h-[420px]">
      {/* Blurred Live Preview Tease Underneath */}
      {children && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none opacity-45 blur-[3px] scale-[0.99] transition-all"
        >
          {children}
        </div>
      )}

      {/* Frosted Upgrade Overlay */}
      <div
        className={`${
          children ? 'absolute inset-0 bg-[var(--bg-base)]/55 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6' : ''
        }`}
      >
        <Card
          padding="lg"
          className="max-w-lg w-full border-[#8B2CF5]/35 bg-[var(--bg-elevated)]/95 backdrop-blur-xl shadow-floating space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <Badge tone="violet">{badge}</Badge>
            <div className="w-8 h-8 rounded-full bg-[#8B2CF5]/10 text-[#8B2CF5] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="type-section-title text-[var(--text-primary)]">{title}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8B2CF5] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              leftIcon={<GraduationCap className="w-3.5 h-3.5 text-[#D7FF00]" />}
              onClick={() => openCheckout('student')}
            >
              Student ₹349/mo (30% Off)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="flex-1"
              leftIcon={<Crown className="w-3.5 h-3.5 text-[#8B2CF5]" />}
              onClick={() => openCheckout('pro')}
            >
              Pro ₹499/mo
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
