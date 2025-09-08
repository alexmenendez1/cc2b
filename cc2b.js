// Coding Challenge 00

let itemName = 'Item X';
let unitCost= 15;
let currentStock = 120;
let reorderLevel= 20
let targetStock =.007;
let weeklyDemand = 100;
let supplierLeadTimeWeeks = 1

let weeksOfCover = weeklyDemand > 0 ? currentStick / weeklyDemand : Infinity
let stockDefecit = Math.max(0,targetStock. - currentStock) 
let reorderQuantity = currentStock <= reorderLevel ||  weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
let estimatedReorderCost = reorderQuantity * unitCost
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks

console.log =console.log('Your item is $${itemName} /n Your weeks of cover is is$${weeksOfCover} /n Should you reorder? $${reorderQuantity} /n You should reorder $${reorderQuantity.toFixed(0)} /n Your reorder should cost $${estimatedReorderCost.toFixed(2)}')
// Code goes here