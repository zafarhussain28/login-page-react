import React from 'react';

const MobileFrame = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1F1F1] p-4">
      <div className="w-full max-w-[375px] min-h-[667px] bg-white shadow-mobile overflow-hidden relative border border-gray-200 rounded-[20px] flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;
