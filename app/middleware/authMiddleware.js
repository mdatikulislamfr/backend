// authMiddleware.js
const sql = require('../../config/db');
const tokenTable = require('../helpers/tokensTable');
const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        next("Unauthorized access");
        return;
    }
    const token = authHeader.split(' ')[1];
    try {
        const toekns = await tokenTable.get(token);
        if (!toekns.length) {
            next("Invalid Token");
            return;
        }
        const tokendata = toekns[0];
        const decoded = await sql.table(tokendata.table_name).where("id", "=", tokendata.user_id).first()
        if(!decoded){
            next("User not found");
            return;
        } 
        if (decoded.status !== 'active') {
            next("User is not active");
            return;
        }
        if(decoded.trash == "yes"){
            next("User is tarminated");
            return;
        }
        req.user = decoded;
        next();
    } catch (err) {
        return next(err);
    }
};

module.exports = authMiddleware;
