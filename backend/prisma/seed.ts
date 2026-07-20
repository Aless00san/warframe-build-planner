import { syncItems } from '../src/services/item.service';

async function main(): Promise<void> {
  console.log('Syncing game items from warframe-items...');
  const { count } = await syncItems();
  console.log(`Synced ${count} items.`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
