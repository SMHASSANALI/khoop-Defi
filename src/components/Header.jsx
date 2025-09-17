import React from "react";
import { Link } from "react-router-dom";
import ConnectButton1 from "./ConnectButton1";
import KPICards from "./KPICards";
import Tag from "./Tag";

function Header() {
  return (
    <header className="py-[10px] flex flex-col gap-[10px] mx-auto max-w-[1200px] w-full ">
      <div className="p-[20px] flex items-center justify-between rounded-[20px] border-pink-light border-[1px]">
        <Link to="/dashboard" className="flex flex-col gap-2">
          <img
            src="/src/assets/logoV2.png"
            className="h-auto w-[120px] border"
            alt=""
          />
          <p className="text-[15px] font-medium text-cyan">
            Decentralized slot community platform with automated payouts
          </p>
        </Link>
        <div className="flex flex-row items-center justify-center gap-[15px]">
          <button className="cursor-pointer border rounded-[6px] p-[8px] border-white/60">
            <img src="/src/assets/icons/sun.svg" className="w-4 h-4" alt="" />
          </button>
          <ConnectButton1 />
        </div>
      </div>
      <div className="flex flex-col gap-4 items-center justify-center h-full">
        <div className="flex flex-row gap-4 w-full h-full">
          <KPICards
            header={"My Slots"}
            icon={"/src/assets/icons/slots.svg"}
            content={"15"}
            className={"!w-4/12 !h-full"}
          >
            <div className="flex flex-row gap-2">
              <Tag filled={false} value={"8 Active"} />
              <Tag filled={true} value={"7 Completed"} />
            </div>
            <div className="mt-auto h-full flex flex-col gap-[15px]">
              <div className="flex flex-row items-center justify-between">
                <p className="text-sm text-white">Cycle Progress</p>
                <p className="text-sm text-white">46.7%</p>
              </div>
              <div className="w-full bg-white rounded-full h-2 relative">
                <div
                  className="absolute top-0 left-0 h-full bg-cyan rounded-full"
                  style={{ width: "46.7%" }}
                ></div>
              </div>
            </div>
          </KPICards>
          <KPICards
            header={"Total Earnings"}
            icon={"/src/assets/icons/earnings.svg"}
            content={"$140"}
            className={"!w-4/12 !h-full"}
          >
            <div className="mt-auto h-full flex flex-col gap-[15px]">
              <div className="flex flex-row items-center justify-between">
                <p className="text-sm text-white">Referral Commission:</p>
                <p className="text-sm text-cyan">$25</p>
              </div>
              <div className="flex flex-row items-center justify-between">
                <p className="text-sm text-white">Pending Payouts:</p>
                <p className="text-sm text-red-500">$160</p>
              </div>
            </div>
          </KPICards>
          <KPICards
            header={"Next Payout"}
            icon={"/src/assets/icons/nextPayout.svg"}
            content={"2h 34m"}
            className={"!w-4/12 !h-full"}
          >
            <div className="mt-auto h-full flex flex-col gap-[15px]">
              <p className="text-sm text-white">
                Estimated time for next cycle completion
              </p>
            </div>
          </KPICards>
        </div>
        <div className="flex flex-row gap-4 w-full h-full">
          <KPICards
            header={"Buyback Pool"}
            icon={"/src/assets/icons/buyback.svg"}
            content={"$285,000"}
            className={"!w-4/12 !h-full"}
          >
            <div className="mt-auto h-full flex flex-col gap-[15px]">
              <p className="text-sm text-white">
                Available for automatic payouts
              </p>
            </div>
          </KPICards>
          <KPICards
            header={"System Stats"}
            icon={"/src/assets/icons/systemStats.svg"}
            content={"1,247"}
            className={"!w-4/12 !h-full"}
          >
            <div className="mt-auto h-full flex flex-col gap-[15px]">
              <p className="text-sm text-white">
                Total participants in the system
              </p>
            </div>
          </KPICards>
          <KPICards
            header={"Purchase Limits"}
            icon={"/src/assets/icons/purchase.svg"}
            content={"43"}
            className={"!w-4/12 !h-full"}
          >
            <div className="mt-auto h-full flex flex-col">
              <p className="text-sm text-white">
                Slots remaining today (max 50)
              </p>
              <p className="text-sm text-white">Next purchase: 8m 22s</p>
            </div>
          </KPICards>
        </div>
      </div>
    </header>
  );
}

export default Header;
