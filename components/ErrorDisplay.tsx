
import React from 'react';

interface ErrorDisplayProps {
  error: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <div className="bg-red-900/50 border border-red-500 rounded-lg p-8 max-w-2xl">
        <h2 className="text-2xl font-bold text-red-300 mb-4">An Error Occurred</h2>
        <p className="text-red-200">
          We encountered a problem while generating the portfolio.
        </p>
        <code className="block bg-gray-900 text-left text-sm text-red-200 p-4 mt-4 rounded-md overflow-x-auto">
          {error}
        </code>
      </div>
    </div>
  );
};

export default ErrorDisplay;
