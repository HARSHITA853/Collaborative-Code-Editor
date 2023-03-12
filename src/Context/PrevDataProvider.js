import PrevDataContext from "./PrevDataContext";
import { useState } from "react";
import axios from "axios";

function PrevDataProvider({ children }) {
  const [prevData, setPrevData] = useState("");
  const [fileName, setFileName] = useState("untitled");
  const [saveButtonName, setSaveButtonName] = useState("Save");

  async function getFile(roomId) {
    const response = await axios({
      method: "GET",
      url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
      headers: {
        "Content-Type": "application/json",
        authtoken: localStorage.getItem("authToken"),
      },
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
    console.log(result)
    if (result.success) {
      setFileName(result.file.filename);
      setPrevData(result.file.data);
      setSaveButtonName("Update");
      return result.success;
    } else {
      return result.success;
    }
  }

  return (
    <PrevDataContext.Provider
      value={{
        getFile,
        fileName,
        setFileName,
        prevData,
        saveButtonName,
        setSaveButtonName,
        updateFile
      }}
    >
      {children}
    </PrevDataContext.Provider>
  );
}

export default PrevDataProvider;
