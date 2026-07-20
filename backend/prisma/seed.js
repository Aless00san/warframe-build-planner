"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const item_service_1 = require("../src/services/item.service");
async function main() {
    console.log('Syncing game items from warframe-items...');
    const { count } = await (0, item_service_1.syncItems)();
    console.log(`Synced ${count} items.`);
}
main()
    .then(() => process.exit(0))
    .catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map