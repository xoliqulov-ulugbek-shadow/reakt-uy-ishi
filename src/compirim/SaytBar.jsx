import React from 'react'

const SaytBar = () => {
  return (
<div className="w-[250px] h-[100vh] bg-white shadow-[0px_10px_60px_0px_#E2ECF980] p-5">
  <div className="flex flex-col gap-6 mt-10">
    <a href="#" className="hover:bg-[#E0F2FE] p-3 rounded-lg">Dashboard</a>
    <a href="#" className="hover:bg-[#E0F2FE] p-3 rounded-lg">Product</a>
    <a href="#" className="p-3 rounded-lg bg-[#5932EA] text-[#FFFFFF]">Customers</a>
    <a href="#" className="hover:bg-[#E0F2FE] p-3 rounded-lg">Income</a>
    <a href="#" className="hover:bg-[#E0F2FE] p-3 rounded-lg">Promote</a>
    <a href="#" className="hover:bg-[#E0F2FE] p-3 rounded-lg">Help</a>
  </div>
</div>
  )
}

export default SaytBar