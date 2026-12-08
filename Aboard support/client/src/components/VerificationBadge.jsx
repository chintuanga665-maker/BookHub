import React from 'react';
import { CheckCircle2, ShieldCheck, GraduationCap, Phone } from 'lucide-react';

const VerificationBadge = ({ verification = {}, size = 'sm' }) => {
  const { isEmailVerified, isPhoneVerified, isUniversityVerified, isIdentityVerified } = verification;

  if (!isEmailVerified && !isPhoneVerified && !isUniversityVerified && !isIdentityVerified) {
    return null;
  }

  const badgeSize = size === 'xs' ? 'text-[11px] px-1.5 py-0.5' : 'text-xs px-2 py-0.5';
  const iconSize = size === 'xs' ? 12 : 14;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {isIdentityVerified && (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full ${badgeSize}`}
          title="Identity Verified by Platform"
        >
          <ShieldCheck size={iconSize} className="text-emerald-600" />
          Verified Identity
        </span>
      )}
      {isUniversityVerified && (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded-full ${badgeSize}`}
          title="University Enrollment / Alumnus Verified"
        >
          <GraduationCap size={iconSize} className="text-blue-600" />
          University Verified
        </span>
      )}
      {isEmailVerified && (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full ${badgeSize}`}
          title="Email Verified"
        >
          <CheckCircle2 size={iconSize} className="text-indigo-600" />
          Email Verified
        </span>
      )}
      {isPhoneVerified && (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-purple-50 text-purple-700 border border-purple-200 rounded-full ${badgeSize}`}
          title="Phone Verified (Kept Private)"
        >
          <Phone size={iconSize} className="text-purple-600" />
          Phone Verified
        </span>
      )}
    </div>
  );
};

export default VerificationBadge;
