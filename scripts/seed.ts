import "dotenv/config";
import { ensureStoreInitialized, getStore } from "../src/lib/store";

async function seed() {
  await ensureStoreInitialized();
  const store = await getStore();

  console.log("Seed complete.");
  console.log(`Posts: ${store.posts.length}`);
  console.log(`Comments: ${store.comments.length}`);
  console.log(`Subscribers: ${store.subscribers.length}`);
  console.log(`Admin: ${store.admins[0]?.email || "not found"}`);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
