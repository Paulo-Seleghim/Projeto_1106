const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Leitura = sequelize.define('Leitura', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
    station_id: { type: DataTypes.STRING(255), allowNull: false },
    timestamp: { type: DataTypes.DATE, allowNull: false },
    temperature_c: { type: DataTypes.DOUBLE, allowNull: false },
    humidity_pct: { type: DataTypes.DOUBLE, allowNull: false }
}, { tableName: 'leituras', schema: 'public', timestamps: false });
module.exports = Leitura;