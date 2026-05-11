import React from 'react'
import StatusRow from './StatusRow'

export default function AlignmentSection({ categories, statuses, mapping, setMapping, selectedStatusIds = new Set() }){
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-[15px] font-semibold leading-none text-[#191b24]">Status Alignment</h2>
        <p className="mt-1 text-[13px] leading-none text-[#767887]">Choose which DMS RO status corresponds to each PSSM repair status.</p>
      </div>

      <div className="border border-[#d9dce4] border-b-0">
        <div className="grid h-[39px] grid-cols-[192px_1fr] items-center bg-[#dfe5f0] text-[11px] font-bold uppercase text-[#2e313b]">
          <div className="px-3">Case Repair Status</div>
          <div className="border-l border-[#d6dbe5] px-4">DMS RO Status</div>
        </div>
        {Object.entries(categories).map(([cat, rows])=> (
          <div key={cat}>
            <div className="flex h-[35px] items-center border-b border-[#c8ceda] bg-[#dfe5f0] px-3 text-[11px] font-bold uppercase text-[#2e313b]">{cat}</div>
            <div>
              {rows.map((r) => {
                const value = mapping[cat]?.[r] || ''

                return (
                  <StatusRow
                    key={r}
                    label={r}
                    statuses={statuses}
                    value={value}
                    selectedStatusIds={selectedStatusIds}
                    onChange={(val)=>{
                      setMapping(prev => ({
                        ...prev,
                        [cat]: { ...(prev[cat]||{}), [r]: val }
                      }))
                    }}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
