const ApiError = require('../utils/ApiError');
const parseNumber = require('../utils/parseNumber');
class LeituraRequestDTO {
    constructor(data) {
        this.station_id = data.station_id;
        this.timestamp = data.timestamp;
        this.temperature_c = data.temperature_c;
        this.humidity_pct = data.humidity_pct;
    }
    validate() {
        if (!this.station_id || typeof this.station_id !== 'string') throw new ApiError(400, 'station_id inválido.');
        if (!this.timestamp || isNaN(Date.parse(this.timestamp))) throw new ApiError(400, 'timestamp inválido.');
        this.temperature_c = parseNumber(this.temperature_c);
        this.humidity_pct = parseNumber(this.humidity_pct);
        if (this.humidity_pct < 0 || this.humidity_pct > 100) throw new ApiError(400, 'A umidade deve ser entre 0 e 100.');
    }
    toPlainObject() {
        return { station_id: this.station_id.trim(), timestamp: new Date(this.timestamp), temperature_c: this.temperature_c, humidity_pct: this.humidity_pct };
    }
}
module.exports = LeituraRequestDTO;