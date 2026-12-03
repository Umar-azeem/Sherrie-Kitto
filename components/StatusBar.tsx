import { MoveRight } from "lucide-react";

const StatusBar = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] shadow-lg h-12 flex items-center pulse-bar">
      <div className="inline-block whitespace-nowrap custom-marquee text-white font-bold text-md tracking-wider drop-shadow-lg glow-text">
        <span>
          Locate a Loan Officer <MoveRight className="inline-block mx-4" />{" "}
          (406) 539-3501 &nbsp;&nbsp;•&nbsp;&nbsp; Locate a Loan Officer{" "}
          <MoveRight className="inline-block mx-4" /> (406) 539-3501
          &nbsp;&nbsp;•&nbsp;&nbsp; Locate a Loan Officer{" "}
          <MoveRight className="inline-block mx-4" /> (406) 539-3501
          &nbsp;&nbsp;•&nbsp;&nbsp; Locate a Loan Officer{" "}
          <MoveRight className="inline-block mx-4" /> (406) 539-3501
        </span>
      </div>

      <div className="absolute inset-0 pointer-events-none custom-shimmer" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1 left-1/4 w-1 h-1 bg-white/30 rounded-full animate-ping"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute bottom-2 right-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping"
          style={{ animationDelay: "1.2s" }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-1 h-1 bg-white/25 rounded-full animate-ping"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </div>
  );
};

export default StatusBar;