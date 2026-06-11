const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');
class LeituraController {
    async getAll(req, res, next) {
        try {
            const { page, limit } = req.query;
            const resData = await LeituraService.listLeituras({ page, limit });
            res.status(200).json({ data: LeituraResponseDTO.transformCollection(resData.data), meta: resData.meta });
        } catch (e) { next(e); }
    }
    async getById(req, res, next) {
        try {
            const l = await LeituraService.getLeituraById(req.params.id);
            res.status(200).json({ success: true, data: LeituraResponseDTO.transform(l) });
        } catch (e) { next(e); }
    }
    async create(req, res, next) {
        try {
            const dto = new LeituraRequestDTO(req.body);
            const n = await LeituraService.createLeitura(dto);
            res.status(201).json({ success: true, data: LeituraResponseDTO.transform(n) });
        } catch (e) { next(e); }
    }
    async update(req, res, next) {
        try {
            const dto = new LeituraRequestDTO(req.body);
            const a = await LeituraService.updateLeitura(req.params.id, dto);
            res.status(200).json({ success: true, data: LeituraResponseDTO.transform(a) });
        } catch (e) { next(e); }
    }
    async delete(req, res, next) {
        try {
            await LeituraService.deleteLeitura(req.params.id);
            res.status(200).json({ success: true });
        } catch (e) { next(e); }
    }
    async deleteAll(req, res, next) {
        try {
            await LeituraService.clearAllLeituras();
            res.status(200).json({ success: true });
        } catch (e) { next(e); }
    }
}
module.exports = new LeituraController();