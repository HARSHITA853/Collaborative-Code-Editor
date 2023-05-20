const express = require("express");

const runRouter = express.Router();
const generateFile = require("../generateFile");
const { executeJava } = require("../execute/executeJava");
const { executeCpp } = require("../execute/executeCpp");
runRouter.post("/run", async (req, res) => {
  const { language, code } = req.body;
  if (code === undefined) {
    res.status(400).json({ success: false, err: "Code must not be empty" });
  }else{
    try {
      if(language==="java"){
        filePath = await generateFile(language, code);
        const JavaOutout = await executeJava(filePath)
        if(JavaOutout.stdout){
          res.status(203).json({success:true , output:JavaOutout.stdout});
        }else{
          
          res.status(203).json({success:true , output:JavaOutout.stderr});
        }
      }  
      else{
        filePath = await generateFile(language, code);
        const cppOutput = await executeCpp(filePath);
        if(cppOutput.stdout){
          res.status(203).json({success:true , output:cppOutput.stdout});
        }else{
          const regex = /\w.cpp:/
          const err = cppOutput.stderr.split(regex);
          res.status(203).json({success:true , output:err[2]});
        }
      }
    } catch (err) {
      res.status(400).send(err);
    }
  }
  
});

module.exports = runRouter;
