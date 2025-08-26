import React from 'react';

interface Step {
  id: number;
  title: string;
  description?: string;
  status: 'completed' | 'current' | 'pending';
}

interface ProgressionStepsProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
}

const ProgressionSteps: React.FC<ProgressionStepsProps> = ({
  steps,
  currentStep,
  onStepClick
}) => {
  const getStepStatus = (stepId: number): 'completed' | 'current' | 'pending' => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  const getStepClasses = (status: string) => {
    const baseClasses = "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all duration-200";
    
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-blue-600 text-white`;
      case 'current':
        return `${baseClasses} bg-blue-600 text-white ring-4 ring-blue-200`;
      case 'pending':
        return `${baseClasses} bg-gray-200 text-gray-600`;
      default:
        return baseClasses;
    }
  };

  const getLineClasses = (index: number) => {
    const isCompleted = index < currentStep - 1;
    return `flex-1 h-0.5 mx-4 transition-all duration-300 ${
      isCompleted ? 'bg-blue-600' : 'bg-gray-200'
    }`;
  };

  const getTitleClasses = (status: string) => {
    const baseClasses = "text-sm font-medium mt-2 transition-all duration-200";
    
    switch (status) {
      case 'completed':
        return `${baseClasses} text-blue-600`;
      case 'current':
        return `${baseClasses} text-blue-600 font-semibold`;
      case 'pending':
        return `${baseClasses} text-gray-500`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* Progress Bar Container */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => {
          const status = getStepStatus(step.id);
          
          return (
            <React.Fragment key={step.id}>
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() => onStepClick?.(step.id)}
                  className={`${getStepClasses(status)} ${
                    onStepClick ? 'cursor-pointer hover:scale-110' : 'cursor-default'
                  }`}
                  disabled={!onStepClick}
                >
                  {status === 'completed' ? (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </button>
                
                {/* Step Title */}
                <span className={getTitleClasses(status)}>
                  {step.title}
                </span>
                
                {/* Step Description */}
                {step.description && (
                  <span className="text-xs text-gray-400 mt-1 text-center max-w-20">
                    {step.description}
                  </span>
                )}
              </div>
              
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className={getLineClasses(step.id)} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Current Step Info */}
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          ขั้นตอนที่ {currentStep}: {steps.find(s => s.id === currentStep)?.title}
        </h3>
        <div className="text-sm text-gray-600">
          {currentStep} จาก {steps.length} ขั้นตอน
        </div>
      </div>
    </div>
  );
};

// Example usage component
const ExampleUsage: React.FC = () => {
  const [currentStep, setCurrentStep] = React.useState(2);

  const steps: Step[] = [
    {
      id: 1,
      title: 'ข้อมูลลูกค้า',
      description: 'กรอกข้อมูลส่วนตัว',
      status: 'completed'
    },
    {
      id: 2,
      title: 'ข้อมูลสินค้า/สินเชื่อ',
      description: 'เลือกสินค้าและเงื่อนไข',
      status: 'current'
    },
    {
      id: 3,
      title: 'ตรวจสอบเอกสาร',
      description: 'อัพโหลดเอกสารที่จำเป็น',
      status: 'pending'
    },
    {
      id: 4,
      title: 'ยืนยันการสมัคร',
      description: 'ตรวจสอบข้อมูลและยืนยัน',
      status: 'pending'
    },
    {
      id: 5,
      title: 'สำเร็จ',
      description: 'การสมัครเสร็จสิ้น',
      status: 'pending'
    }
  ];

  const handleStepClick = (stepId: number) => {
    // Only allow clicking on completed steps or current step
    if (stepId <= currentStep) {
      setCurrentStep(stepId);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-8 text-gray-800">
          ขั้นตอนการสมัคร
        </h1>
        
        <ProgressionSteps
          steps={steps}
          currentStep={currentStep}
          onStepClick={handleStepClick}
        />

        {/* Navigation Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400 transition-colors"
          >
            ย้อนกลับ
          </button>
          <button
            onClick={handleNext}
            disabled={currentStep === steps.length}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
          >
            ถัดไป
          </button>
        </div>

        {/* Step Content Area */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            {steps.find(s => s.id === currentStep)?.title}
          </h2>
          <p className="text-gray-600">
            เนื้อหาของขั้นตอนที่ {currentStep} จะแสดงที่นี่
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              {steps.find(s => s.id === currentStep)?.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExampleUsage;
export { ProgressionSteps };