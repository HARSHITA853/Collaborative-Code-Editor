const path = require("path");
const util = require("util");
const exec = util.promisify(require("child_process").exec);
const fs = require("fs");

const outputPath = path.join(__dirname, "../outputs");
if (!fs.existsSync(outputPath)) {
  fs.mkdirSync(outputPath, { recursive: true });
}
const executeCpp = async (filepath) => {
  const jobId = path.basename(filepath).split(".")[0];
  const outPath = path.join(outputPath, `${jobId}.out`);
  try {
    const result = await exec(
      `g++ ${filepath} -o ${outPath} && cd ${outputPath} && ${jobId}.out`
    );
    return result
  } catch (err) {
    return err;
  }
};

module.exports = {
  executeCpp,
};
