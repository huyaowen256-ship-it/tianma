import json

with open('src/data/yijing.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

symbols = {}
duplicates = []

for h in data:
    symbol = h['symbol']
    if symbol in symbols:
        duplicates.append({
            'symbol': symbol,
            'existing': {'id': symbols[symbol]['id'], 'name': symbols[symbol]['name']},
            'duplicate': {'id': h['id'], 'name': h['name']}
        })
    else:
        symbols[symbol] = h

print(f'总计卦象数量: {len(data)}')
print(f'唯一symbol数量: {len(symbols)}')
print('\n重复的symbol:')
for d in duplicates:
    print(f'symbol: "{d["symbol"]}"')
    print(f'  已存在: ID {d["existing"]["id"]} - {d["existing"]["name"]}')
    print(f'  重复项: ID {d["duplicate"]["id"]} - {d["duplicate"]["name"]}\n')
