export function rollDie(source=globalThis.crypto){const b=new Uint8Array(1);do{source.getRandomValues(b)}while(b[0]>=252);return b[0]%6+1}
export function rollDice(count,source=globalThis.crypto){if(!Number.isInteger(count)||count<1||count>6)throw new RangeError('Количество кубиков: 1–6');return Array.from({length:count},()=>rollDie(source))}
