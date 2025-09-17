import React from "react";

function Footer() {
  return (
    <footer className="border-[1px] border-cyan rounded-[10px] bg-[#05005633] px-4 py-[24px] max-w-[1200px] mx-auto">
      <div className="flex flex-row gap-[10px]">
        <img
          src="/src/assets/icons/dot.svg"
          className="h-[24px] w-[24px]"
          alt=""
        />
        <p className="text-[15px] font-bold text-white">
          Decentralized & Secure
        </p>
      </div>
      <ul className="list-disc pl-4 text-white pt-4">
        <li>All transactions processed via immutable smart contracts</li>
        <li>No admin access to user funds - 100% decentralized</li>
        <li>Transparent buyback pool for system stability</li>
        <li>Multi-layered anti-fraud protection</li>
      </ul>
    </footer>
  );
}

export default Footer;
