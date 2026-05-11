import React from 'react'

export default function Breadcrumb({ items }) {
  return (
    <div className="mb-6 flex items-center gap-2 text-[12px]">
      {items.map((item, index) => (
        <React.Fragment key={item}>
          <span className={index === items.length - 1 ? 'text-[#767887]' : 'text-[#1268e8] underline underline-offset-2'}>{item}</span>
          {index < items.length - 1 && <span className="text-[#a7aab4]">&gt;</span>}
        </React.Fragment>
      ))}
    </div>
  )
}
