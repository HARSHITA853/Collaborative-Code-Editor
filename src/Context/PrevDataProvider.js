import PrevDataContext from "./PrevDataContext";
import { useState,useContext } from "react";
import axios from "axios";
import LoadContext from "./LoadContext";
function PrevDataProvider({ children }) {
  const [prevData, setPrevData] = useState("");
  const [fileName, setFileName] = useState("untitled");
  const [saveButtonName, setSaveButtonName] = useState("Save");
  const [files,setFiles] = useState([]);
  const {setLoading} = useContext(LoadContext)
  async function getFile(roomId) {
    setLoading(true)
    try {
      const response = await axios({
        method: "GET",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("authToken"),
        },
      });
      const result = await response.data;
      setLoading(false)
      setFileName(result.file.filename);
      setPrevData(result.file.data);
      setSaveButtonName("Update");
      return result.success;
    } catch (err) {
      setLoading(false)
      return false;
    }
  }

  async function updateFile(roomId, filename, inputValue) {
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
      }),
    });
    const result = await response.data;
    if (result.success) {
      setFileName(result.file.filename);
      setPrevData(result.file.data);
      setSaveButtonName("Update");
      return result.success;
    } else {
      return result.success;
    }
  }

  async function getFiles(){
    setLoading(true)
    const response = await axios({
      method: "GET",
      url: `${process.env.REACT_APP_BACKEND_URL}/api/files`,
      headers: {
        "Content-Type": "application/json",
        "authToken":localStorage.getItem("authtoken")
      },
    });
    const result = response.data;
    setFiles(result.files)
    setLoading(false)
    // console.log(result.files)
  }
  return (
    <PrevDataContext.Provider
      value={{
        getFile,
        fileName,
        setFileName,
        prevData,
        setPrevData,
        saveButtonName,
        setSaveButtonName,
        updateFile,
        files,
        setFiles,
        getFiles
      }}
    >
      {children}
    </PrevDataContext.Provider>
  );
}

export default PrevDataProvider;
