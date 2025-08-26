import React from 'react';
import { Check } from 'lucide-react';


// Stepper Component
interface StepSection {
  id: number;
  label: string;
  status: 'completed' | 'current' | 'pending';
}

interface StepSection {
  steps: StepSection[];
}

const Stepper: React.FC<StepSection> = ({ steps }) => {
  return (
    <nav className="flex items-center w-full" aria-label="Progress">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          {/* Step */}
          
          {/* Label */}
          <div className={
              `py-2 px-3 rounded-lg border-2 flex
                ${step.status === 'completed' 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : step.status === 'current'
                  ? 'bg-white border-blue-600 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
                }
              `}>
                {/* <div className="pr-2"> */}
                  <button 
                    className={`w-6 h-6 rounded-full border-2 transition-colors ${
                      step.status === 'completed'
                      ? 'bg-blue-600 border-blue-600'
                      : step.status === 'current'
                      ? 'bg-blue-600 border-blue-600'
                      : 'bg-white border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    {step.status === 'current' && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto"></div>
                    )}
                    {
                    step.status === 'completed' && (
                      <Check className="w-4 h-4" />
                    )
                    }
                  </button>
                {/* </div> */}
                {step.label}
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