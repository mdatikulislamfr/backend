
const Controller = require("./Controller");
// id	name	email	trash	
class CurdController extends Controller {
    index = async (req, res, next) =>{
        const data = await this.database.table("curd").select("*");
        if (!data || data.length === 0) {
            return res.error("No Curd items found");
        }
        return res.success("Curd items fetched successfully", data.sort((a, b) => b.id - a.id));
    }
    add = async (req, res, next) => {
        const { name, email } = req.body;
        if (await this.database.table("curd").where({ email: email }).first()) {
            return res.error("Email already exists");
        }
        await this.database.table("curd").insert({
            name: name,
            email: email,
            trash: "no",
        });
        return res.success("Curd item added successfully", req.body);
    }
    find = async (req, res, next) => {
        const id = req.params.id;
        const data = await this.database.table("curd").where({ id: id }).first();
        if (!data) {
            return res.error("Curd item not found");
        }
        return res.success("Curd item found successfully", data);
    }
    update = async (req, res, next) => {
        const id = req.params.id;
        const { name, email } = req.body;
        await this.database.table("curd").where({ id: id }).update({
            name: name,
            email: email,
        });
        return res.success("Curd item updated successfully", req.body);
    }
    delete = async (req, res, next) => {
        const id = req.params.id;
        await this.database.table("curd").where({ id: id }).delete();
        return res.success("Curd item deleted successfully", { id });
    }
    trash = (req, res, next) => {
        const id = req.params.id;
        this.database.table("curd").where({ id: id }).first().then(async (data) => {
            if (!data) {
                return res.error("Curd item not found");
            }
            const newTrashStatus = data.trash === "no" ? "yes" : "no";
            await this.database.table("curd").where({ id: id }).update({
                trash: newTrashStatus,
            });
            return res.success(`Curd item trash status updated to ${newTrashStatus}`, { id, trash: newTrashStatus });
        }).catch((err) => {
            return res.error("An error occurred while updating trash status");
        });
    }
}
module.exports = new CurdController;