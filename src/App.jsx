import React, { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Breadcrumb from './components/Breadcrumb'
import Tabs from './components/Tabs'
import StatusTable from './components/StatusTable'
import AlignmentSection from './components/AlignmentSection'
import Footer from './components/Footer'
import Toast from './components/Toast'
import ImportStatusMapModal from './components/ImportStatusMapModal'
import { initialStatuses, repairMapping, sidebarMenu } from './data/mockData'

export default function App(){
  const [statuses, setStatuses] = useState(() => {
    try {
      const raw = localStorage.getItem('dms_statuses')
      if(raw) return JSON.parse(raw)
    } catch (e){}
    return initialStatuses
  })

  const [mapping, setMapping] = useState(() => {
    try{
      const raw = localStorage.getItem('status_mapping')
      if(raw) return JSON.parse(raw)
    } catch(e){}
    const out = {}
    Object.keys(repairMapping).forEach(cat => {
      out[cat] = {}
      repairMapping[cat].forEach(row => out[cat][row] = '')
    })
    return out
  })

  const [toast, setToast] = useState(null)
  const [activeSidebar, setActiveSidebar] = useState(sidebarMenu[0])
  const [activeTab, setActiveTab] = useState('Operation Status Mapping')
  const [showImportModal, setShowImportModal] = useState(false)

  const defaultMapping = useMemo(() => {
    const out = {}
    Object.keys(repairMapping).forEach(k => {
      out[k] = Object.fromEntries(repairMapping[k].map(r => [r, '']))
    })
    return out
  }, [])

  const selectedStatusIds = useMemo(() => {
    const ids = new Set()
    Object.values(mapping).forEach(category => {
      Object.values(category || {}).forEach(value => {
        if(value) ids.add(String(value))
      })
    })
    return ids
  }, [mapping])

  function notify(title, message){
    setToast({ title, message })
  }

  function handleTabChange(tab){
    setActiveTab(tab)
    if(tab === 'Case/RO Status Mapping') setShowImportModal(true)
  }

  useEffect(()=>{
    try{ localStorage.setItem('dms_statuses', JSON.stringify(statuses)) }catch(e){}
  },[statuses])

  useEffect(()=>{
    try{ localStorage.setItem('status_mapping_draft', JSON.stringify(mapping)) }catch(e){}
  },[mapping])

  useEffect(()=>{
    function onSave(){
      try{ localStorage.setItem('status_mapping', JSON.stringify(mapping)) }catch(e){}
      notify('Saved','Status mappings saved successfully')
    }
    function onCancel(){
      // revert to last saved mapping from localStorage
      try{
        const raw = localStorage.getItem('status_mapping')
        if(raw) setMapping(JSON.parse(raw))
        else setMapping(defaultMapping)
      } catch(e){}
      notify('Canceled','Changes have been reverted')
    }
    window.addEventListener('mappingSave', onSave)
    window.addEventListener('mappingCancel', onCancel)
    return ()=>{
      window.removeEventListener('mappingSave', onSave)
      window.removeEventListener('mappingCancel', onCancel)
    }
  },[mapping, defaultMapping])

  return (
    <div className="min-h-screen bg-white text-ink">
      <Sidebar active={activeSidebar} onSelect={setActiveSidebar} />
      <Navbar />

      <main className="ml-[226px] min-h-screen pt-[72px]">
        <div className="content-shell px-4 pb-8 pt-2">
          <Breadcrumb items={["Administrative Tools","Customize Your Database","Status Mapping"]} />

          <section className="mb-5">
            <div className="flex items-center gap-2">
              <h1 className="text-[32px] font-normal leading-tight tracking-normal text-[#2b2d37]">Repair Status Mapping</h1>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent text-[11px] font-bold text-accent">i</span>
            </div>
            <p className="mt-1 text-[15px] text-[#767887]">
              Align your DMS statuses with PSSM repair statuses. Define how DMS Repair Order and Operation statuses are interpreted in PSSM.
            </p>
          </section>

          <Tabs tabs={["Case/RO Status Mapping","Operation Status Mapping"]} active={activeTab} onChange={handleTabChange} />

          <section className="mt-5 flex items-center justify-between">
            <button onClick={() => setShowImportModal(true)} className="inline-flex h-[32px] items-center gap-2 rounded-sm bg-[#1769e8] px-3 text-[13px] font-medium uppercase text-white shadow-sm">
              <span className="text-[18px] leading-none">⇧</span>
              Import Status Map
            </button>
            <button className="inline-flex h-[32px] items-center gap-2 px-1 text-[13px] font-medium uppercase text-[#a5a8b0]">
              <span className="text-[18px] leading-none">⇩</span>
              Export Status Map
            </button>
          </section>

          <div className="mt-4 grid grid-cols-[454px_1fr] gap-8">
            <div>
              <StatusTable statuses={statuses} setStatuses={setStatuses} selectedStatusIds={selectedStatusIds} />
            </div>
            <div>
              <AlignmentSection
                categories={repairMapping}
                statuses={statuses}
                mapping={mapping}
                setMapping={setMapping}
                selectedStatusIds={selectedStatusIds}
              />
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button onClick={() => window.dispatchEvent(new CustomEvent('mappingSave'))} className="h-[30px] rounded-sm bg-[#dcdde0] px-3 text-[12px] font-medium uppercase text-[#999ca5]">
              Save Changes
            </button>
            <button onClick={() => window.dispatchEvent(new CustomEvent('mappingCancel'))} className="h-[30px] rounded-sm border border-[#1769e8] bg-white px-3 text-[12px] font-medium uppercase text-[#1769e8]">
              Cancel
            </button>
          </div>

          <Footer />
        </div>
      </main>

      <Toast toast={toast} clear={()=>setToast(null)} />
      <ImportStatusMapModal
        open={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={(fileName) => notify('Imported', `${fileName} is ready to be validated.`)}
      />
    </div>
  )
}
