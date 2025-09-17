import React from "react";
import Navbar from "../components/Navbar";
import Tag from "../components/Tag";

function History() {
  const typeToIcon = {
    Withdrawal: "/src/assets/icons/referal.svg",
    "Cycle Completion": "/src/assets/icons/cycleCompletion.svg",
    "Slot Purchase": "/src/assets/icons/slotPurchase.svg",
    "Referral Commission": "/src/assets/icons/referal.svg",
  };

  const typeToAmountColor = {
    Withdrawal: "text-orange-400",
    "Cycle Completion": "text-green-500",
    "Slot Purchase": "text-red-500",
    "Referral Commission": "text-green-500",
  };
  const dummyTransaction = [
    {
      id: 1,
      time: "2 hours ago",
      type: "Cycle Completion",
      desc: "Slot#1247 completed",
      status: "Completed",
      amount: "+$20",
    },
    {
      id: 2,
      time: "1 day ago",
      type: "Slot Purchase",
      desc: "3 slots purchased",
      status: "Completed",
      amount: "-$45",
    },
    {
      id: 3,
      time: "2 days ago",
      type: "Referral Commission",
      desc: "From user Ox9876...4321",
      status: "Completed",
      amount: "+$3",
    },
    {
      id: 4,
      time: "3 days ago ",
      type: "Withdrawal",
      desc: "Withdrawn to wallet",
      status: "Completed",
      amount: "-$50",
    },
  ];
  return (
    <div className="w-full bg-[#2F1E6B80] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] py-[12px] px-[30px] rounded-[16px] flex flex-col gap-[40px] backdrop-blur-lg">
      <Navbar />
      <div className="flex flex-col gap-[15px]">
        <div className="flex flex-row items-center justify-center gap-[10px] w-fit">
          <img
            src="/src/assets/icons/history.svg"
            className="h-[18px] w-[18px]"
            alt=""
          />
          <p className="text-[24px] font-bold text-cyan">Transaction History</p>
        </div>
        <div className="flex flex-col py-[10px] divide-y-[1px] divide-white/20 text-white">
          {dummyTransaction.map((item) => (
            <div
              key={item.id}
              className="flex flex-row items-center justify-between gap-[20px] py-[20px]"
            >
              <div className="w-auto flex flex-row items-center gap-[15px]">
                <img
                  src={typeToIcon[item.type] || "/src/assets/icons/time.svg"}
                  className="h-[32px] w-[32px]"
                  alt=""
                />
                <div className="flex flex-col gap-2">
                  <div className="flex flex-row gap-[15px]">
                    <p className="text-[16px] text-cyan">{item.type}</p>
                    <Tag filled={true} value={item.status} />
                  </div>
                  <div className="flex flex-row text-[12px] gap-1">
                    <p>{item.time}</p>·<p>{item.desc}</p>
                  </div>
                </div>
              </div>
              <div className="w-fit ml-auto flex flex-row items-center justify-center gap-1">
                <div className="flex flex-col gap-[6px]">
                  <p
                    className={`${
                      typeToAmountColor[item.type] || ""
                    } text-[14px]`}
                  >
                    {item.amount}
                  </p>
                  <p className="text-gray-400 text-[14px]">USDT</p>
                </div>
                <button className="h-[32px] w-[32px] flex items-center justify-center cursor-pointer">
                  <img
                    src="/src/assets/icons/share.svg"
                    className="h-[14px] w-[14px]"
                    alt=""
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default History;
