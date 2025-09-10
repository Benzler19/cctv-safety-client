import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { Button } from "primereact";
import "../container/";
function Header(props) {
  const [dateTime, setDateTime] = useState({
    currentDate: "",
    currentTime: "",
  });
  const updateDateTime = () => {
    const now = new Date();
    const currentDate = now.toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const currentTime = now.toLocaleTimeString("th-TH", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit", // add seconds if you want
    });
    setDateTime({ currentDate, currentTime });
  };

  useEffect(() => {
    updateDateTime(); // set initial
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div>
      <div className="h-[3.8rem] ml-[0px] xl:ml-[175px] flex flex-wrap justify-between z-[800] bg-[#e2e2e2] xl:bg-[#FFFFFF]">
        <div className="xl:hidden">
          <button
            onClick={() => {
              props.handleSidebarToggle();
            }}
            className=" text-white h-full pi pi-bars bg-slate-900 px-5"
          />
        </div>
        <div className="max-xl:hidden parallelogram bg-custom-light-gray ml-[5rem] h-[3rem] mt-2"></div>
        <div className="max-xl:hidden parallelogram bg-custom-green ml-[5rem] h-full -mt-[4rem]"></div>
        <div className="max-xl:hidden flex items-center parallelogram -mt-[3.2rem] bg-custom-gray ml-[5.3rem] h-[3rem]">
          <div className="text-black absolute mt-2 text-2xl font-medium">
            <label>CCTV SAFETY ZONE</label>
          </div>
          <div>
            <label className="max-xl:hidden flex justify-end items-center text-xl mr-[10rem] translate-y-3 text-black">
              {dateTime.currentDate}
            </label>
            <label className="max-xl:hidden flex justify-end items-center text-2xl font-bold mr-5 -translate-y-5 text-black">
              {dateTime.currentTime}
            </label>
          </div>
        </div>
      </div>
      {/* </div> */}
    </div>
  );
}
export default Header;
