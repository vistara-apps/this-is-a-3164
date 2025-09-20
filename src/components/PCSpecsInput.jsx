import React from 'react';
import { InputGroup } from './InputGroup';

export function PCSpecsInput({ userSpecs, setUserSpecs }) {
  const handleInputChange = (field, value) => {
    setUserSpecs(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <InputGroup
        label="CPU"
        placeholder="e.g., Intel i5-10400F, AMD Ryzen 5 3600"
        value={userSpecs.cpu}
        onChange={(value) => handleInputChange('cpu', value)}
      />
      
      <InputGroup
        label="GPU"
        placeholder="e.g., NVIDIA RTX 3060, AMD RX 6600"
        value={userSpecs.gpu}
        onChange={(value) => handleInputChange('gpu', value)}
      />
      
      <InputGroup
        label="RAM"
        placeholder="e.g., 16GB, 32GB"
        value={userSpecs.ram}
        onChange={(value) => handleInputChange('ram', value)}
      />
      
      <InputGroup
        label="Operating System"
        placeholder="e.g., Windows 11, Windows 10"
        value={userSpecs.os}
        onChange={(value) => handleInputChange('os', value)}
      />
    </div>
  );
}