import React from "react";

const Tag = ({ filled, value }) => {
  return (
    <div
      className={`${
        filled ? "bg-cyan text-[#013416]" : "text-white"
      } border-[1px] border-cyan rounded-[12px] px-[10px] py-[5px] `}
    >
      <p className="text-xs">{value}</p>
    </div>
  );
};

export default Tag;
