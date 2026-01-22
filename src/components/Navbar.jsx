import React from "react";

const Navbar = () => {
  return (
    <div>
      <nav className="nav flex justify-between items-center bg-slate-700 text-white ">
        <div className="logo">
          <span className="font-bold text-4xl  items-center justify-center m-5">
            iTask
          </span>
        </div>
        <ul className=" text-white font-bold ul flex justify-center item-center gap-8 m-3  ">
          <li className=" cursor-pointer hover:font-extrabold">Home</li>
          <li className=" cursor-pointer hover:font-extrabold">YourTask</li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
