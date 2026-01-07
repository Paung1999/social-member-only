function isAuth(req,res,next){
    if(req.isAuthenticated()){
        return next();
    
    }
    return res.status(401).json({message: 'Unauthorized to access this route'});

}

function isMember(membership_status){
    return (req,res,next) => {
        if(!req.isAuthenticated()){
            return res.status(401).json({message: 'Unauthorized to access this route'});
        
        }
        if(req.user && req.user.membership_status === membership_status) {
            return next();
        
        }
        return res.status(403).json({message: 'Forbidden to access this route'});
    
    }
}
function isAdmin(role){
    return (req,res,next) => {
        if(!req.isAuthenticated()){
            return res.status(401).json({message: 'Unauthorized to access this route'});
        
        }
        if(req.user && req.user.role === role) {
            return next();
        
        }
        return res.status(403).json({message: 'Forbidden to access this route'});
    
    }
}

module.exports = {isAuth, isMember, isAdmin};