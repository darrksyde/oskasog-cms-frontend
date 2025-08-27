import React from 'react';

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block rounded-md bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-800">
    {children}
  </span>
);

export default Badge;
