import runContext from "./RunContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const RunContextProvider = (props) => {

    // clients 
    const [clients, SetClients] = useState([])
    const [inputValue, setInputValue] = useState("");

  const [outputValue, setOutputValue] = useState("");
  async function handleRun(code, language) {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/run`,
        {
          code: code,
          language: language,
        }
      );
      setOutputValue(response.data.output);
      toast.success("Compiled Succesfully");
    } catch (error) {
      toast.error("Compilation Failed");
      setOutputValue(error.error);
    }
  }
  // crete file 
  async function createFile(filename,inputValue,roomId) {
    try {
      const response = await axios({
        method: "POST",
        url: `${process.env.REACT_APP_BACKEND_URL}/api/files`,
        headers: {
          "Content-Type": "application/json",
          "authtoken": localStorage.getItem("authtoken"),
        },
        data:JSON.stringify({
          filename,
          data:inputValue,
          roomId,
          username:localStorage.getItem("username")
        })
      });

      return response.data;
    } catch (err) {
        return {success:false , err:"something wents wrong"};
    }
  }

  return (
    <runContext.Provider value={{ handleRun,outputValue,setOutputValue,clients,SetClients,inputValue, setInputValue,createFile}}>
      {props.children}
    </runContext.Provider>
  );
};
export default RunContextProvider;
