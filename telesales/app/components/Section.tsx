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
    <nav className="flex items-center w-full" aria-label="Progress">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          {/* Step */}
          
            {/* Label */}
          <div className={
              `py-2 px-3 rounded-lg border-2 bg-white flex
                ${step.status === 'completed' 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : step.status === 'current'
                  ? 'bg-white border-blue-600 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
                }
              `}>
              <div
                  className={`
                    items-center justify-center w-4 h-4 rounded-full border-2 transition-all duration-100
                    ${step.status === 'completed' 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : step.status === 'current'
                      ? 'bg-white border-blue-600 text-blue-600'
                      : 'bg-white border-gray-300 text-gray-400'
                    }
                  `}
              >
              </div>
              <div className="text-sm">
                {step.label}
              </div>
              
            </div>
            

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div className="flex-1 mx-2">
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