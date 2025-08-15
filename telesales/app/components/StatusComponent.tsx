import React from 'react';

interface StatusComponentProps {
  isReady?: boolean;
  progress?: number; // 0-100
  time?: string; // format: "HH:MM:SS"
}

const StatusComponent: React.FC<StatusComponentProps> = ({ 
  isReady = false, 
  progress = 0,
  time = "00:00:00"
}) => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 rounded-lg w-64">
      {/* Status Text */}
      <div className="text-center mb-4 pt-4">
        <h1 className="text-lg font-medium text-gray-600">
          {isReady ? 'Ready' : 'Not Ready'}
        </h1>
      </div>

      {/* Divider Line */}
      <div className="w-full border-t border-gray-300 mb-4"></div>

      {/* Progress Circle */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="w-10 h-5 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-blue-600">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>

      {/* Timer Display */}
      <div className="text-center pb-4">
        <div className="text-xl font-mono text-gray-500 tracking-wider">
          {time}
        </div>
      </div>
    </div>
  );
};

export default StatusComponent;