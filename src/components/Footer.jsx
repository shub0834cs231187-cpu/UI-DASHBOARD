import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-[92px] flex items-end justify-between pb-3 text-[11px] text-[#20242f]">
      <div className="flex items-center gap-2">
        <span>Copyright © 2026 Decisiv, Inc.</span>
        <span>|</span>
        <a className="text-[#1268e8]" href="#">Policies &amp; Agreements</a>
        <span>|</span>
        <a className="text-[#1268e8]" href="#">Privacy Policy</a>
        <span>|</span>
        <a className="text-[#1268e8]" href="#">News Center</a>
        <span>|</span>
        <a className="text-[#1268e8]" href="#">Cookie Preferences</a>
        <span>|</span>
        <span>Version ##########</span>
      </div>
      <div className="text-right leading-none">
        <div className="text-[12px] font-semibold uppercase text-[#c6c8cf]">Powered by</div>
        <div className="text-[24px] font-bold tracking-[-1px] text-[#006b86]">Decisiv</div>
      </div>
    </footer>
  )
}
