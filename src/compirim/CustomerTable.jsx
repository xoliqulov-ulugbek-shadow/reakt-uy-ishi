import React from 'react'
import { members } from '../data/member'
import StatusBadge from "./StatusBadge"

const CustomerTable = () => {
  return (
    <div className='p-8 bg-white rounded shadow-[0px_10px_60px_0px_#E2ECF980] flex-1 rounded-[30px]'>
      <h2 className='text-xl font-semibold mb-4'>All Cuntomers</h2>
      <table className='w-full text-left'>
        <thead>
          <tr className='text-[#B5B7C0] text-[14px] border-b font-[500]'>
            <th className='py-2'>Customer Name</th>
            <th>Company</th>
            <th>Phone Number</th>
            <th>Email</th>
            <th>Country</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {members.map((members, index) => (
            <tr key={index} className='border-b hover:bg-gray-50 text-sm text-[#292D32] font-medium'>
              <td className='py-3'>{members.customer_name}</td>
              <td>{members.Company}</td>
              <td>{members.phoneNumber}</td>
              <td>{members.Email}</td>
              <td>{members.Country}</td>
         <td className="py-3"><StatusBadge status={members.Status} /></td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CustomerTable