class LeituraResponseDTO {
    static transform(l) {
        if (!l) return null;
        return { id: l.id, station_id: l.station_id, timestamp: l.timestamp, temperature_c: l.temperature_c, humidity_pct: l.humidity_pct };
    }
    static transformCollection(c) { return c.map(item => this.transform(item)); }
}
module.exports = LeituraResponseDTO;
