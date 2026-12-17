import React from 'react'

const StatusBadge = ({ status }) => {
  return (
    <span className={`inline-flex items-center justify-center min-w-[74px] h-[27px] px-3 rounded border text-[12px] font-medium ${
      status === "Active"
        ? "bg-[#D5F5EE] text-[#008767] border-[#00B087]"
        : "bg-[#FCE8E8] text-[#DF0404] border-[#DF0404]"
    }`}>
      {status}
    </span>
  )
}

export default StatusBadge