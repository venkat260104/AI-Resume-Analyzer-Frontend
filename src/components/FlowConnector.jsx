import React from 'react';

const FlowConnector = ({ active }) => {
  return (
    <div className="flow-connector" style={{ 
      opacity: active ? 1 : 0.2,
      transition: 'opacity 0.4s ease'
    }} />
  );
};

export default FlowConnector;
