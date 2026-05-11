import React, { useState } from 'react'
import { FiCheck, FiInfo, FiList } from 'react-icons/fi'

export default function StatusTable({ statuses, setStatuses, selectedStatusIds = new Set() }){
  const [showAddForm, setShowAddForm] = useState(true)
  const [editing, setEditing] = useState(null)
  const [code, setCode] = useState('')
  const [label, setLabel] = useState('')

  const trimmedCode = code.trim()
  const trimmedLabel = label.trim()
  const duplicateCode = trimmedCode && statuses.some(s => (
    s.code.toLowerCase() === trimmedCode.toLowerCase() && s.id !== editing?.id
  ))
  const duplicateLabel = trimmedLabel && statuses.some(s => (
    s.label.toLowerCase() === trimmedLabel.toLowerCase() && s.id !== editing?.id
  ))
  const canSubmit = trimmedCode && trimmedLabel && !duplicateCode && !duplicateLabel

  function handleDelete(id){
    setStatuses(prev => prev.filter(s=>s.id!==id))
  }

  function resetForm(){
    setCode('')
    setLabel('')
    setEditing(null)
  }

  function handleSave(){
    if(!canSubmit) return

    const newItem = {
      code: trimmedCode,
      label: trimmedLabel
    }

    if(editing){
      setStatuses(prev => prev.map(s => s.id===editing.id ? {...s, ...newItem} : s))
    } else {
      setStatuses(prev => [{ id: Date.now(), ...newItem }, ...prev])
    }
    resetForm()
  }

  function handleEdit(status){
    setEditing(status)
    setCode(status.code)
    setLabel(status.label)
    setShowAddForm(true)
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-[15px] font-semibold leading-none text-[#191b24]">DMS Status List</h2>
        <p className="mt-1 text-[13px] leading-none text-[#767887]">Add and manage the DMS statuses available for mapping.</p>
      </div>

      <div className="border border-[#d9dce4] bg-white">
        <div className="grid h-[39px] grid-cols-[60px_116px_1fr] items-center border-b border-[#d9dce4] text-[11px] font-bold uppercase text-[#2e313b]">
          <div className="flex items-center gap-3 px-3 text-[15px] text-[#20242f]">
            <FiCheck />
            <FiList />
          </div>
          <div>Status Code <span className="font-normal text-[#1769e8]">↕ i</span></div>
          <div>DMS Status Label <span className="font-normal text-[#1769e8]">↕ i</span></div>
        </div>
        {statuses.length===0 ? (
          <div className="flex h-[121px] flex-col items-center justify-center border-b border-[#d9dce4] text-center">
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#a5a8b4] text-white">
              <FiInfo />
            </div>
            <div className="text-[15px] leading-none text-[#30323d]">No DMS Statuses defined yet.</div>
            <div className="mt-2 max-w-[230px] text-[12px] leading-[15px] text-[#767887]">
              Import a status map or add statuses manually to begin mapping.
            </div>
          </div>
        ) : (
          <table className="w-full text-left">
            <tbody>
              {statuses.map((s, index) => (
                <tr key={s.id} className="grid grid-cols-[60px_116px_1fr] border-b border-[#e7e9ee] text-[13px]">
                  <td className="flex items-center gap-3 px-3 py-2 text-[#20242f]">
                    <span className="flex w-3 justify-center text-[#14c872]">
                      {selectedStatusIds.has(String(s.id)) ? <FiCheck size={13} strokeWidth={2.6} /> : null}
                    </span>
                    <span>{index + 1}</span>
                  </td>
                  <td className="py-2">{s.code}</td>
                  <td className="flex items-center justify-between py-2 pr-3">
                    <span>{s.label}</span>
                    <span>
                      <button onClick={()=>handleEdit(s)} className="mr-2 text-[12px] text-accent">Edit</button>
                      <button onClick={()=>handleDelete(s.id)} className="text-[12px] text-[#e53935]">Delete</button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {showAddForm ? (
          <div className="border-t border-[#d9dce4] bg-[#f7f8fb] px-3 pb-3 pt-3">
            <h3 className="mb-2 text-[15px] font-normal leading-none text-[#191b24]">
              {editing ? 'Edit DMS Status' : 'Add DMS Status'}
            </h3>
            <div className="grid grid-cols-[120px_1fr] gap-2">
              <div>
                <input
                  aria-describedby={duplicateCode ? 'status-code-error' : undefined}
                  aria-invalid={Boolean(duplicateCode)}
                  value={code}
                  onChange={e=>setCode(e.target.value)}
                  placeholder="Status Code"
                  className={`h-[42px] w-full rounded-none border bg-white px-2 text-[12px] text-[#30323d] outline-none placeholder:text-[#767887] focus:border-[#1769e8] ${
                    duplicateCode ? 'border-[#ff9e2c]' : 'border-[#cfd5df]'
                  }`}
                />
                {duplicateCode && (
                  <div id="status-code-error" className="mt-1 flex items-center gap-1 text-[11px] leading-[14px] text-[#767887]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ff9e2c] text-[10px] font-bold text-white">!</span>
                    This code is already in use.
                  </div>
                )}
              </div>
              <div>
                <input
                  value={label}
                  onChange={e=>setLabel(e.target.value)}
                  placeholder="DMS Status Label"
                  aria-describedby={duplicateLabel ? 'status-label-error' : undefined}
                  aria-invalid={Boolean(duplicateLabel)}
                  className={`h-[42px] w-full rounded-none border bg-white px-2 text-[12px] text-[#30323d] outline-none placeholder:text-[#767887] focus:border-[#1769e8] ${
                    duplicateLabel ? 'border-[#ff9e2c]' : 'border-[#cfd5df]'
                  }`}
                />
                {duplicateLabel && (
                  <div id="status-label-error" className="mt-1 flex items-center gap-1 text-[11px] leading-[14px] text-[#767887]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ff9e2c] text-[10px] font-bold text-white">!</span>
                    This DMS Status Label already exists. Labels must be unique.
                  </div>
                )}
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={!canSubmit}
                className={`h-[22px] rounded-sm px-3 text-[11px] font-medium uppercase ${
                  canSubmit
                    ? 'bg-[#1769e8] text-white'
                    : 'bg-[#dcdde0] text-[#999ca5]'
                }`}
              >
                + {editing ? 'Save' : 'Add'}
              </button>
              <button type="button" onClick={resetForm} className="h-[22px] rounded-sm border border-[#1769e8] bg-white px-3 text-[11px] font-medium uppercase text-[#1769e8]">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={()=>setShowAddForm(true)} className="h-[37px] px-3 text-[12px] font-medium uppercase text-[#1268e8]">
            + Add DMS Status
          </button>
        )}
      </div>
    </div>
  )
}
