import React from 'react';

interface SampleNoticeProps {
  children: React.ReactNode;
  className?: string;
}

/** A visible label for content that is made up to show what Prismxy looks like. */
const SampleNotice: React.FC<SampleNoticeProps> = ({ children, className = '' }) => (
  <div
    role="note"
    className={`relative z-10 mx-auto max-w-4xl rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm ${className}`}
  >
    <strong>Sample data.</strong> {children}
  </div>
);

export default SampleNotice;
