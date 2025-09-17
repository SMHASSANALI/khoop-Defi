import React from "react";

const ConnectButton1 = () => {
  return (
    <button className="cursor-pointer bg-gradient-to-l from-cyan to-royalBlue hover:bg-gradient-to-r text-white flex flex-row items-center justify-center gap-[16px] rounded-[13px] px-[32px] py-[16px]">
      <img src="/src/assets/icons/wallet.svg" className="w-6 h-5" alt="" />
      <p> Connect Wallet</p>
    </button>
  );
};

export default ConnectButton1;
