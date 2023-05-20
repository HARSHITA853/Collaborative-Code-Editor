const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const dirCodes = path.join(__dirname, "CodesDirectory");


if (!fs.existsSync(dirCodes)) {
  fs.mkdirSync(dirCodes, { recursive: true });
}

generateFile = async (format, code) => {
  let jobId;
  if (format === "java") {
    jobId = `Main${uuid()}`;
    const fileName = `${jobId}.${format}`;
    const javaFilePath = path.join(dirCodes, fileName);
    fs.writeFileSync(javaFilePath, code);
    return javaFilePath;
  } else {
    jobId = uuid();
    const fileName = `${jobId}.${format}`;
    const filePath = path.join(dirCodes, fileName);
    fs.writeFileSync(filePath, code);
    return filePath;
  }
};

module.exports = generateFile;
