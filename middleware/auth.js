function isAuth(req,res,next){
    if(req.isAuthenticated()){
        return next();
    
    }
    return res.status(401).redirect('/login');

}

function isMember(membership_status){
    return (req,res,next) => {
        if(!req.isAuthenticated()){
            return res.status(401).redirect('/login');
        
        }
        if(req.user && req.user.membership_status === membership_status) {
            return next();
        
        }
        return res.status(403).redirect('/');
    
    }
}
function isAdmin(role){
    return (req,res,next) => {
        if(!req.isAuthenticated()){
            return res.status(401).redirect('/login');
        
        }
        if(req.user && req.user.role === role) {
            return next();
        
        }
        return res.status(403).redirect('/');
    
    }
}

module.exports = {isAuth, isMember, isAdmin};