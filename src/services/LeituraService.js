const LeituraRepository = require('../repositories/LeituraRepository');

class LeituraService {
    // Listagem dinâmica com metadados de paginação estruturada
    async listLeituras({ page = 1, limit = 20 }) {
        const offset = (page - 1) * limit;
        
        const { count, rows } = await LeituraRepository.findAndCountAll({
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['id', 'ASC']]
        });

        return {
            data: rows,
            meta: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        };
    }

    async getLeituraById(id) {
        return await LeituraRepository.findById(id);
    }

    async createLeitura(dto) {
        // Dispara o gatilho de validação do DTO antes de salvar
        dto.validate();
        return await LeituraRepository.create(dto.toPlainObject());
    }

    async updateLeitura(id, dto) {
        dto.validate();
        return await LeituraRepository.update(id, dto.toPlainObject());
    }

    async deleteLeitura(id) {
        return await LeituraRepository.delete(id);
    }

    async clearAllLeituras() {
        await LeituraRepository.clearAll();
    }

    async importBatch(records) {
        return await LeituraRepository.bulkCreate(records);
    }
}

module.exports = new LeituraService();