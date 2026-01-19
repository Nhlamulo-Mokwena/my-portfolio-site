import React from 'react'
import  PHILLEMON_Resume  from '../assets/PHILLEMON_Resume.pdf'

const DownloadButton = () => {
  return (
    <a
      href={PHILLEMON_Resume}
      download={'Phillemon_Resume.pdf'}
      className="bg-blue-500 text-white p-3 px-4 rounded-lg shadow hover:bg-blue-600 transition-all"
    >
      Download Resume
    </a>
  )
}

export default DownloadButton