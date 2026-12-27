import { useState, type FormEvent } from 'react';
import { X, User, CheckCircle2 } from 'lucide-react';

interface AccountModalProps {
  open: boolean;
  memberEmail: string | null;
  onClose: () => void;
  onSaveMember: (email: string | null) => void;
}

export function AccountModal({ open, memberEmail, onClose, onSaveMember }: AccountModalProps) {
  const [email, setEmail] = useState(memberEmail ?? '');

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    onSaveMember(cleaned);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="bg-dark-surface-container-highest border border-dark-outline-variant rounded-xl max-w-md w-full p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-full bg-dark-surface-container border border-electric-lime flex items-center justify-center">
              <User className="w-5 h-5 text-electric-lime" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-label-sm text-electric-lime uppercase">
                Volt Club
              </span>
              <h3 id="account-title" className="font-headline text-headline-sm text-pure-white">
                {memberEmail ? 'Member Profile' : 'Athlete Sign In'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close account modal"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-dark-surface-container border border-dark-outline-variant text-pure-white hover:border-electric-lime hover:text-electric-lime flex items-center justify-center transition-colors"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {memberEmail ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md">
              <CheckCircle2 className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-headline text-body-md font-semibold text-pure-white truncate">
                  {memberEmail}
                </p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  VOLT25 member discount unlocked
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSaveMember(null);
                setEmail('');
              }}
              className="w-full rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-electric-lime py-gutter-sm px-gutter-md font-label text-label-md text-pure-white hover:text-electric-lime uppercase transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Enter your email to save your Volt Club session and keep code <span className="font-mono text-electric-lime">VOLT25</span> handy.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="athlete@domain.com"
              aria-label="Member email"
              className="w-full rounded-full bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm text-pure-white placeholder-dark-on-surface-variant font-body text-body-md focus:border-electric-lime focus:outline-none"
            />
            <button
              type="submit"
              className="w-full bg-electric-lime text-on-electric-lime font-label text-label-lg uppercase tracking-wider py-gutter-sm px-gutter-lg rounded-full hover:bg-neon-yellow transition-colors"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
