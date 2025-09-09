import React from 'react';
import { Check } from 'lucide-react';
import {
  CheckCircleOutlined,
  DoubleRightOutlined
} from '@ant-design/icons';


// Stepper Component
interface StepSection {
  id: number;
  label: string;
  status: 'completed' | 'current' | 'pending';
  salesToolType?: string;
}

interface SectionStep {
  salesToolType: string,
  steps: StepSection[];
}


const Stepper: React.FC<SectionStep> = ({ salesToolType, steps }) => {
  // const listSection = steps.find(s => s.salesToolType === salesToolType);
  const tempSection : StepSection[]  = steps;


  return (
    <nav className="flex items-center w-full" aria-label="Progress">
      {tempSection.map((step, index) => (
        <React.Fragment key={step.id}>
          {/* Step */}
          
          {/* Label */}
          <div className={
              `inline-block text-center flex-1 py-2 rounded-lg border-2 flex items-center text-sm
                ${step.status === 'completed' 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : step.status === 'current'
                  ? 'bg-white border-blue-600 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
                }
              `}>
                {/* <div className="pr-2"> */}
                  <button 
                    className={`w-4 h-4 mr-1 rounded-full border-2 transition-colors ${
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
                      <CheckCircleOutlined style={{ fontSize: '16px'}}/>
                    )
                    }
                  </button>
                {/* </div> */}
                {step.label}
            </div>
            

          {/* Connector Line */}
          {index < tempSection.length - 1 && (
            <div className="flex">
              <DoubleRightOutlined style={{ fontSize: '20px', color: `
                  ${tempSection[index + 1].status === 'completed' || step.status === 'completed'
                    ? '#4F79F6'
                    : '#BFC7CF'
                  }
                `}}/>
              {/* <div
                className={`
                  h-0.5 transition-all duration-200
                  ${steps[index + 1].status === 'completed' || step.status === 'completed'
                    ? 'bg-blue-600'
                    : 'bg-gray-300'
                  }
                `}
              />*/}
            </div> 
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Stepper;
export type { SectionStep };
export type { StepSection };