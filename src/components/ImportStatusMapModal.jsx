import React, { useEffect, useRef, useState } from 'react'
import { FiAlertCircle, FiDownload, FiGrid, FiHelpCircle, FiPaperclip, FiTrash2, FiUpload, FiX } from 'react-icons/fi'

const MAX_FILE_SIZE = 5 * 1024 * 1024

export default function ImportStatusMapModal({ open, onClose, onImport }) {
  const [fileName, setFileName] = useState('')
  const [fileSize, setFileSize] = useState('')
  const [fileError, setFileError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef(null)

  const hasUploadedFile = fileName && !isProcessing
  const canImport = hasUploadedFile && !fileError

  useEffect(() => {
    if (!isProcessing) return undefined
    const timer = window.setTimeout(() => setIsProcessing(false), 1200)
    return () => window.clearTimeout(timer)
  }, [isProcessing])

  if (!open) return null

  function handleChooseFile(event) {
    const file = event.target.files?.[0]
    const isInvalidType = file && !file.name.toLowerCase().endsWith('.csv')
    const isTooLarge = file && file.size > MAX_FILE_SIZE

    setFileName(file ? file.name : '')
    setFileSize(file ? formatFileSize(file.size) : '')
    setFileError(
      isInvalidType
        ? 'Invalid file type. Please upload a .csv file.'
        : isTooLarge
          ? 'File exceeds the maximum size of 5 MB'
          : ''
    )
    setIsProcessing(Boolean(file))
  }

  function handleImport() {
    if (!canImport) return
    onImport?.(fileName)
    handleClose()
  }

  function handleClose() {
    setFileName('')
    setFileSize('')
    setFileError('')
    setIsProcessing(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
    onClose?.()
  }

  function handleRemoveFile() {
    setFileName('')
    setFileSize('')
    setFileError('')
    setIsProcessing(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function formatFileSize(bytes) {
    if (!bytes) return '5 MB'
    const mb = bytes / (1024 * 1024)
    return `${Math.max(1, Math.round(mb))} MB`
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2f3038]/75 px-5 py-8">
      <div className="w-full max-w-[760px] overflow-hidden rounded-[3px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
        <div className="px-9 pb-9 pt-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close import status map"
              className="flex h-8 w-8 items-center justify-center text-[#1769e8] transition hover:text-[#0f55c8]"
            >
              <FiX size={24} strokeWidth={2.4} />
            </button>
          </div>

          <FiUpload className="mb-1 text-[#0999f7]" size={42} strokeWidth={1.8} />
          <h2 className="text-[32px] font-normal leading-[1.1] tracking-normal text-[#282a34]">
            Import Case/RO Status Map
          </h2>

          <div className="mt-5 flex gap-3 rounded-[2px] border-l-[3px] border-[#ff9d00] bg-[#ffedc9] px-4 py-4 text-[#20232c]">
            <FiAlertCircle className="mt-0.5 shrink-0 text-[#ff9d00]" size={21} strokeWidth={2.2} />
            <div>
              <div className="text-[18px] font-bold leading-[23px]">Importing a CSV will replace your current status map.</div>
              <p className="mt-0.5 max-w-[620px] text-[16px] leading-[21px]">
                All existing DMS Status entries and mappings will be overwritten. This action cannot be undone.
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-[660px] text-[18px] leading-[24px] text-[#777a89]">
            Choose a CSV file to import a status map. The file must include unique Status Codes and valid PSSM Status values.
          </p>

          <div className="mt-4">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleChooseFile}
            />
            {hasUploadedFile ? (
              <div>
                <div className={`flex min-h-[58px] items-center justify-between rounded-[2px] border bg-white px-3 ${
                  fileError ? 'border-[#ff9d00]' : 'border-[#cbd3df]'
                }`}>
                  <div>
                    <div className="text-[18px] leading-[24px] text-[#2a2d37]">{fileName}</div>
                    <div className={`mt-0.5 text-[15px] leading-none ${fileError ? 'text-[#ff3838]' : 'text-[#777a89]'}`}>
                      {fileSize || '5 MB'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    aria-label="Remove selected CSV file"
                    className="flex h-[31px] w-[39px] items-center justify-center rounded-[2px] border border-[#1769e8] text-[#1769e8] transition hover:bg-[#f3f7ff]"
                  >
                    <FiTrash2 size={18} strokeWidth={2.4} />
                  </button>
                </div>
                {fileError ? (
                  <div className="mt-2 flex items-center gap-2 text-[15px] leading-[20px] text-[#777a89]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff9d00] text-[13px] font-bold leading-none text-white">!</span>
                    {fileError}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => !isProcessing && fileInputRef.current?.click()}
                  className={`inline-flex h-[32px] items-center gap-2 rounded-[2px] px-3 text-[15px] font-medium uppercase leading-none transition ${
                    isProcessing
                      ? 'border border-[#62adff] bg-[#62adff] text-white'
                      : 'border border-[#1769e8] bg-white text-[#1769e8] hover:bg-[#f3f7ff]'
                  }`}
                >
                  {isProcessing ? (
                    <span className="h-3 w-3 rounded-full bg-white/55 ring-[3px] ring-white/25 animate-pulse" />
                  ) : (
                    <FiPaperclip size={17} />
                  )}
                  {isProcessing ? 'Processing File...' : 'Choose CSV File'}
                </button>
                <span className="inline-flex items-center gap-2 text-[15px] leading-none text-[#777a89]">
                  <FiHelpCircle className="text-[#969aa8]" size={20} fill="currentColor" strokeWidth={2.2} />
                  Maximum file size 5 MB.
                </span>
              </div>
            )}
          </div>

          <div className="mt-6 flex min-h-[54px] items-center justify-between gap-4 bg-[#f7f8fb] px-4">
            <span className="text-[15px] leading-[20px] text-[#777a89]">Use the provided template to avoid validation issues.</span>
            <button
              type="button"
              className="inline-flex items-center gap-2 whitespace-nowrap px-2 text-[15px] font-medium uppercase text-[#1769e8] transition hover:text-[#0f55c8]"
            >
              <FiGrid size={17} />
              Download CSV Template
              <FiDownload className="sr-only" />
            </button>
          </div>
        </div>

        <div className="flex h-[72px] items-center gap-2 border-t border-[#cbd0da] bg-[#f3f4f8] px-9">
          <button
            type="button"
            onClick={handleImport}
            disabled={!canImport}
            className={`h-[40px] rounded-[2px] px-4 text-[16px] font-medium uppercase tracking-normal ${
              canImport
                ? 'bg-[#1769e8] text-white hover:bg-[#0f55c8]'
                : 'bg-[#d5d6dc] text-[#979aa5]'
            }`}
          >
            Import Status Map
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="h-[40px] rounded-[2px] border border-[#1769e8] bg-white px-4 text-[16px] font-medium uppercase text-[#1769e8] transition hover:bg-[#f3f7ff]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
