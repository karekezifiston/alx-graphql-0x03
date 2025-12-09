import React from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import ErrorProneComponent from '@/components/ErrorProneComponent';

const TestErrorPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Error Boundary Test Page</h1>
        <p className="mb-4 text-gray-600">
          This page demonstrates error boundary functionality. 
          The component below will throw an error.
        </p>
        
        <ErrorBoundary>
          <ErrorProneComponent />
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default TestErrorPage;