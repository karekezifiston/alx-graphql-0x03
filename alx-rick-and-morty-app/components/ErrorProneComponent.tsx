import React from 'react';

const ErrorProneComponent: React.FC = () => {
  // This component intentionally throws an error for testing
  throw new Error('This is a test error!');
  
  // This code will never be reached
  return (
    <div>
      <h1>This will never render</h1>
    </div>
  );
};

export default ErrorProneComponent;