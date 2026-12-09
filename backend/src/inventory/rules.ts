// Función pura; la misma regla existe en el frontend para previsualizar el resultado.
export function stockAfter(stock:number,type:'IN'|'OUT'|'ADJUST',quantity:number):number {
 if(!Number.isSafeInteger(stock)||stock<0||!Number.isSafeInteger(quantity)||quantity<0||quantity>100000000||(type!=='ADJUST'&&quantity===0))throw new Error('Cantidad inválida. Utilice unidades enteras.');
 const after=type==='IN'?stock+quantity:type==='OUT'?stock-quantity:quantity;
 if(after<0)throw new Error('Stock insuficiente para realizar la salida.');
 if(after>100000000)throw new Error('Se excede el máximo de existencias del MVP.');
 return after;
}
