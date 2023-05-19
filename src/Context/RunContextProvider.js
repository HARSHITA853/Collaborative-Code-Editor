import runContext from "./RunContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import qs from 'qs' 


const RunContextProvider = (props) => {
  // clients
  const [clients, SetClients] = useState([]);
  const [files,setFiles] = useState([]);

// run file
  async function handleRun(code, language) {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/run`,
        {
          code: code,
          language: language,
        }
      );
      toast.success("Compiled Successfully");
      return response.data.output;
    } catch (error) {
      toast.error("Compilation Failed");
      return
    }
  }
  // create file
  async function createFile(filename, inputValue, roomId,language) {
    try {
      const response = await axios({
        method: "POST",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files`,
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("authtoken"),
        },
        data: JSON.stringify({
          filename,
          data: inputValue,
          roomId,
          language,
          username: localStorage.getItem("username"),
        }),
      });
      return await response.data;
    } catch (err) {
      toast.error("something went's wrong");
      return false;
    }
  }
// Update File
async function updateFile(roomId, filename, inputValue, language) {
  try {
    const response = await axios({
      method: "PUT",
      url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify({
        filename,
        data: inputValue,
        roomId,
        language
      }),
    });
    const result = await response.data;
    if (result.success) {
      return result;
    }
  } catch (error) {
      return error;
  } 
}
  // run using Codex-API 
  async function runWithCodexApi(language,data,input){
    const body = qs.stringify({
      code:data,
      language:language,
      input:input || null
    })
      try {
        const response = await axios({
          method: "POST",
          url: `https://api.codex.jaagrav.in`,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          data: body,
        });
        console.log(response.data)
        if(response.data.error !== ""){
          toast.success("Compiled with errors");
          return response.data.error;
        }else{
          toast.success("Compiled Successfully");
          return response.data.output;
        }
      } catch (error) {
        toast.error("something went's wrong");
      }
  }

  // Get File
  async function getFile(roomId) {
    // setLoading(true)
    try {
      const response = await axios({
        method: "GET",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("authtoken"),
        },
      });
      const result = await response.data;
      // setLoading(false)
      return result;
    } catch (err) {
      return err;
    }
  }
  // getFiles
  async function getFiles(){
    try {
      const response = await axios({
        method: "GET",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files`,
        headers: {
          "Content-Type": "application/json",
          "authtoken":localStorage.getItem("authtoken")
        },
      });
      const result = response.data;
      setFiles(result.files)
    } catch (error) {
      console.log(error)
    }
  }
  
  // save file
  async function saveFile(roomId,filename,data,language,username){
    try {
      const response = await axios({
        method: "POST",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files/save/${roomId}`,
        headers: {
          "Content-Type": "application/json",
          "authtoken":localStorage.getItem("authtoken")
        },
        data:JSON.stringify({
          filename,
          data,
          language,
          username
        })
      });
      const result = response.data;
      return result.success;
    } catch (error) {
      return false;
    }
  }
//Delete File
  async function deleteFile(roomId){
  try {
    const response = await axios({
      method: "DELETE",
      url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
      headers: {
        "Content-Type": "application/json",
        "authtoken":localStorage.getItem("authtoken")
      },
    });
    const result = response.data;
    const newArray = files.filter(file=> file.roomId !== roomId)
    setFiles(newArray)
    toast.success("File deleted successfully");
  } catch (error) {
    console.log(error)
    toast.error("something went's wrong");
  }
  }


  return (
    <runContext.Provider
      value={{
        handleRun,
        clients,
        SetClients,
        createFile,
        runWithCodexApi,
        getFile,
        updateFile,
        saveFile,
        deleteFile,
        files,
      setFiles,
      getFiles
      }}
    >
      {props.children}
    </runContext.Provider>
  );
};
export default RunContextProvider;
