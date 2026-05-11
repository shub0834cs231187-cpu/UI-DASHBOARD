import React from 'react'
import { FiCheckSquare, FiClock, FiFileText, FiInfo, FiLogIn, FiMapPin, FiTool, FiTruck, FiXSquare } from 'react-icons/fi'

const statusStyles = {
  Appointment: ['#0999f7', FiCheckSquare],
  'Checked-In': ['#0999f7', FiLogIn],
  Diagnosing: ['#0999f7', FiTool],
  Triage: ['#0999f7', FiTool],
  Approved: ['#14c872', FiCheckSquare],
  'Pending Approval': ['#ff9d00', FiFileText],
  Declined: ['#ff3838', FiXSquare],
  'Road Test': ['#0999f7', FiMapPin],
  Sublet: ['#0999f7', FiInfo],
  'Hold (Parts)': ['#ff9d00', FiClock],
  'Parts BO': ['#ff9d00', FiClock],
  'Parts (Ordered)': ['#ff9d00', FiFileText],
  'Asset Ready': ['#14c872', FiTruck],
  'Asset Released': ['#14c872', FiLogIn],
  Invoice: ['#0999f7', FiFileText],
  'Drop-Off': ['#0999f7', FiMapPin],
  'Pick-Up': ['#0999f7', FiMapPin],
  'Hold (Vehicle)': ['#ff9d00', FiClock],
  Waiting: ['#ff9d00', FiClock],
  'Yard (Waiting)': ['#ff9d00', FiClock]
}

export default function StatusRow({ label, statuses, value, selectedStatusIds = new Set(), onChange }){
  const [color, Icon] = statusStyles[label] || ['#0999f7', FiTool]
  const currentValue = String(value || '')

  return (
    <div className="grid min-h-[43px] grid-cols-[192px_1fr] border-b border-[#d9dce4] bg-[#f8f9fb]">
      <div className="flex items-center gap-2 px-2 text-[13px] text-[#30323d]">
        <span className="flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-sm text-white" style={{ backgroundColor: color }}>
          <Icon size={15} strokeWidth={2.5} />
        </span>
        <span>{label}</span>
      </div>
      <div className="flex items-center bg-white px-4">
        <select value={currentValue} onChange={e=>onChange(e.target.value)} className="h-[27px] w-full rounded-none border border-[#cfd5df] bg-[#f7f8fa] px-2 text-[13px] text-[#4b4e59] outline-none">
          <option value=""></option>
          {statuses.map(s => {
            const optionValue = String(s.id)
            const isSelectedElsewhere = selectedStatusIds.has(optionValue) && optionValue !== currentValue

            return (
              <option key={s.id} value={optionValue} disabled={isSelectedElsewhere}>
                {s.code} - {s.label}
              </option>
            )
          })}
        </select>
      </div>
    </div>
  )
}
