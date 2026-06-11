/**
 * Converte strings com vírgula ou formatos inválidos em números flutuantes limpos.
 * Retorna 0 caso o valor seja nulo, indefinido ou não numérico.
 */
function parseNumber(value) {
    if (value === undefined || value === null) return 0;
    if (typeof value === 'number') return value;
    
    // Substitui vírgula por ponto e remove espaços em branco
    const sanitized = value.toString().replace(',', '.').trim();
    const result = parseFloat(sanitized);
    
    return isNaN(result) ? 0 : result;
}

module.exports = parseNumber;