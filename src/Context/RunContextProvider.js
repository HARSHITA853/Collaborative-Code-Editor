import runContext from "./RunContext";
import { useState } from "react";
import axios from "axios";
const RunContextProvider = (props) => {
    const [outputValue,setOutputValue] = useState("");
  async function handleRun(code,language) {
    try {
        console.log(code,language)
      const response = await axios.post(`http://localhost:5000/api/run`, {
        code: code,
        language: language,
      });
      setOutputValue(response.data.output);
    } catch (error) {
        setOutputValue(error);
    }
  }

  return (
    <runContext.Provider value={{handleRun,outputValue}}>{props.children}</runContext.Provider>
  );
};
export default RunContextProvider;
