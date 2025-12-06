import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-5 bg-black text-white">
      <div className="flex gap-2">
        <div className="text-yellow-500 font-bold">Chella</div>

        <div>Reward App</div>
      </div>
      <div>
        <div className="flex gap-2"></div>
        <button className="px-2 py-1 bg-black border border-yellow-500 text-yellow-500 rounded-md">
          Login{" "}
        </button>

        <button className="px-2 py-1 bg-yellow-500 border border-yellow-500 text-black rounded-md">
          {" "}
          Get Statrted
        </button>
      </div>
    </nav>
  );
}
