const cors = require('cors');
module.exports = function corsConfig() {
    return cors({
        origin: [
            "http://localhost:3000",
            "http://localhost:5173",
            "http://192.168.0.104:5173"
        ],
        credentials: true
    })
}