import React from 'react';

interface FieldProps {
  label: string;
  hint?: string;
  children: React.ReactNode;
  required?: boolean;
}

const Field: React.FC<FieldProps> = ({ label, hint, children, required }) => (
  <label className="block space-y-1.5">
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-slate-900">
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      {hint && <span className="text-xs text-slate-600">{hint}</span>}
    </div>
    {children}
  </label>
);

export default Field;
