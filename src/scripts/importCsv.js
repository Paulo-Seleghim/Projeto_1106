const fs = require('fs');
const csv = require('csv-parser');
const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
async function run() {
    fs.createReadStream('data/em.csv').pipe(csv()).on('data', async (row) => {
        try {
            const dto = new LeituraRequestDTO(row);
            await LeituraService.createLeitura(dto);
        } catch(e) { console.log('Erro linha:', e.message); }
    });
}
run();