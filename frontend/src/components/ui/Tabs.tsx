import React from 'react';
import { cn } from '../../utils/cn';

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn("flex space-x-1 rounded-xl bg-slate-100 p-1 w-max", className)}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={cn(
            "w-full rounded-lg py-2 px-4 text-sm font-medium leading-5 transition-all",
            "focus:outline-none focus:ring-2 ring-offset-2 ring-offset-primary-400 ring-white ring-opacity-60",
            activeTab === tab
              ? "bg-white text-primary-900 shadow"
              : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
