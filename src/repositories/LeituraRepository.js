const Leitura = require('../models/Leitura');
class LeituraRepository {
    async findAndCountAll(opts) { return await Leitura.findAndCountAll(opts); }
    async findById(id) { return await Leitura.findByPk(id); }
    async create(data) { return await Leitura.create(data); }
    async update(id, data) { const l = await Leitura.findByPk(id); return l ? await l.update(data) : null; }
    async delete(id) { const l = await Leitura.findByPk(id); if(!l) return false; await l.destroy(); return true; }
    async clearAll() { await Leitura.destroy({ truncate: true, restartIdentity: true }); }
    async bulkCreate(records) { return await Leitura.bulkCreate(records); }
}
module.exports = new LeituraRepository();