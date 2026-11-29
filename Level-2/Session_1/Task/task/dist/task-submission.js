"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ItemStatus;
(function (ItemStatus) {
    ItemStatus[ItemStatus["Lost"] = 0] = "Lost";
    ItemStatus[ItemStatus["Found"] = 1] = "Found";
    ItemStatus[ItemStatus["Returned"] = 2] = "Returned";
})(ItemStatus || (ItemStatus = {}));
let explicit = "explicit";
let inferece = "inference";
let lostItem1 = {
    id: 1,
    name: "Bag",
    category: "personal",
    status: ItemStatus.Lost,
    description: "Blak bag",
    reportedAt: Date.now()
};
let lostItem2 = {
    id: '2',
    name: "Pragamtic Programmer",
    category: 'books',
    status: ItemStatus.Found,
    description: "Book conating of 600 pages with black hover",
    reportedAt: Date.now()
};
//3️⃣ Functions
let reportItem = (name, category, id) => {
    let lostItem = {
        id: id,
        name: name,
        category: category,
        status: ItemStatus.Lost,
        reportedAt: Date.now()
    };
    return lostItem;
};
let findItem = (items, ID) => {
    let len = items.length;
    for (let i = 0; i < len; i++) {
        if (items[i]?.id == ID) {
            return items[i];
        }
    }
    return undefined;
};
//4️⃣ Arrays & Tuples
let reportedItem1 = reportItem('mouse', "electronics", 3);
let reportedItem2 = reportItem('iphone', "electronics", '4');
let reportedItems = [reportedItem1, reportedItem2];
let location = ['Negma El khattab', 5];
console.log(`The lost items: ${reportedItems.map(item => item.name)} are found in bulding: ${location[0]}
             at room: ${location[1]}`);
//5️⃣ Union Types & Type Narrowing
let checkIdType = (ItemID) => {
    if (ItemID && typeof ItemID === "string" || typeof ItemID === "number") {
        console.log("This type is valid");
    }
    else {
        if (!ItemID) {
            console.log("This type is invalid", typeof ItemID);
        }
    }
};
function wrapInResponse(val) {
    return {
        message: "success",
        data: val
    };
}
console.log(wrapInResponse(reportedItem1));
console.log(wrapInResponse(reportedItems));
// 7️⃣ Utility Types
function updateItem(updatedProperties, Item) {
    return { ...Item, ...updatedProperties };
}
let updatedLostItem1 = updateItem({ id: 10 }, lostItem1);
console.log(updatedLostItem1);
//8️⃣ Classes & Access Modifiers
class RescueTeam {
    name;
    reportedItems;
    constructor(name, reportedItems) {
        this.name = name;
        this.reportedItems = reportedItems;
    }
    addLostItem(reportedItem) {
        this.reportedItems.push(reportedItem);
    }
    displayReportedItems() {
        for (let i = 0; i < this.reportedItems.length; i++) {
            console.log(this.reportedItems[i]);
        }
    }
}
let rescueTeam = new RescueTeam("Rescue team 1", reportedItems);
rescueTeam.displayReportedItems();
rescueTeam.addLostItem(updatedLostItem1);
rescueTeam.displayReportedItems();
//🎯 Bonus Challenge
let reportedItem3 = reportItem('keyboard', "electronics", "6");
if (reportedItem3 && typeof reportedItem3 === "object"
    && "id" in reportedItem3 && typeof "id" === "string") {
    console.log(reportedItem3.id);
}
//# sourceMappingURL=task-submission.js.map