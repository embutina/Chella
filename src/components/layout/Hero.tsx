import React from "react";

export default function Hero() {
  return (
    <div className="mx-auto py-6">
      <div
        className="text-center 
  font-bold  
  
  
  
  text-white text-[70px]"
      >
        Turn Every Action Into Reward <br />
        <div className="text-yellow-500">Reward</div>
      </div>
      <div className="text-center text-white mt-5 text-[20px]">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
        illo incidunt sequi nam, deserunt similique eius saepe delectus neque,
        quasi officiis officia. Perferendis molestiae, nemo consequatur optio
        nisi magnam.
      </div>
      <div className="flex gap-2 justify "></div>
      <div className="text-center">
        <button className=" text-center px-2 py-1 bg-black border border-yellow-500 text-yellow-500 rounded-md">
          Login into Account{" "}
        </button>

        <button className="text-center px-2 py-1 bg-yellow-500 border border-yellow-500 text-black rounded-md">
          {" "}
          Get Statrted
        </button>
      </div>
    </div>
  );
}
