exports.isLogin = async(req, res, next)=>{
    if(!req.session.userid){
        return res.status(401).json({message:"Please login first"});
    }
    next();
}


exports.checkauth = async(req, res)=>{
        res.status(200).json({isloggedin: true,});
};

