const multer = require("multer");
const path = require('path');
const fs = require('fs');
const filelocation = path.join(global.root, 'public');

const fileFillter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(Error('Only image files are allowed!'))
    }
}
exports.genaretname = (name) => {
    const rename = Date.now() + '-' + Math.round(Math.random() * 1E9);
    return rename + '-' + name;
}
exports.removefile = async (name) => {
    name = filelocation + "/" + name;
    if (fs.existsSync(name)) {
        return fs.unlinkSync(name);
    }
}
exports.uploadfile = async (name, data) => {
    return fs.writeFileSync(filelocation + "/" + name, data);
}
exports.getfile = (name) => {
    return fs.readFileSync(filelocation + "/" + name, "base64");
}
exports.upload = multer({ fileFillter })
exports.filelocation = filelocation;