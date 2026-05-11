import React from 'react'
import { sidebarMenu } from '../data/mockData'

export default function Sidebar({ active='Customize Your Database', onSelect }) {
  return (
    <aside className="fixed bottom-0 left-0 top-0 z-50 w-[226px] bg-[#3c3e4d] text-white">
      <div className="flex h-[138px] items-center justify-center border-b border-[#2e303c]">
        <div className="flex h-[101px] w-[151px] items-center justify-center bg-white">
          <div className="font-sans text-[31px] font-bold tracking-[-1px] text-[#006b86]">Decisiv</div>
        </div>
      </div>
      <div className="border-t border-white/5 px-2 py-3">
        <h2 className="mb-2 px-1 text-[13px] font-semibold uppercase leading-none text-white">Admin Tools:</h2>
        {sidebarMenu.map((item) => (
          <button
            key={item}
            onClick={() => onSelect && onSelect(item)}
            className={`block w-full px-1 text-left text-[11px] font-medium leading-[15px] underline underline-offset-2 hover:text-[#9cc4ff] ${item===active ? 'text-white' : 'text-white/95'}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#3c3e4d]">
        <div className="absolute bottom-2 left-5 h-9 w-9 rounded-full bg-[#35a9ff]" />
        <div className="absolute bottom-[25px] left-[51px] flex h-6 min-w-6 items-center justify-center rounded-full bg-[#e64b75] px-1 text-[12px] font-bold">6</div>
      </div>
    </aside>
  )
}
