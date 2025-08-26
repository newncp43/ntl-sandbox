'use client';
import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import clsx from 'clsx';

type StepStatus = 'completed' | 'current' | 'pending';

export type StepItem = {
  id: number;
  label: string;
  status: StepStatus;
};

type StepProgressProps = {
  steps: StepItem[];
};

export default function StepProgress({ steps }: StepProgressProps) {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto">
      {steps.map((step, index) => (
        <div className="flex items-center" key={step.id}>
          <div
            className={clsx(
              'flex items-center space-x-2 border px-4 py-2 rounded-full text-sm',
              {
                'bg-blue-500 text-white border-blue-500': step.status === 'completed',
                'text-blue-600 border-blue-600 bg-white': step.status === 'current',
                'text-gray-400 border-gray-300 bg-white': step.status === 'pending',
              }
            )}
          >
            {step.status === 'completed' ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Circle className="w-4 h-4" />
            )}
            <span className="whitespace-nowrap">{step.label}</span>
          </div>

          {index < steps.length - 1 && (
            <span className="mx-2 text-gray-300">›</span>
          )}
        </div>
      ))}
    </div>
  );
}
