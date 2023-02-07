import React, { useEffect, useRef, useState } from 'react';
import 'codemirror/lib/codemirror.css'
import 'codemirror/mode/clike/clike';
import 'codemirror/theme/material.css';
import 'codemirror/addon/edit/closetag';
import 'codemirror/addon/edit/closebrackets';
import CodeMirror from 'codemirror';
import ACTIONS from './Actions';
import axios from 'axios';
import Output from './Output';
// import { ConfigProvider } from 'react-avatar';

const Editor = ({ socketRef, roomId, onCodeChange }) => {
  const editorRef = useRef(null);
  const [inputValue,setInputValue] = useState("");
  useEffect(() => {
    async function init() {
      // console.log(editorRef.current)
      editorRef.current = CodeMirror.fromTextArea(document.getElementById('textArea'), {
        mode: { name: 'clike', json: true },
        theme: 'material',
        autoCloseBrackets: true,
        autoCloseTags: true,
        lineNumbers: true,
        indentUnit: 6,
        smartIndent: true,
        tabSize: 6
      }
      );
      editorRef.current.on('change', (instance, changes) => {
        // console.log('changes',changes);
        const { origin } = changes;
        // console.log(origin)
        const code = instance.getValue();
        onCodeChange(code);
        setInputValue(code)
        if (origin !== 'setValue') {
          socketRef.current.emit(ACTIONS.CODE_CHANGE, {
            roomId,
            code,
          })
        }
        // console.log(code);
      })
      // editorRef.current.setValue("Console.log('hello')");
    }
    init();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (socketRef.current)
      socketRef.current.on(ACTIONS.CODE_CHANGE, ({ code }) => {
        if (code !== null) {
          editorRef.current.setValue(code);
        }
      })
  }, [socketRef.current])
 const [outputValue,setOutputValue] = useState("");
  async function handleRun(){
    try {
      const response = await axios.post('http://localhost:5000/api/run',{
        code:inputValue,
        language:"cpp"
      });
      setOutputValue(response.data.output);
    } catch (error) {
      const errOutPut = error.replace("C:\Users\NEW\Desktop\Chaitany_projects\MiniProject\collaborative-editor\Backend\CodesDirectory","")
      setOutputValue(error);
    }
  }

  return (
    <div className='midEditor'>
      <div className="filesOption">
        <div className="file">
          <p>Main.cpp</p>
        </div>
        <div className="run">
            <i class="fa-solid fa-2xl fa-caret-right"></i>
            <p onClick={handleRun}>Run</p>
        </div>
      </div>
      <textarea id="textArea"></textarea>
      <Output outputValue= {outputValue}/>
    </div>
  )
}

export default Editor


