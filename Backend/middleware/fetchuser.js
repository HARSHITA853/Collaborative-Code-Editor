const jwt = require('jsonwebtoken');
const JWT_SECRET = "SurajChaitanyTaj";

const fetchuser = (req,res,next)=>{
    const token = req.header('authtoken');
    console.log(token)
    if(!token){
        res.status(400).json({err:"please authenticate with valid user token not present"})
    }else{
        try {
            const data = jwt.verify(token,JWT_SECRET);
            req.user = data;
            next();
        } catch (err) {
            res.status(401).json({error:"please authenticate with valid user error block"})
        }
    }
    

}
module.exports = fetchuser;