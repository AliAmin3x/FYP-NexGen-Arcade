// Seeds the catalogue with sample approved games so a fresh database has something to show.
// Usage: npm run seed            (adds the sample games that aren't there yet)
//        npm run seed -- --reset (removes previously seeded games first)
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Copy .env.local.example to .env.local first.");
  process.exit(1);
}

const SEED_UID = "seed-studio";

const GAMES = [
  { title: "Cyber Nexus 2077", category: "RPG", price: 4999, type: "featured", imageUrl: "/img1.jpg",
    description: "A neon-soaked open city where every choice reshapes the story. Build your character, pick your crew and decide who runs the district." },
  { title: "Phantom Warfare", category: "Action", price: 3599, type: "featured", imageUrl: "/img2.jpg",
    description: "Tight squad-based tactical shooter with destructible maps, ranked play and a weekly rotating operation." },
  { title: "Realm of Shadows", category: "Adventure", price: 3849, type: "featured", imageUrl: "/img3.jpg",
    description: "A dark-fantasy co-op campaign across shattered kingdoms. Play solo or bring up to three friends." },
  { title: "Velocity Rush", category: "Racing", price: 2999, type: "featured", imageUrl: "/img4.jpg",
    description: "Arcade racing on 60 street circuits. Tune your car, chase ghosts and climb the weekly leaderboards." },
  { title: "Drop Zone", category: "Battle Royale", price: 0, type: "recommended", imageUrl: "/img5.jpg",
    description: "Free-to-play 60-player battle royale with short matches and no pay-to-win items." },
  { title: "Skyline Tycoon", category: "Simulation", price: 0, type: "recommended", imageUrl: "/img6.jpg",
    description: "Free city builder. Zone districts, balance budgets and keep your citizens happy through disasters." },
  { title: "Galactic Siege", category: "Strategy", price: 3799, type: "recommended", imageUrl: "/img7.jpg",
    description: "4X space strategy across 30 star systems. Win through diplomacy, trade or overwhelming fleets." },
  { title: "Iron Circuit", category: "Open-World", price: 2499, type: "recommended", imageUrl: "/img8.jpg",
    description: "Explore a sprawling coastal city on foot or behind the wheel, taking on jobs for rival crews." },
];

await mongoose.connect(uri);
const games = mongoose.connection.collection("games");

if (process.argv.includes("--reset")) {
  const { deletedCount } = await games.deleteMany({ uid: SEED_UID });
  console.log(`Removed ${deletedCount} seeded games`);
}

let added = 0;
for (const game of GAMES) {
  const now = new Date();
  const res = await games.updateOne(
    { title: game.title, uid: SEED_UID },
    { $setOnInsert: { ...game, uid: SEED_UID, developerName: "NexGen Studios", status: "Approved", createdAt: now, updatedAt: now } },
    { upsert: true }
  );
  added += res.upsertedCount;
}
console.log(`Added ${added} games (${GAMES.length - added} already present)`);
await mongoose.disconnect();
