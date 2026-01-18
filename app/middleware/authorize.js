const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next("Unauthorized");
        }
        if (!allowedRoles.includes(req.user.type)) {
            return next("Forbidden: You do not have access");
        }
        req.roll = req.user.type;
        next();
    };
};

module.exports = authorize;
