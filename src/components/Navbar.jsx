import React from 'react'
import { navbarMenu } from '../data/mockData'

export default function Navbar() {
  return (
    <header className="fixed left-[226px] right-0 top-0 z-40 border-t-[5px] border-[#21c97a] bg-[#24252d] text-white">
      <div className="h-[67px] px-4">
        <div className="flex h-[35px] items-start justify-between pt-2">
          <div>
            <div className="text-[15px] font-bold leading-none">OEM/Portal Name &gt;</div>
            <div className="mt-1 text-[11px] leading-none text-white">Welcome: johnsmith@company.com @ Dealer Name (########)</div>
          </div>
        </div>
        <nav className="flex h-[27px] items-center gap-[22px] overflow-hidden whitespace-nowrap text-[11px] uppercase leading-none">
          {navbarMenu.map((item) => (
            <button key={item} className="text-white transition hover:text-[#9cc4ff]">{item}</button>
          ))}
        </nav>
      </div>
    </header>
  )
}
