"use client";

const FooterComp = () => {
  return (
    <div className="flex justify-end items-center text-sm me-4 gap-1 text-center h-full">
      {/* © {new Date().getFullYear()} HSBLCO. All rights reserved. */}
      The <span className="text-primary font-bold"> HSBLCO LLC </span> Solution
      V.3.1
    </div>
  );
};

export default FooterComp;
