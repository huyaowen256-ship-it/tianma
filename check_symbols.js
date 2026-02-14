const data = require('./src/data/yijing.json');

const symbols = {};
const duplicates = [];

data.forEach(h => {
    if (symbols[h.symbol]) {
        duplicates.push({
            symbol: h.symbol,
            existing: { id: symbols[h.symbol].id, name: symbols[h.symbol].name },
            duplicate: { id: h.id, name: h.name }
        });
    } else {
        symbols[h.symbol] = h;
    }
});

console.log('总计卦象数量:', data.length);
console.log('唯一symbol数量:', Object.keys(symbols).length);
console.log('\n重复的symbol:');
duplicates.forEach(d => {
    console.log(`symbol: "${d.symbol}"`);
    console.log(`  已存在: ID ${d.existing.id} - ${d.existing.name}`);
    console.log(`  重复项: ID ${d.duplicate.id} - ${d.duplicate.name}\n`);
});
