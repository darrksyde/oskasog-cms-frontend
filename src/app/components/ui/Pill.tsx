import React from 'react';

const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
    {children}
  </span>
);

export default Pill;
