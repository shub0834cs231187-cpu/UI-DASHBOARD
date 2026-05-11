import React from 'react'

export default function Tabs({ tabs, active, onChange }){
  return (
    <div className="flex h-[36px] border-b border-[#d7dce6]">
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`h-[36px] border border-b-0 px-4 text-[14px] ${t===active ? 'border-[#d7dce6] bg-white text-[#1268e8]' : 'border-[#d7dce6] bg-white text-[#686b77]'}`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
