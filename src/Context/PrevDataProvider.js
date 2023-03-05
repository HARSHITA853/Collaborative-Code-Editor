
import PrevDataContext from "./PrevDataContext"
import { useEffect,useState } from "react";
import axios from "axios";

function PrevDataProvider({children}) {
    const [data,setData] = useState("");
    const [fileName, setFileName] = useState("untitled");
    async function getFile(roomId) {
        const response = await axios({
          method: "get",
          url: `${process.env.REACT_APP_BACKEND_URL}/api/files/${roomId}`,
          headers: {
            "Content-Type": "application/json",
            "authtoken": localStorage.getItem("authToken"),
          },
        });
        const result = await response.data;
        console.log(result.success,result.file)
        if(result.success){
            setFileName(result.file.filename)
        }else{
          return 
        }
      }
      console.log(fileName)


  return (
    <PrevDataContext.Provider value={{getFile,fileName, setFileName}}>
        {children}
    </PrevDataContext.Provider>
  )
}

export default PrevDataProvider
