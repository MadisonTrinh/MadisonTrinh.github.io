const villagers = ["Sazanka","Yuta","Rokkaku","Yoh","Chinana","Hasumi","Nago","Shiroji","Tobari","Konno","Kisuke","Rin","Komako","Sumire","Haruchika"];

const springCrops = [
  { name: "Asparagus",
    type: "crop",
    price: 80,
    sell: 53
  },
  { name: "Carrot",
    type: "crop",
    price: 40,
    sell: 82
  },
  { name: "Chamomile",
    type: "crop",
    price: 30,
    sell: 46
  },
  { name: "Dianthus",
    type: "crop",
    price: 40,
    sell: 56
  },
  { name: "Turnip",
    type: "crop",
    price: 20,
    sell: 36
  },
  { name: "Green Peas",
    type: "crop",
    harvest: 3,
    price: 80,
    sell: 14
  },
  { name: "Cursed Turnip",
    type: "crop",
    harvest: 8,
    price: 0,
    sell: 4
  },
  { name: "Bracken",
    type: "forageable",
    sell: 22
  },
  { name: "Butterbur",
    type: "forageable",
    sell: 37
  },
  { name: "Dandelion",
    type: "forageable",
    sell: 10
  },
  { name: "Honewort",
    type: "forageable",
    sell: 37
  },
  { name: "Horsetail",
    type: "forageable",
    sell: 15
  },
  { name: "Satsuki Trout",
    type: "fish",
    sell: 225
  },
  { name: "Crucian Carp",
    type: "fish",
    sell: 60
  },
  { name: "River Crab",
    type: "fish",
    sell: 105
  },
  { name: "Pale Chub",
    type: "fish",
    sell: 105
  },
  { name: "Pond Turtle",
    type: "fish",
    sell: 150
  },
  { name: "Empty Can",
    type: "fish",
    sell: 0
  },
];

const summerCrops = [
  { name: "Morning Glory",
    type: "crop",
    price: 20,
    sell: 36
  },
  { name: "Rose",
    type: "crop",
    harvest: 3,
    price: 110,
    sell: 146
  },
  { name: "Cucumber",
    type: "crop",
    harvest: 3,
    price: 40,
    sell: 12
  },
  { name: "Ginger",
    type: "crop",
    price: 45,
    sell: 68
  },
  { name: "Hibiscus",
    type: "crop",
    price: 60,
    sell: 92
  },
  { name: "Watermelon",
    type: "crop",
    price: 55,
    sell: 160
  },
  { name: "Cursed Watermelon",
    type: "crop",
    price: 0,
    sell: 4
  },
  { name: "Bamboo Grass Shoot",
    type: "forageable",
    sell: 60
  },
  { name: "Loquat",
    type: "forageable",
    sell: 45
  },
  { name: "Red Bayberry",
    type: "forageable",
    sell: 22
  },
  { name: "Stag Beetle",
    type: "forageable",
    sell: 600
  },
  { name: "Water Hyacinth",
    type: "forageable",
    sell: 10
  },
  { name: "Wild Raspberry",
    type: "forageable",
    sell: 22
  },
  { name: "Plastic Bag",
    type: "fish",
    sell: 0
  },
  { name: "Amago Trout",
    type: "fish",
    sell: 120
  },
  { name: "Crayfish",
    type: "fish",
    sell: 90
  },
  { name: "Sweetfish",
    type: "fish",
    sell: 180
  },
  { name: "Eight-Barbel Loach",
    type: "fish",
    sell: 120
  },
  { name: "Freshwater Goby",
    type: "fish",
    sell: 30
  }
];

const autumnCrops = [
  { name: "Buckwheat",
    type: "crop",
    price: 50,
    sell: 73
  },
  { name: "Cosmos",
    type: "crop",
    price: 30,
    sell: 46
  },
  { name: "Olive",
    type: "crop",
    harvest: 2,
    price: 80,
    sell: 14
  },
  { name: "Shiitake Mushroom",
    type: "crop",
    price: 100,
    sell: 130
  },
  { name: "Sweet Potato",
    type: "crop",
    price: 45,
    sell: 74
  },
  { name: "Taro",
    type: "crop",
    price: 35,
    sell: 51
  },
  { name: "Cursed Buckwheat",
    type: "crop",
    price: 0,
    sell: 4
  },
  { name: "Akebi",
    type: "forageable",
    sell: 22
  },
  { name: "Ginkgo Nut",
    type: "forageable",
    sell: 30
  },
  { name: "Lily Bulb",
    type: "forageable",
    sell: 45
  },
  { name: "Matsutake",
    type: "forageable",
    sell: 300
  },
  { name: "Prickly Ash",
    type: "forageable",
    sell: 30
  },
  { name: "Wild Yam",
    type: "forageable",
    sell: 75
  },
  { name: "Bitterling",
    type: "fish",
    sell: 30
  },
  { name: "Carp",
    type: "fish",
    sell: 60
  },
  { name: "Dark Chub",
    type: "fish",
    sell: 45
  },
  { name: "Softshell Turtle",
    type: "fish",
    sell: 330
  },
  { name: "Waterweed",
    type: "fish",
    sell: 0
  },
  { name: "Rainbow Trout",
    type: "fish",
    sell: 240
  },
];

const winterCrops = [
  { name: "Daffodil",
    type: "crop",
    price: 80,
    sell: 104
  },
  { name: "Daikon",
    type: "crop",
    price: 50,
    sell: 122
  },
  { name: "Napa Cabbage",
    type: "crop",
    price: 70,
    sell: 190
  },
  { name: "Pansy",
    type: "crop",
    price: 20,
    sell: 36
  },
  { name: "Rosemary",
    type: "crop",
    price: 70,
    sell: 98
  },
  { name: "Spinach",
    type: "crop",
    price: 40,
    sell: 82
  },
  { name: "Cursed Napa Cabbage",
    type: "crop",
    harvest: 8,
    price: 0,
    sell: 4
  },
  { name: "Winter Raspberry",
    type: "forageable",
    sell: 22
  },
  { name: "Goji Berries",
    type: "forageable",
    sell: 30
  },
  { name: "Red Spider Lily",
    type: "forageable",
    sell: 22
  },
  { name: "Dark Sleeper",
    type: "fish",
    sell: 60
  },
  { name: "Salmon",
    type: "fish",
    sell: 270
  },
  { name: "Stringfish",
    type: "fish",
    sell: 330
  },
  { name: "Bullhead",
    type: "fish",
    sell: 75
  },
  { name: "Mitten Crab",
    type: "fish",
    sell: 150
  },
  { name: "Twig",
    type: "fish",
    sell: 0
  }
];

const rareItems = ["Daruma Doll", "Japanese Doll", "Kitsune Mask", "Ghost Flower Vase", "Rat's Old Coin"];