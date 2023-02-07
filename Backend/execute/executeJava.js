// const { exec } = require("child_process");
const path = require("path");
const util = require("util");
const exec = util.promisify(require("child_process").exec);
const executeJava = (filepath) => {
  const jobId = path.basename(filepath).split(".")[0];
  const codDi = path.join(__dirname, "..//CodesDirectory");
  const filename = `${codDi}//${jobId}`;
  // compile java file
  async function javac() {
    try {
      const result = await exec(`javac ${filename}.java`);
      return result
    } catch (err) {
      return err;
    }
  }
  async function javaRun() {
    try {
      javac();
      const result = await exec(`java ${filename}.java`);
      return result
    } catch (err) {
      return err;
    }
  }
  return javaRun();
};

module.exports = {
  executeJava,
};
