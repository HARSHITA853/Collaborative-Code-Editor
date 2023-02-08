import runContext from "./RunContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
const RunContextProvider = (props) => {

    // clients 
    const [clients, SetClients] = useState([])
  // console.log(clients)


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
  return (
    <runContext.Provider value={{ handleRun,outputValue,clients,SetClients}}>
      {props.children}
    </runContext.Provider>
  );
};
export default RunContextProvider;
