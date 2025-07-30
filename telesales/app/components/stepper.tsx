import React from 'react';
import { Check } from 'lucide-react';

// Stepper Component
interface StepperStep {
  id: number;
  label: string;
  status: 'completed' | 'current' | 'pending';
}

interface StepperProps {
  steps: StepperStep[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <nav className="flex items-center justify-between w-full max-w-4xl mx-auto py-8" aria-label="Progress">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          {/* Step */}
          <div className="flex flex-col items-center">
            {/* Circle */}
            <div className="flex items-center">
              <div
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200
                  ${step.status === 'completed' 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : step.status === 'current'
                    ? 'bg-white border-blue-600 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-400'
                  }
                `}
              >
                {step.status === 'completed' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
            </div>
            
            {/* Label */}
            <span
              className={`
                mt-2 text-sm font-medium text-center whitespace-nowrap
                ${step.status === 'completed' || step.status === 'current'
                  ? 'text-blue-600'
                  : 'text-gray-400'
                }
              `}
            >
              {step.label}
            </span>
          </div>

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div className="flex-1 mx-4">
              <div
                className={`
                  h-0.5 transition-all duration-200
                  ${steps[index + 1].status === 'completed' || step.status === 'completed'
                    ? 'bg-blue-600'
                    : 'bg-gray-300'
                  }
                `}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Stepper;
export type { StepperStep };