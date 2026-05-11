import React, { useEffect } from 'react'

export default function Toast({ toast, clear }){
  useEffect(()=>{
    if(!toast) return
    const id = setTimeout(clear, 3000)
    return ()=>clearTimeout(id)
  },[toast])

  if(!toast) return null
  return (
    <div className="fixed right-4 bottom-4 bg-white border p-3 rounded shadow">
      <div className="font-medium">{toast.title}</div>
      <div className="text-sm text-gray-600">{toast.message}</div>
    </div>
  )
}
