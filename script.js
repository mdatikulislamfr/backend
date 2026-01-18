const fs = require("fs")
const path = require("path")
const files = {
    "controller": path.join(__dirname, "app", 'controllers'),
    "helpers": path.join(__dirname, "app", 'helpers'),
    "route": path.join(__dirname, "routes"),
}
const args = process.argv.slice(2);
if (args.length === 0) {
    console.log("No command provided.");
    process.exit(1);
}
const datas = args[0].split(":");
if (datas.length !== 2) {
    console.log("Invalid command format. Use: command::name");
    process.exit(1);
}
const [type, value] = datas;
const filenames = args[1] ? args[1].split(",") : null;
const optionvalue = args[2] || null;
//cretae outhers systems
const createAnyFile = ({ patch, name, value = "", callback = (text) => { } }) => {
    if (patch && name) {
        const fullPath = path.join(__dirname, patch, name + '.js');
        if (fs.existsSync(fullPath)) {
            console.log("File already exists:", fullPath);
            process.exit(1);
        }
        fs.writeFileSync(fullPath, value);
        callback(fullPath);
    }
}
const createController = (name) => {
    createAnyFile({
        name,
        patch: 'app/controllers',
        value: `
         const Controller = require("./Controller");
         class ${name} extends Controller {
         ${optionvalue && optionvalue === "--curd" ? `
         index(req,res,next){}
         store(req,res,next){}
         find(req,res,next){}
         update(req,res,next){}
         delete(req,res,next){}`:
                `index(req,res,next){}`}
                    }
                    module.exports = new ${name};`,
        callback: (text) => {
            console.log("Controller created at:", text);
        }
    })
}
const createRoute = (name) => {
    createAnyFile({
        name,
        patch: 'routes',
        value: `
         const express = require("express");
         const ${name} = express.Router();
         module.exports = ${name};
         `,
        callback: (text) => {
            console.log("Route created at:", text);
        }
    })
}
const createMiddleware = (name) => {
    createAnyFile({
        name,
        patch: 'app/middleware',
        value: `
         module.exports = async function ${name}(req, res, next) {
         }
         `,
        callback: (text) => {
            console.log("Route created at:", text);
        }
    })
}

if (type === "make") {
    switch (value) {
        case 'controller':
            filenames.forEach((name) => {
                createController(name);
            });
            break;
        case 'route':
            filenames.forEach((name) => {
                createRoute(name);
            });
            break;
        case 'middleware':
            filenames.forEach((name) => {
                createMiddleware(name);
            });
            break;
        default:
            console.log("Invalid command.");
            process.exit(1);
    }
}

