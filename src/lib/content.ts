import { ALPHA_VERSION } from "@/src/lib/alpha/feedback";

export const projects = [
  {
    slug: "pusaka",
    title: "PUSAKA",
    subtitle: "Every move carries a legacy.",
    category: "ONLINE MULTIPLAYER · SILAT FIGHTING",
    collection: "Games",
    status: "In development",
    number: "01",
    description:
      "PUSAKA is an online multiplayer fighting game inspired by Silat, bringing the art of Malaysian martial heritage into a competitive gaming experience.",
    image: "/images/projects/pusaka-wallpaper-new.png",
    imageAlt:
      "PUSAKA concept artwork showing Silat fighters in a sunlit arena",
    imageLabel: "Project artwork · In development",
    details: ["Fighting", "Online multiplayer", "Silat"],
    paragraphs: [
      "PUSAKA is an online multiplayer fighting game inspired by Silat, bringing the art of Malaysian martial heritage into a competitive gaming experience.",
      "Built around precise timing, tactical footwork, and meaningful player decisions, PUSAKA aims to make every encounter a test of skill, patience, and strategy.",
      "Its name represents heritage passed down through generations. By drawing inspiration from the traditions and philosophy of Silat, PUSAKA seeks to preserve its cultural roots while introducing a new way for players to experience the art of combat.",
    ],
  },
  {
    slug: "myth-tanah",
    title: "MYTH: TANAH",
    subtitle: "Some stories are waiting to awaken.",
    category: "FANTASY · ACTION-ADVENTURE",
    collection: "Games",
    status: "In development",
    number: "02",
    description:
      "Step into a world shaped by Malaysian imagination. A fantasy action-adventure exploring myth, mysterious landscapes, and the stories held within them.",
    image: "/night-walk/assets/projects/myth-tanah-wallpaper.png",
    imageAlt:
      "MYTH: TANAH concept artwork showing Aras facing a mythical tiger at a flooded settlement",
    imageLabel: "Project artwork · In development",
    details: [
      "Action-adventure",
      "Worldbuilding",
      "Malaysian-inspired fantasy",
    ],
    paragraphs: [
      "MYTH: TANAH is a fantasy action-adventure project exploring Malaysian-inspired mythology, landscapes, and imagination. It is a space for the studio’s worldbuilding, character design, and environmental storytelling.",
      "The project explores the feeling of entering a world larger than yourself: places with a history, encounters that invite curiosity, and stories discovered through play. Early work includes the character Aras and the visual identity of the world around him.",
      "This is an evolving project. The imagery shown here is early concept material, not a representation of finished gameplay. More of the world will be shared as it develops.",
    ],
  },
  {
    slug: "genesis-roulette",
    title: "GENESIS ROULETTE",
    subtitle: "Chance gives life. You give it purpose.",
    category: "MOBILE · TACTICAL ROGUELITE",
    collection: "Special Initiatives",
    status: `Closed alpha ${ALPHA_VERSION} · Internal testing`,
    number: "03",
    description:
      "A tactical roulette roguelite. Shoot, splice, then outguess your rival. Gamble a row of identical eggs in a roulette shootout, secretly give the survivors elemental powers, and out-read your rival in simultaneous duels.",
    image: "/images/projects/genesis-roulette-sunset-arena.png",
    imageAlt:
      "Genesis Roulette key art: two rival scientists face a glowing crystal egg on an arena above the clouds at sunset",
    imageLabel: "Key art · Closed alpha",
    details: ["Strategy", "Tactical Roguelite", "Turn-Based Strategy", "Mind Games", "Risk & Bluffing", "Mobile 1v1"],
    paragraphs: [
      "A tactical roulette roguelite. Shoot, splice, then outguess your rival. Gamble a row of identical eggs in a roulette shootout, secretly give the survivors elemental powers, and out-read your rival in simultaneous duels.",
      "Each side starts with identical eggs. Players take turns firing a hidden deck of Life and Death bullets at any egg, their own or their rival’s. The survivors are secretly given Fire, Water or Nature and hatch into element monsters. Fire beats Nature, Nature beats Water, and Water beats Fire. When two fighters share an element, a 10-second Button Smash decides who survives.",
      "The year is 3100, and The Ending is swallowing the universe. On Neptune, scientists from fourteen rival institutes settle their feuds at the Bench. Your hero comes from Biogenetics, the institute that invented the sport and now ranks dead last.",
    ],
  },
];
