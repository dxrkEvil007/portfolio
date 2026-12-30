const captions = {
  dome: "A fast-paced multiplayer arena game of skill, timing and tactical bumps.",
  triad: "A strategic take on Tic-Tac-Toe where your oldest mark disappears.",
  jump: "Swipe to launch your character between moving platforms above rising lava.",
  ezam: "A solo 3D maze with moving walls, spike traps and switch puzzles.",
  shooter: "A 2D shooter with enemy waves, shields and timed power-ups."
};

const games = [
  {
    title: "Bumper Domes", cover: "dome", image: "impact",
    tools: "Unity · C# · Photon Fusion", status: "In development",
    description: "Players dash, shield and knock rivals off a collapsing arena. I programmed the arena collapse patterns and AI opponents that anticipate player movement and avoid edges. Photon Fusion synchronizes scores, abilities and eliminations. I use remote procedure calls to send the impact of a collision to the other player."
  },
  {
    title: "TRIAD", cover: "triad", image: "board",
    tools: "Unity · C# · Photon PUN",
    description: "In this version of Tic-Tac-Toe, placing a fourth mark removes your oldest one. I use an array for the board and a list for each player’s move history. The AI looks ahead with minimax and alpha-beta pruning. In online matches, the host checks moves before sharing the updated board."
  },
  {
    title: "Endless Jumper", cover: "jump", image: "jumper",
    tools: "Unity · C# · Android",
    description: "Swipe to jump between platforms as lava rises below. I mapped swipe direction and length to the jump trajectory, buffered early inputs and added a brief window to jump after leaving a platform. I generate new rows as the camera moves and reuse platforms and pickups through object pooling."
  },
  {
    title: "Ezam", cover: "ezam", tools: "Unreal Engine 5 · Blueprints",
    description: "I built this 3D maze as a solo capstone project. Players navigate spike traps, moving walls and breakable floors, using switches to solve puzzles. I scripted the traps and respawn checkpoints in Blueprints and added a health bar and finish screen."
  },
  {
    title: "Space Shooter Pro", cover: "shooter", tools: "Unity · C# · Windows",
    description: "I built the player movement, laser firing, enemy behavior and 2D collision handling. I used coroutines to spawn enemies and pickups at intervals and control the duration of triple shots, speed boosts and shields."
  }
];

games.forEach(game => game.caption = captions[game.cover]);

const scripts = [
  ["Zombie Maze", "A multiplayer survival maze with zombies, puzzles and shifting walls.",
    "I used FiveM routing buckets to keep public and private sessions separate. The server checks which run a player belongs to before accepting puzzle interactions. It also coordinates moving walls, pickups and zombie encounters for each group."],
  ["The Missing Shipment", "An armored transport heist that leads to a dockside crane operation.",
    "I scripted the lobby and mission phases so the crew shares one mission state. At the docks, the server checks the crane and cargo connection before allowing a lift. The client follows a calculated crane path to move the container."],
  ["Multi-Banking System", "Bank accounts, physical cards, transfers and billing in one system.",
    "I built the account and transaction logic using Lua and MySQL. The ATM checks for a valid card and tracks insertion and removal. The server processes deposits and transfers, records transactions and connects invoices to player inventories."],
  ["Store Robbery", "Team heists with day and night scenarios, reactive customers and ATM theft.",
    "I scripted the shared robbery state and the reactions of cashiers and customers. The server tracks who is involved and locks a customer interaction to one player at a time. The V2 showcase also covers custom store setup and ATM robberies."],
  ["Armored Truck Robbery", "A convoy heist with hostage interactions, hacking and loot collection.",
    "I built the server logic that checks whether a truck is within reach and ready to hack. Each truck has a lock so two players cannot start the same hack at once. The mission also tracks hostage interactions and loot rewards."],
  ["Player-Owned Stores", "Players can buy, sell and auction businesses, then manage staff and stock.",
    "I connected store ownership to inventory, warehouse deliveries, pricing and employee access. The server checks the store balance before purchases and sends updated totals to staff. Players can also follow auctions and receive alerts when bidding opens."],
  ["Pawn Shop", "A trading system where players negotiate offers as demand changes.",
    "I built the negotiation flow around the item, quantity and number of attempts remaining. The server manages stock and demand, calculates offers and tracks suspicion for transactions in the shop."],
  ["Delivery System", "Order supplies by phone and track an NPC courier to the pickup point.",
    "I built the order and collection flow and connected it to the player’s inventory. The client finds a nearby road and caches road headings to place the courier. A countdown in the phone interface shows when the order will arrive."],
  ["Vending Machine", "Buy items from a machine and pick them up in the game world.",
    "I connected the purchase interface to server-side payment and inventory checks. The client animates each item dropping from the machine, plays a sound and handles the pickup interaction. The script supports ESX, QBCore and Qbox."],
  ["Zero Gravity", "Install vehicle thrusters to take off, hover, boost and land.",
    "I worked on the vehicle flight controls, boost audio and a HUD that shows fuel and landing state. The server manages the thruster settings, and the script integrates with different vehicle and inventory setups."],
  ["Pocket Player", "A portable in-game player with a queue, favorites and playback controls.",
    "I connected the player item to FiveM’s browser interface. It saves recent tracks and favorites locally, builds a shuffle queue and smoothly changes volume when Bluetooth is toggled. Players can reposition and resize the interface."],
  ["Scoreboard", "A live player list with job counts and robbery requirements.",
    "I built the player list around live information such as ping, uptime, job and player ID. The server counts active jobs to show whether a robbery has enough responders and retrieves profile images for the scoreboard."],
  ["C2 MiniGames", "Four reusable challenges for other FiveM resources.",
    "I built a common interface for three browser-based challenges and a Lua drilling mechanic. Other scripts can launch a challenge with settings such as a timer and attempt limit, then receive a success or failure callback. Store Robbery uses this integration."]
].map(([title, caption, description]) => {
  const cover = title === "C2 MiniGames" ? "minigames" : title.toLowerCase().replaceAll(" ", "-");
  const extension = ["multi-banking-system", "zero-gravity"].includes(cover) ? "jpg" : "webp";
  return {
    title, caption, description, cover, tools: "FiveM · Lua",
    poster: cover === "minigames" ? "minigames.webp" : cover + "-poster." + extension,
    videos: cover === "minigames" ? [] : cover === "store-robbery" ? [cover + "-v2", cover] : [cover]
  };
});

const credit = "I developed these gameplay scripts for C2 Studios. My brothers contributed UI, models and parts of the scripts across the collection.";
const projects = [...games, ...scripts];
const themes = {cabin: "Lakeside Cabin", loft: "Developer’s Loft", observatory: "Midnight Observatory"};
if (typeof module !== "undefined") module.exports = {projects, themes};
