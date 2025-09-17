import React from "react";

const KPICards = ({ header, content, icon, children, className }) => {
  return (
    <div
      className={`${className} h-full min-h-[220px] border-[1px] border-cyan rounded-[12px] flex flex-col justify-between gap-[15px] px-4 py-6`}
    >
      <div className="flex flex-row items-center justify-between">
        <p className="text-white font-bold text-[16px] tracking-[-2%] leading-[100%]">
          {header}
        </p>
        <img src={icon} className="h-4 w-4" alt="" />
      </div>
      <p className="text-cyan font-extrabold text-[32px] leading-none tracking-normal">
        {content}
      </p>
      {children}
    </div>
  );
};

export default KPICards;
