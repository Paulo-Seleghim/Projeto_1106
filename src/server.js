const app = require('./app');
const ensureDatabase = require('./config/ensureDatabase');
const sequelize = require('./config/database');
const PORT = process.env.PORT || 3000;
async function bootstrap() {
    try {
        await ensureDatabase();
        await sequelize.sync();
        app.listen(PORT, () => console.log(`[HTTP Server] Rodando em http://localhost:${PORT}`));
    } catch(e) {
        console.error(e);
    }
}
bootstrap();