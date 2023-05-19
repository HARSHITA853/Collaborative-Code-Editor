import React, { useContext } from 'react'
import runContext from '../Context/RunContext'
function Output({output, setOutput}) {

  
  return (
    <div className='output'>
      <div className="top-output">
        <p>Output</p>
      </div>
      <div className="midoutput">
        <textarea name="output" readOnly value={output}>
        </textarea>
      </div>
    </div>
  )
}

export default Output
