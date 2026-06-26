

const SEED_PRODUCTS = 
[
    //FRUITS
  { 
  name: "Mango", 
  category: "Fruits", 
  price: 120, 
  unit: "kg", 
  description: "Fresh and juicy mangoes with natural sweetness. Perfect for desserts, juices, and direct consumption.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.pLlRSy2UFOyi1ELHPPjaagHaEJ?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Apple", 
  category: "Fruits", 
  price: 180, 
  unit: "kg", 
  description: "Crisp and sweet apples rich in fiber and antioxidants. Ideal for healthy snacking.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.AJyu6gM2FSNzvPexSSrnWgHaHa?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Banana", 
  category: "Fruits", 
  price: 50, 
  unit: "dozen", 
  description: "Naturally sweet bananas packed with potassium and energy. Great for breakfast and smoothies.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.DWIt3HHSK2bXIls2kWzwkAHaEJ?pid=Api&P=0&h=180", 
  stock: 100 
},

{ 
  name: "Orange", 
  category: "Fruits", 
  price: 90, 
  unit: "kg", 
  description: "Fresh oranges loaded with Vitamin C. Perfect for juices and boosting immunity.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.eeBsF7X_N8y0xTr623tVrwHaHa?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Grapes", 
  category: "Fruits", 
  price: 100, 
  unit: "kg", 
  description: "Sweet and seedless grapes rich in antioxidants. Ideal for snacking and fruit salads.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.Cs19AJemRulif9u67XS1mgHaEo?pid=Api&P=0&h=180", 
  stock: 65 
},

{ 
  name: "Pineapple", 
  category: "Fruits", 
  price: 60, 
  unit: "piece", 
  description: "Tropical pineapple with tangy sweetness. Great for juices and desserts.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.UArcBbi0P1dBnVrrqeNbkQHaHa?pid=Api&P=0&h=180", 
  stock: 40 
},

{ 
  name: "Papaya", 
  category: "Fruits", 
  price: 50, 
  unit: "piece", 
  description: "Ripe papaya rich in digestive enzymes and vitamins. Best for a healthy diet.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.5FVIRINDT5d3Li7-OLZMDAHaE8?pid=Api&P=0&h=180", 
  stock: 45 
},

{ 
  name: "Strawberry", 
  category: "Fruits", 
  price: 220, 
  unit: "kg", 
  description: "Fresh strawberries with a sweet and slightly tangy taste. Perfect for desserts and shakes.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.3Yox2dI05x75nrd0fzhreQHaE8?pid=Api&P=0&h=180", 
  stock: 35 
},

{ 
  name: "Guava", 
  category: "Fruits", 
  price: 80, 
  unit: "kg", 
  description: "Fresh guavas rich in fiber and Vitamin C. Sweet and crunchy texture.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.r8Jpr7Rw-D0rF7a-eB6sHQHaFe?pid=Api&P=0&h=180", 
  stock: 55 
},

{ 
  name: "Pomegranate", 
  category: "Fruits", 
  price: 150, 
  unit: "kg", 
  description: "Juicy pomegranates packed with antioxidants. Great for juices and salads.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.xzYe8MoFPMBUlmJeMbvRpwHaE5?pid=Api&P=0&h=180", 
  stock: 50 
},

{ 
  name: "Watermelon", 
  category: "Fruits", 
  price: 30, 
  unit: "kg", 
  description: "Refreshing watermelon with high water content. Perfect for summer hydration.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.gkK3eOlN27l3axglfEsMUAHaGB?pid=Api&P=0&h=180", 
  stock: 90 
},

{ 
  name: "Muskmelon", 
  category: "Fruits", 
  price: 40, 
  unit: "kg", 
  description: "Sweet and aromatic muskmelon ideal for fruit salads and smoothies.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.m478NflvIWFXFTEU-wrYtAHaFj?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Kiwi", 
  category: "Fruits", 
  price: 260, 
  unit: "kg", 
  description: "Exotic kiwi fruit rich in Vitamin C and fiber. Tangy and refreshing taste.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.gaeo4zE_BKRCsK1UBlNDjQHaFE?pid=Api&P=0&h=180", 
  stock: 30 
},

{ 
  name: "Cherry", 
  category: "Fruits", 
  price: 300, 
  unit: "kg", 
  description: "Fresh red cherries with natural sweetness. Perfect for desserts and cakes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.vPlGwGiWsqb_ohW45K4tBQHaEo?pid=Api&P=0&h=180", 
  stock: 25 
},

{ 
  name: "Pear", 
  category: "Fruits", 
  price: 140, 
  unit: "kg", 
  description: "Juicy pears with soft texture and mild sweetness. Healthy and refreshing.", 
  image: "https://tse1.mm.bing.net/th/id/OIP._GpUsrRJ0nOEC73aPvWcmQHaFQ?pid=Api&P=0&h=180", 
  stock: 50 
},

{ 
  name: "Plum", 
  category: "Fruits", 
  price: 180, 
  unit: "kg", 
  description: "Fresh plums with a sweet and tangy flavor. Rich in antioxidants.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.QgxzDcepsMuLUaNiVAmeIQHaE5?pid=Api&P=0&h=180", 
  stock: 35 
},

{ 
  name: "Peach", 
  category: "Fruits", 
  price: 200, 
  unit: "kg", 
  description: "Soft and juicy peaches with natural sweetness. Great for desserts and smoothies.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.AbWFu7mNZChFh82IQQa6EgHaEl?pid=Api&P=0&h=180", 
  stock: 40 
},

{ 
  name: "Dragon Fruit", 
  category: "Fruits", 
  price: 220, 
  unit: "kg", 
  description: "Exotic dragon fruit with vibrant color and mild sweetness. Rich in nutrients.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.CZkJ8eW2hH7bUadl2JYSUAHaEK?pid=Api&P=0&h=180", 
  stock: 30 
},

{ 
  name: "Custard Apple", 
  category: "Fruits", 
  price: 120, 
  unit: "kg", 
  description: "Sweet and creamy custard apple with rich flavor. Popular seasonal fruit.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.pOcLSumTtdmNWVl1zesKDAHaHa?pid=Api&P=0&h=180", 
  stock: 35 
},
{ 
  name: "Litchi", 
  category: "Fruits", 
  price: 160, 
  unit: "kg", 
  description: "Fresh litchis with juicy and sweet pulp. Perfect summer fruit.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.Oa_on2_IhwawMFJ-XS3-bwHaEK?pid=Api&P=0&h=180", 
  stock: 45 
},


  // VEGETABLES
  { 
  name: "Tomato", 
  category: "Vegetables", 
  price: 40, 
  unit: "kg", 
  description: "Fresh red tomatoes rich in vitamins and antioxidants. Perfect for salads, curries, and sauces.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.wZKg168Dn-cGr_uBvgNhcQHaHa?pid=Api&P=0&h=180", 
  stock: 100 
},

{ 
  name: "Potato", 
  category: "Vegetables", 
  price: 30, 
  unit: "kg", 
  description: "Farm fresh potatoes ideal for frying, boiling, and making various dishes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.HlrNgXn2SYa9P8LLuRt6bgHaEo?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Onion", 
  category: "Vegetables", 
  price: 35, 
  unit: "kg", 
  description: "Fresh onions with strong flavor. Essential ingredient for Indian cooking.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.cZeDlpf2wB5AdmCcm8d1BAHaHa?pid=Api&P=0&h=180", 
  stock: 120 
},

{ 
  name: "Carrot", 
  category: "Vegetables", 
  price: 50, 
  unit: "kg", 
  description: "Crunchy carrots rich in beta-carotene. Great for salads and juices.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.NQoblU6aVDk4w-pjm_mqRgHaGD?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Cabbage", 
  category: "Vegetables", 
  price: 25, 
  unit: "kg", 
  description: "Fresh green cabbage perfect for stir-fry and salads.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.GXfTFHOY7uKeC6jbFLhczQHaE7?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Cauliflower", 
  category: "Vegetables", 
  price: 45, 
  unit: "piece", 
  description: "Fresh cauliflower ideal for curries and fried dishes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.YtKXvyjJV4G_NSD4H838_QHaEo?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Spinach", 
  category: "Vegetables", 
  price: 20, 
  unit: "bundle", 
  description: "Leafy green spinach rich in iron and nutrients. Perfect for healthy meals.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.m35mIWtovvM0GPtqxhimBQHaEK?pid=Api&P=0&h=180", 
  stock: 90 
},

{ 
  name: "Brinjal (Eggplant)", 
  category: "Vegetables", 
  price: 40, 
  unit: "kg", 
  description: "Fresh brinjals with smooth texture. Great for curries and bharta.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.siJic5aL04RAk9gH3lEU9gHaHa?pid=Api&P=0&h=180", 
  stock: 75 
},

{ 
  name: "Capsicum", 
  category: "Vegetables", 
  price: 80, 
  unit: "kg", 
  description: "Colorful capsicum rich in Vitamin C. Ideal for salads and stir-fry.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.WNKT_udUe092ElJRageLQgHaFl?pid=Api&P=0&h=180", 
  stock: 65 
},

{ 
  name: "Peas", 
  category: "Vegetables", 
  price: 60, 
  unit: "kg", 
  description: "Fresh green peas perfect for curries and pulao.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.F7jdZopXwa4vHqU0Y6HrEwHaEJ?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Radish", 
  category: "Vegetables", 
  price: 30, 
  unit: "kg", 
  description: "Crunchy radish with mild spicy taste. Great for salads and parathas.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.2G22DhDbZTU33kiwQvn66AHaD_?pid=Api&P=0&h=180", 
  stock: 55 
},

{ 
  name: "Beetroot", 
  category: "Vegetables", 
  price: 45, 
  unit: "kg", 
  description: "Fresh beetroot rich in iron and nutrients. Ideal for juices and salads.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.uv9JE9z9PBwCRv27Y_liBAAAAA?pid=Api&P=0&h=180", 
  stock: 50 
},

{ 
  name: "Broccoli", 
  category: "Vegetables", 
  price: 120, 
  unit: "kg", 
  description: "Healthy green broccoli packed with vitamins. Perfect for soups and stir-fry.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.oGDVrT9qO2ibxIilyUQDhQHaFW?pid=Api&P=0&h=180", 
  stock: 40 
},

{ 
  name: "Bitter Gourd", 
  category: "Vegetables", 
  price: 50, 
  unit: "kg", 
  description: "Fresh bitter gourd known for its medicinal benefits.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.FdtLydte4BBqRvLdET7yIAHaE8?pid=Api&P=0&h=180", 
  stock: 45 
},

{ 
  name: "Bottle Gourd", 
  category: "Vegetables", 
  price: 35, 
  unit: "piece", 
  description: "Fresh bottle gourd ideal for light and healthy dishes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.a6ntaFMyyH45BZssJyIXqgHaFS?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Pumpkin", 
  category: "Vegetables", 
  price: 30, 
  unit: "kg", 
  description: "Sweet pumpkin suitable for curries and desserts.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.El0ZwnBPvsh7e3hTzptZmAHaEK?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Ladyfinger (Okra)", 
  category: "Vegetables", 
  price: 60, 
  unit: "kg", 
  description: "Fresh ladyfinger perfect for bhindi fry and curries.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.xqw9dkUj79TwG5kjyrbPIQHaF2?pid=Api&P=0&h=180", 
  stock: 65 
},

{ 
  name: "Sweet Potato", 
  category: "Vegetables", 
  price: 50, 
  unit: "kg", 
  description: "Naturally sweet potatoes rich in fiber and nutrients.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.Gtg-AZEeE3ojC7pTtRDGYAHaEh?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Turnip", 
  category: "Vegetables", 
  price: 40, 
  unit: "kg", 
  description: "Fresh turnips ideal for soups and curries.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.xzRnDl8VG8mCJZeVHwABMQHaF7?pid=Api&P=0&h=180", 
  stock: 45 
},

{ 
  name: "Zucchini", 
  category: "Vegetables", 
  price: 100, 
  unit: "kg", 
  description: "Fresh zucchini perfect for salads and continental dishes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.nmUYVUgyOUY-yoAxkbln8wHaEo?pid=Api&P=0&h=180", 
  stock: 35 
},


  // FLOWERS
  { 
  name: "Rose", 
  category: "Flowers", 
  price: 20, 
  unit: "piece", 
  description: "Fresh and fragrant roses perfect for bouquets, decorations, and special occasions.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.u-XtZ3GzKqura7C1Kt7UAwHaEo?pid=Api&P=0&h=180", 
  stock: 200 
},

{ 
  name: "Sunflower", 
  category: "Flowers", 
  price: 30, 
  unit: "piece", 
  description: "Bright yellow sunflowers symbolizing happiness and positivity.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.F8EwX5v_QlpJK-ksKsfhFwHaE8?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Jasmine", 
  category: "Flowers", 
  price: 15, 
  unit: "bundle", 
  description: "Sweet-smelling jasmine flowers commonly used in garlands and पूजा.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.qJhYrklr1trILCYuELWp1wHaFj?pid=Api&P=0&h=180", 
  stock: 180 
},

{ 
  name: "Lily", 
  category: "Flowers", 
  price: 40, 
  unit: "piece", 
  description: "Elegant lilies with a pleasant fragrance. Ideal for gifts and events.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.4QekNrvXkZZ31oul1EjW1wHaEK?pid=Api&P=0&h=180", 
  stock: 120 
},

{ 
  name: "Marigold", 
  category: "Flowers", 
  price: 10, 
  unit: "bundle", 
  description: "Fresh marigold flowers widely used for decorations and festivals.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.9WhyHqWsSHDn_opMOQ-toQHaEo?pid=Api&P=0&h=180", 
  stock: 300 
},

{ 
  name: "Tulip", 
  category: "Flowers", 
  price: 50, 
  unit: "piece", 
  description: "Colorful tulips symbolizing love and elegance.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.ICnnubPzAUqCpmWm6f5OlgHaEo?pid=Api&P=0&h=180", 
  stock: 100 
},

{ 
  name: "Orchid", 
  category: "Flowers", 
  price: 60, 
  unit: "piece", 
  description: "Exotic orchids known for their beauty and long-lasting freshness.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.M6iIrF75eR3Erdk6zYJIGgHaEz?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Hibiscus", 
  category: "Flowers", 
  price: 12, 
  unit: "piece", 
  description: "Fresh hibiscus flowers commonly used for पूजा and medicinal purposes.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.TT1GuRh2_1eV8rJnewTAuAHaE7?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Lotus", 
  category: "Flowers", 
  price: 35, 
  unit: "piece", 
  description: "Sacred lotus flower symbolizing purity and spirituality.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.eiLUgyGe0Zp_In6w77MTkQHaHa?pid=Api&P=0&h=180", 
  stock: 90 
},

{ 
  name: "Lavender", 
  category: "Flowers", 
  price: 25, 
  unit: "bundle", 
  description: "Aromatic lavender flowers known for calming fragrance.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.r617e13Oh5MmNVbhNMuroAHaEK?pid=Api&P=0&h=180", 
  stock: 110 
},

{ 
  name: "Daisy", 
  category: "Flowers", 
  price: 18, 
  unit: "piece", 
  description: "Fresh white daisies symbolizing innocence and purity.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.m5e7u01qyg03q8t-RXcIOwHaEo?pid=Api&P=0&h=180", 
  stock: 140 
},

{ 
  name: "Chrysanthemum", 
  category: "Flowers", 
  price: 22, 
  unit: "piece", 
  description: "Colorful chrysanthemums perfect for floral decorations.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.5LGPFX7LT27aL7AktquVJAHaEw?pid=Api&P=0&h=180", 
  stock: 130 
},

{ 
  name: "Dahlia", 
  category: "Flowers", 
  price: 28, 
  unit: "piece", 
  description: "Beautiful dahlia flowers with vibrant colors.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.5RHDn1Sxy1RQeAibVjPSnAHaEK?pid=Api&P=0&h=180", 
  stock: 95 
},

{ 
  name: "Petunia", 
  category: "Flowers", 
  price: 15, 
  unit: "piece", 
  description: "Attractive petunia flowers ideal for garden decoration.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.BAzyf8-rcNssEQkkXsQNAQHaEo?pid=Api&P=0&h=180", 
  stock: 160 
},

{ 
  name: "Magnolia", 
  category: "Flowers", 
  price: 45, 
  unit: "piece", 
  description: "Elegant magnolia flowers with soft fragrance.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.d7Z2X4Z1-ZKThUu6wLWrQQHaEK?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Bougainvillea", 
  category: "Flowers", 
  price: 20, 
  unit: "piece", 
  description: "Colorful bougainvillea flowers perfect for garden beauty.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.cPTo39NQ5z3EyfJTdHZsCAHaEK?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Bluebell", 
  category: "Flowers", 
  price: 30, 
  unit: "piece", 
  description: "Delicate bluebell flowers symbolizing gratitude.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.sw696rE5IR9ol4l89jjxdAHaE7?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Carnation", 
  category: "Flowers", 
  price: 25, 
  unit: "piece", 
  description: "Fresh carnations ideal for bouquets and gifting.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.eHtTJ9K0jqzy8PqQ_7evWAHaE2?pid=Api&P=0&h=180", 
  stock: 120 
},

{ 
  name: "Poppy", 
  category: "Flowers", 
  price: 30, 
  unit: "piece", 
  description: "Bright poppy flowers known for their vibrant red color.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.YQ8fxsvwS-dNlTu6N_JzpQHaEo?pid=Api&P=0&h=180", 
  stock: 85 
},

{ 
  name: "Geranium", 
  category: "Flowers", 
  price: 22, 
  unit: "piece", 
  description: "Beautiful geranium flowers suitable for home gardens.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.NAHMuwdw3wjKuNYF4TZcpAHaFV?pid=Api&P=0&h=180", 
  stock: 110 
},


  // HERBS
  { 
  name: "Basil", 
  category: "Herbs", 
  price: 20, 
  unit: "bundle", 
  description: "Fresh basil leaves with aromatic flavor. Perfect for Italian dishes and herbal use.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.yO6lvwH31ymfYQTGk8-jtQHaE7?pid=Api&P=0&h=180", 
  stock: 120 
},

{ 
  name: "Mint", 
  category: "Herbs", 
  price: 15, 
  unit: "bundle", 
  description: "Fresh mint leaves ideal for chutneys, drinks, and refreshing recipes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.ETsOBGZv_0RX4Qotg-kBcQHaHa?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Coriander", 
  category: "Herbs", 
  price: 10, 
  unit: "bundle", 
  description: "Fresh coriander leaves commonly used in Indian cooking and garnishing.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.9VgDhvZI6R8p4IoPOdeN8gHaEr?pid=Api&P=0&h=180", 
  stock: 180 
},

{ 
  name: "Parsley", 
  category: "Herbs", 
  price: 25, 
  unit: "bundle", 
  description: "Green parsley leaves rich in vitamins. Ideal for salads and garnishing.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.cWXH4XoH7N0-wbal87y0-QHaFE?pid=Api&P=0&h=180", 
  stock: 100 
},

{ 
  name: "Thyme", 
  category: "Herbs", 
  price: 30, 
  unit: "bundle", 
  description: "Aromatic thyme perfect for soups, sauces, and seasoning.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.dCt_xAfJiYTBbvsbPlc0bwHaHa?pid=Api&P=0&h=180", 
  stock: 90 
},

{ 
  name: "Rosemary", 
  category: "Herbs", 
  price: 35, 
  unit: "bundle", 
  description: "Fresh rosemary with strong aroma, ideal for roasting and herbal use.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.nF5vYuHFNP6pVt9T4V3-mQHaEJ?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Oregano", 
  category: "Herbs", 
  price: 40, 
  unit: "bundle", 
  description: "Flavorful oregano widely used in pizza and pasta recipes.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.JpFkadNOlxyUAQ57FcHz6gHaHa?pid=Api&P=0&h=180", 
  stock: 85 
},

{ 
  name: "Sage", 
  category: "Herbs", 
  price: 30, 
  unit: "bundle", 
  description: "Fresh sage leaves with earthy flavor used in cooking and medicinal remedies.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.-knmUOZJ56vpeoPOw4f2DwHaE7?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Dill", 
  category: "Herbs", 
  price: 20, 
  unit: "bundle", 
  description: "Fresh dill leaves ideal for soups, salads, and pickles.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.5YjviGyvFSBQxo_RlByMWgHaE7?pid=Api&P=0&h=180", 
  stock: 95 
},

{ 
  name: "Lemongrass", 
  category: "Herbs", 
  price: 25, 
  unit: "bundle", 
  description: "Fresh lemongrass with citrus aroma, perfect for tea and Asian dishes.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.1dbtIb_1gnkbMu_eFt9TQgHaEC?pid=Api&P=0&h=180", 
  stock: 110 
},

{ 
  name: "Bay Leaf", 
  category: "Herbs", 
  price: 50, 
  unit: "100g", 
  description: "Dried bay leaves used for flavoring curries, soups, and rice dishes.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.hfRsMv3D5exxlWV1KUBncAHaE9?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Chives", 
  category: "Herbs", 
  price: 30, 
  unit: "bundle", 
  description: "Fresh chives with mild onion flavor, perfect for garnishing.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.ciER4XJxT-s9UJorjVzD_gHaEK?pid=Api&P=0&h=180", 
  stock: 75 
},

{ 
  name: "Fennel", 
  category: "Herbs", 
  price: 35, 
  unit: "kg", 
  description: "Fresh fennel with mild sweet flavor, used in salads and curries.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.lDt_JLyaoncNR9NytfbteQHaEJ?pid=Api&P=0&h=180", 
  stock: 80 
},

{ 
  name: "Tarragon", 
  category: "Herbs", 
  price: 40, 
  unit: "bundle", 
  description: "Fresh tarragon with distinctive flavor used in sauces and salads.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.StDsUXodniIBiglJm5fP0QHaHa?pid=Api&P=0&h=180", 
  stock: 65 
},

{ 
  name: "Marjoram", 
  category: "Herbs", 
  price: 35, 
  unit: "bundle", 
  description: "Aromatic marjoram ideal for seasoning soups and meats.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.1a8DjNap4PfUFZmZzqbXwwHaEK?pid=Api&P=0&h=180", 
  stock: 70 
},

{ 
  name: "Stevia", 
  category: "Herbs", 
  price: 60, 
  unit: "bundle", 
  description: "Natural sweet herb used as a sugar substitute.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.ONzhCTTsCJuJ5HYCyuDoRwHaEu?pid=Api&P=0&h=180", 
  stock: 50 
},

{ 
  name: "Ashwagandha", 
  category: "Herbs", 
  price: 120, 
  unit: "100g", 
  description: "Medicinal herb known for boosting immunity and reducing stress.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.1gCuYIAVyumlJ1F6G8PSHgHaFA?pid=Api&P=0&h=180", 
  stock: 40 
},

{ 
  name: "Aloe Vera", 
  category: "Herbs", 
  price: 80, 
  unit: "piece", 
  description: "Fresh aloe vera leaves used for skincare and medicinal purposes.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.J-d27LJp6aCdHIUPDKvgXwHaEK?pid=Api&P=0&h=180", 
  stock: 60 
},

{ 
  name: "Tulsi (Holy Basil)", 
  category: "Herbs", 
  price: 20, 
  unit: "bundle", 
  description: "Sacred tulsi leaves widely used in Ayurveda and herbal tea.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.5B--RjS-8He28sv7tcm9tgHaE8?pid=Api&P=0&h=180", 
  stock: 140 
},

{ 
  name: "Fenugreek (Methi)", 
  category: "Herbs", 
  price: 15, 
  unit: "bundle", 
  description: "Fresh methi leaves used in Indian dishes and herbal remedies.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.mr7W0yIgJ_wLBXZx7oBnAQHaFj?pid=Api&P=0&h=180", 
  stock: 130 
},

  // GRAINS
  { 
  name: "Rice", 
  category: "Grains", 
  price: 60, 
  unit: "kg", 
  description: "Premium quality rice suitable for daily meals and special dishes.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.FiQOS4UXN4i16I_8Ix1bjAHaEK?pid=Api&P=0&h=180", 
  stock: 500 
},

{ 
  name: "Wheat", 
  category: "Grains", 
  price: 45, 
  unit: "kg", 
  description: "High-quality wheat ideal for making flour and chapatis.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.NAh4IyhEIJTdg53rhiw-kQHaFj?pid=Api&P=0&h=180", 
  stock: 400 
},

{ 
  name: "Maize (Corn)", 
  category: "Grains", 
  price: 35, 
  unit: "kg", 
  description: "Fresh maize grains used for cooking, roasting, and animal feed.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.ANAjIQm0ts5v4GRYvnof1wHaEu?pid=Api&P=0&h=180", 
  stock: 350 
},

{ 
  name: "Barley", 
  category: "Grains", 
  price: 50, 
  unit: "kg", 
  description: "Nutritious barley rich in fiber and ideal for soups and health drinks.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.6GQZnh5WZv7VpOpxeUaPXwHaE8?pid=Api&P=0&h=180", 
  stock: 250 
},

{ 
  name: "Oats", 
  category: "Grains", 
  price: 80, 
  unit: "kg", 
  description: "Healthy oats perfect for breakfast and weight management diets.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.jz9lYPTvt3ru-_1Sl57nqwHaE8?pid=Api&P=0&h=180", 
  stock: 200 
},

{ 
  name: "Millet", 
  category: "Grains", 
  price: 55, 
  unit: "kg", 
  description: "Highly nutritious millet suitable for traditional and modern dishes.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.mLYsym5mHamFb-BDm2jxSQHaE8?pid=Api&P=0&h=180", 
  stock: 220 
},

{ 
  name: "Sorghum", 
  category: "Grains", 
  price: 50, 
  unit: "kg", 
  description: "Sorghum grains used for rotis and healthy meals.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.-dT5GKyuRfmTVIkVKyN8VwHaEy?pid=Api&P=0&h=180", 
  stock: 180 
},

{ 
  name: "Quinoa", 
  category: "Grains", 
  price: 180, 
  unit: "kg", 
  description: "Protein-rich quinoa perfect for salads and healthy diets.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.hcyW6S_MQTCfyUW2PmaHFgHaHa?pid=Api&P=0&h=180", 
  stock: 120 
},

{ 
  name: "Rye", 
  category: "Grains", 
  price: 70, 
  unit: "kg", 
  description: "Rye grains ideal for making healthy bread and cereals.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.1XiYfxuS-H9H0IlX7dG9cAHaE8?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Buckwheat", 
  category: "Grains", 
  price: 90, 
  unit: "kg", 
  description: "Gluten-free buckwheat perfect for healthy recipes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.42sMQzKVklZdehaw-C7QyAHaE8?pid=Api&P=0&h=180", 
  stock: 140 
},

{ 
  name: "Ragi (Finger Millet)", 
  category: "Grains", 
  price: 60, 
  unit: "kg", 
  description: "Ragi rich in calcium and fiber, ideal for healthy meals.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.Ar-G-JCrSIm9O8rnWWd6qgHaFj?pid=Api&P=0&h=180", 
  stock: 200 
},

{ 
  name: "Foxtail Millet", 
  category: "Grains", 
  price: 75, 
  unit: "kg", 
  description: "Foxtail millet used in nutritious traditional dishes.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.FwM-R9gqlJQjMRBk9BaPyQHaE8?pid=Api&P=0&h=180", 
  stock: 160 
},

{ 
  name: "Pearl Millet (Bajra)", 
  category: "Grains", 
  price: 50, 
  unit: "kg", 
  description: "Bajra grains suitable for making rotis and healthy recipes.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.1d30iw8AtzCao_HTuuEWZwHaE8?pid=Api&P=0&h=180", 
  stock: 210 
},

{ 
  name: "Brown Rice", 
  category: "Grains", 
  price: 75, 
  unit: "kg", 
  description: "Healthy brown rice rich in fiber and nutrients.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.T4TT9S5o4JDNR2VP0Y986AHaE7?pid=Api&P=0&h=180", 
  stock: 300 
},

{ 
  name: "Wild Rice", 
  category: "Grains", 
  price: 200, 
  unit: "kg", 
  description: "Premium wild rice with rich flavor and high nutrition value.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.jfyHBSbRZmLiuOKppw-UfQHaE8?pid=Api&P=0&h=180", 
  stock: 100 
},

{ 
  name: "Amaranth", 
  category: "Grains", 
  price: 90, 
  unit: "kg", 
  description: "Highly nutritious amaranth grains used in healthy cooking.", 
  image: "https://tse2.mm.bing.net/th/id/OIP.p0zNTF2L_Z-CTH05kE46-QHaEK?pid=Api&P=0&h=180", 
  stock: 130 
},

{ 
  name: "Teff", 
  category: "Grains", 
  price: 220, 
  unit: "kg", 
  description: "Small nutrient-dense teff grains ideal for gluten-free diets.", 
  image: "https://tse3.mm.bing.net/th/id/OIP.bagJlLjoRWKI8iQQ8OvFrAHaE7?pid=Api&P=0&h=180", 
  stock: 90 
},

{ 
  name: "Triticale", 
  category: "Grains", 
  price: 65, 
  unit: "kg", 
  description: "Hybrid grain combining wheat and rye, suitable for flour production.", 
  image: "https://tse4.mm.bing.net/th/id/OIP.-4w3EJ4gROJBoSSJxJNUkAHaEc?pid=Api&P=0&h=180", 
  stock: 150 
},

{ 
  name: "Kodo Millet", 
  category: "Grains", 
  price: 70, 
  unit: "kg", 
  description: "Healthy kodo millet used in traditional Indian dishes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.vTPznZ5zPhCr11lMuYHPGgHaHT?pid=Api&P=0&h=180", 
  stock: 140 
},

{ 
  name: "Barnyard Millet", 
  category: "Grains", 
  price: 75, 
  unit: "kg", 
  description: "Barnyard millet rich in fiber and ideal for fasting recipes.", 
  image: "https://tse1.mm.bing.net/th/id/OIP.oqGILsx7I3IBuFsBSACMVQHaHa?pid=Api&P=0&h=180", 
  stock: 160 
}
];

const SEED_ARTICLES = [
  {
    title: "Hydroponics vs Traditional Farming",
    tag: "Hydroponics",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPZeyyWB6eh6RUOd0R4wj7ruZEYE7TgnKQxg&s",
    description: "Comparing modern soil-less systems with conventional agriculture methods."
  },
  {
    title: "Best Cash Crops for Small Farmers",
    tag: "Crop Planning",
    description: "High-profit crops that require low investment and short growth cycles.",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Water Conservation in Agriculture",
    tag: "Water Management",
    description: "Effective techniques to reduce water wastage in farming.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Greenhouse Farming Guide",
    tag: "Technology",
    description: "Grow vegetables and flowers year-round using protected cultivation.",
    image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Soil Fertility Management",
    tag: "Soil Health",
    description: "Boost productivity by maintaining healthy and nutrient-rich soil.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Drones in Agriculture",
    tag: "Technology",
    description: "Using aerial technology for precision farming.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Climate Change and Farming",
    tag: "Climate",
    description: "Adapting agricultural practices to changing weather patterns.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Composting at Farm Level",
    tag: "Soil Health",
    description: "Convert agricultural waste into valuable organic fertilizer.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Seed Selection Techniques",
    tag: "Crop Planning",
    description: "Improve crop success with high-quality and certified seeds.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScKptL2lZ6g0Lk6VxNq0LukFlIwtPJBSa8Xw&s"
  },
  {
    title: "Post-Harvest Management",
    tag: "Post Harvest",
    description: "Reduce crop losses and increase farm income effectively.",
    image: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Precision Farming Techniques",
    tag: "Technology",
    description: "Use data and technology to maximize yield and minimize waste.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Benefits of Crop Diversification",
    tag: "Crop Planning",
    description: "Reduce risk and increase farm profitability.",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Modern Farm Machinery Guide",
    tag: "Technology",
    description: "Improve efficiency with advanced agricultural equipment.",
    image: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Natural Pest Control Methods",
    tag: "Pest Management",
    description: "Eco-friendly ways to protect crops from pests.",
    image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Livestock Management Basics",
    tag: "Livestock",
    description: "Improve productivity through proper animal care.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Rainwater Harvesting for Farms",
    tag: "Water Management",
    description: "Store rainwater to ensure irrigation during dry seasons.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Agroforestry Systems",
    tag: "Farming Systems",
    description: "Combine trees and crops for sustainable farming.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Fertilizer Application Best Practices",
    tag: "Soil Health",
    description: "Apply nutrients efficiently for better crop growth.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Sustainable Farming Practices",
    tag: "Organic Farming",
    description: "Protect the environment while maintaining high productivity.",
    image: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Market Trends in Agriculture 2026",
    tag: "Marketing",
    description: "Emerging opportunities and technologies shaping farming.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Urban Farming Opportunities",
    tag: "Urban Farming",
    description: "Grow fresh produce in cities using limited space.",
    image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Biofertilizers Explained",
    tag: "Soil Health",
    description: "Enhance soil fertility using natural microorganisms.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm Budget Planning",
    tag: "Finance",
    description: "Manage expenses and maximize farm profitability.",
    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "High-Yield Vegetable Varieties",
    tag: "Crop Guide",
    description: "Choose the best varieties for maximum production.",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm Waste Management",
    tag: "Waste Utilisation",
    description: "Turn agricultural waste into valuable resources.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Introduction to Permaculture",
    tag: "Farming Systems",
    description: "Design sustainable and self-sufficient farming systems.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Cold Storage Solutions for Farmers",
    tag: "Post Harvest",
    description: "Extend shelf life and reduce post-harvest losses.",
    image: "https://images.unsplash.com/photo-1518976024611-28bf4b48222e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Organic Certification Process",
    tag: "Organic Farming",
    description: "Steps to certify your farm as organic.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm Insurance Guide",
    tag: "Finance",
    description: "Protect your crops and income from unexpected losses.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Future of Smart Agriculture",
    tag: "Technology",
    description: "Digital transformation shaping modern farming.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Soil Testing Importance",
    tag: "Soil Health",
    description: "Understand your soil before planting for better results.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Integrated Farming Systems",
    tag: "Farming Systems",
    description: "Combine crops, livestock, and fish for higher income.",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm Record Keeping",
    tag: "Finance",
    description: "Track performance and improve farm decision-making.",
    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Crop Insurance Benefits",
    tag: "Finance",
    description: "Financial protection against crop failure and disasters.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Micro-Irrigation Systems",
    tag: "Water Management",
    description: "Efficient water delivery directly to plant roots.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Agri-Startup Opportunities",
    tag: "Marketing",
    description: "Innovative business ideas in modern agriculture.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Mulching Techniques for Better Yield",
    tag: "Soil Health",
    description: "Improve soil moisture and suppress weeds effectively.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ-jys0ayywcdkU491h21d6siLXU6GRdyOaQ&s"
  },
  {
    title: "Climate-Resilient Crops",
    tag: "Climate",
    description: "Choose varieties that withstand extreme weather.",
    image: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm Labor Management",
    tag: "Farm Management",
    description: "Improve productivity with efficient workforce planning.",
    image: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Future Trends in Sustainable Agriculture",
    tag: "Organic Farming",
    description: "Emerging practices shaping the next generation of farming.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Regenerative Agriculture Practices",
    tag: "Soil Health",
    description: "Restore soil health while improving farm productivity.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Vertical Gardening for Small Spaces",
    tag: "Urban Farming",
    description: "Grow more food in limited urban areas.",
    image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Solar Energy in Agriculture",
    tag: "Technology",
    description: "Reduce energy costs with renewable power solutions.",
    image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Hydroponic Nutrient Management",
    tag: "Hydroponics",
    description: "Maintain optimal nutrient balance for soil-less farming.",
    image: "https://images.unsplash.com/photo-1581091870627-3b5de3a76f40?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Farm-to-Table Marketing",
    tag: "Marketing",
    description: "Connect directly with consumers for better profits.",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Smart Greenhouse Technology",
    tag: "Technology",
    description: "Automate climate control for consistent yields.",
    image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Cover Cropping Benefits",
    tag: "Soil Health",
    description: "Improve soil fertility and prevent erosion naturally.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Cold Climate Farming Tips",
    tag: "Crop Guide",
    description: "Grow crops successfully in low-temperature regions.",
    image: "https://images.unsplash.com/photo-1447968954315-3f0c44f7313c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Agricultural Export Opportunities",
    tag: "Marketing",
    description: "Expand income through global markets.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Artificial Intelligence in Farming",
    tag: "Technology",
    description: "Use AI tools for smarter crop management.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000"
  }
];

const SEED_WASTE = [
  // ===== FRUITS =====
  {
    crop: "Mango",
    wasteType: "Mango Peel & Seed",
    reuseMethods: [
      "Mango seed butter – extracted seed kernel fat, used in cosmetics",
      "Dried mango peel powder – natural food colouring and flavouring",
      "Mango wood charcoal – slow-burning cooking fuel from pruned branches"
    ],
    buyProduct: { name: "Mango Seed Butter (100g)", price: 350 },
    ecoImpact: "Reduces post-harvest waste by 30%"
  },
  {
    crop: "Apple",
    wasteType: "Apple Pomace & Peel",
    reuseMethods: [
      "Apple cider vinegar – fermented from apple pomace",
      "Pectin extraction – used in jams and jellies",
      "Dried apple peel powder – rich in fibre and antioxidants"
    ],
    buyProduct: { name: "Organic Apple Cider Vinegar (500ml)", price: 180 },
    ecoImpact: "Diverts 80% of apple processing waste from landfills"
  },
  {
    crop: "Banana",
    wasteType: "Banana Stem & Peel",
    reuseMethods: [
      "Banana fibre fabric – stem fibre woven into eco-textile",
      "Banana peel fertilizer – high potassium natural fertilizer",
      "Banana stem juice – therapeutic drink, reduces kidney stones"
    ],
    buyProduct: { name: "Banana Fibre Basket", price: 450 },
    ecoImpact: "Every 100kg stem yields 2kg of textile fibre"
  },
  {
    crop: "Orange",
    wasteType: "Orange Peel & Pulp",
    reuseMethods: [
      "Cold-pressed orange essential oil – from peels",
      "Candied orange peel – natural sweet treat",
      "Orange peel compost activator – speeds up decomposition"
    ],
    buyProduct: { name: "Orange Essential Oil (10ml)", price: 220 },
    ecoImpact: "Reduces citrus waste by 40% in juice industries"
  },
  {
    crop: "Grapes",
    wasteType: "Grape Pomace (Seeds & Skins)",
    reuseMethods: [
      "Grape seed oil – cold-pressed, used in cooking and skincare",
      "Grape skin powder – natural colourant and antioxidant",
      "Grape marc compost – nutrient-rich soil conditioner"
    ],
    buyProduct: { name: "Grape Seed Oil (250ml)", price: 290 },
    ecoImpact: "One tonne of pomace yields 50 litres of oil"
  },
  {
    crop: "Pineapple",
    wasteType: "Pineapple Peel & Crown",
    reuseMethods: [
      "Pineapple peel vinegar – probiotic-rich beverage",
      "Bromelain enzyme extraction – meat tenderizer and supplement",
      "Pineapple leaf fibre – sustainable textile (Piñatex)"
    ],
    buyProduct: { name: "Bromelain Capsules (60 count)", price: 450 },
    ecoImpact: "Uses 95% of pineapple leaf waste for fabric"
  },
  {
    crop: "Papaya",
    wasteType: "Papaya Peel & Seeds",
    reuseMethods: [
      "Papaya seed powder – natural dewormer for livestock",
      "Papain enzyme extraction – meat tenderizer",
      "Dried papaya peel – poultice for wound healing"
    ],
    buyProduct: { name: "Papaya Seed Powder (200g)", price: 160 },
    ecoImpact: "Converts 60% of papaya waste into valuable products"
  },
  {
    crop: "Strawberry",
    wasteType: "Strawberry Tops & Rejects",
    reuseMethods: [
      "Strawberry seed oil – cold-pressed for skincare",
      "Strawberry leaf tea – rich in vitamin C",
      "Fermented strawberry waste – natural pesticide"
    ],
    buyProduct: { name: "Strawberry Seed Oil (30ml)", price: 340 },
    ecoImpact: "Saves 50 tonnes of berry waste annually per farm"
  },
  {
    crop: "Guava",
    wasteType: "Guava Peel & Seeds",
    reuseMethods: [
      "Guava seed powder – exfoliant in soaps",
      "Guava leaf extract – herbal tea for digestion",
      "Guava wood charcoal – grilling fuel"
    ],
    buyProduct: { name: "Guava Leaf Tea (25 bags)", price: 120 },
    ecoImpact: "Utilises 70% of guava processing waste"
  },
  {
    crop: "Pomegranate",
    wasteType: "Pomegranate Rind & Seeds",
    reuseMethods: [
      "Pomegranate peel powder – natural dye and tanning agent",
      "Pomegranate seed oil – rich in punicic acid",
      "Pomace as cattle feed supplement"
    ],
    buyProduct: { name: "Pomegranate Seed Oil (50ml)", price: 550 },
    ecoImpact: "Reduces waste by 45% in juice production"
  },
  {
    crop: "Watermelon",
    wasteType: "Watermelon Rind & Seeds",
    reuseMethods: [
      "Candied watermelon rind – sweet pickle",
      "Watermelon seed butter – nut-free spread",
      "Rind compost – high in potassium"
    ],
    buyProduct: { name: "Watermelon Seed Butter (250g)", price: 280 },
    ecoImpact: "Repurposes 90% of rind typically discarded"
  },
  {
    crop: "Muskmelon",
    wasteType: "Muskmelon Peel & Seeds",
    reuseMethods: [
      "Muskmelon seed oil – used in hair care",
      "Dried peel powder – natural face mask",
      "Fruit waste as biogas feedstock"
    ],
    buyProduct: { name: "Muskmelon Seed Oil (100ml)", price: 320 },
    ecoImpact: "Diverts 5 tons of melon waste per acre"
  },
  {
    crop: "Kiwi",
    wasteType: "Kiwi Peel & Pulp Residue",
    reuseMethods: [
      "Kiwi peel extract – natural preservative",
      "Kiwi seed oil – rich in omega-3",
      "Enzyme actinidin – meat tenderizer"
    ],
    buyProduct: { name: "Kiwi Seed Oil (30ml)", price: 420 },
    ecoImpact: "Reduces kiwifruit waste by 35%"
  },
  {
    crop: "Cherry",
    wasteType: "Cherry Pits & Stems",
    reuseMethods: [
      "Cherry pit oil – used in cosmetics",
      "Cherry pit heating pillows – natural warmers",
      "Stem tea – diuretic properties"
    ],
    buyProduct: { name: "Cherry Pit Pillow (30x40cm)", price: 600 },
    ecoImpact: "Uses 100% of cherry pits for sustainable products"
  },
  {
    crop: "Pear",
    wasteType: "Pear Peel & Core",
    reuseMethods: [
      "Pear concentrate – natural sweetener",
      "Pear fibre powder – dietary supplement",
      "Compost activator – high sugar content"
    ],
    buyProduct: { name: "Pear Fibre Powder (200g)", price: 190 },
    ecoImpact: "Recycles 80% of pear processing waste"
  },
  {
    crop: "Plum",
    wasteType: "Plum Pits & Skins",
    reuseMethods: [
      "Plum kernel oil – used in skincare",
      "Dried plum skins – natural food colouring",
      "Plum wood charcoal – artist charcoal sticks"
    ],
    buyProduct: { name: "Plum Kernel Oil (50ml)", price: 360 },
    ecoImpact: "Transforms 60% of plum waste into value"
  },
  {
    crop: "Peach",
    wasteType: "Peach Pits & Peel",
    reuseMethods: [
      "Peach pit biochar – soil amendment",
      "Peach peel extract – anti-aging cream ingredient",
      "Peach wood chips – smoking wood"
    ],
    buyProduct: { name: "Peach Biochar (1kg)", price: 240 },
    ecoImpact: "Sequester carbon while improving soil"
  },
  {
    crop: "Dragon Fruit",
    wasteType: "Dragon Fruit Peel",
    reuseMethods: [
      "Natural pink food colouring – from peel",
      "Peel powder – antioxidant supplement",
      "Dried peel as herbal tea"
    ],
    buyProduct: { name: "Dragon Fruit Peel Powder (100g)", price: 280 },
    ecoImpact: "Utilises 100% of peel otherwise thrown away"
  },
  {
    crop: "Custard Apple",
    wasteType: "Custard Apple Seeds & Peel",
    reuseMethods: [
      "Seed oil – used in hair oils",
      "Peel compost – rich in nitrogen",
      "Leaf extract – natural pesticide"
    ],
    buyProduct: { name: "Custard Apple Seed Oil (100ml)", price: 340 },
    ecoImpact: "Reduces waste by 50% in fruit processing"
  },
  {
    crop: "Litchi",
    wasteType: "Litchi Peel & Seed",
    reuseMethods: [
      "Litchi seed powder – traditional medicine",
      "Peel extract – natural antioxidant",
      "Seed oil – moisturiser"
    ],
    buyProduct: { name: "Litchi Seed Oil (50ml)", price: 390 },
    ecoImpact: "Saves 4 tons of litchi waste per season"
  },

  // ===== VEGETABLES =====
  {
    crop: "Tomato",
    wasteType: "Tomato Pomace",
    reuseMethods: [
      "Tomato seed oil – cold-pressed, used in skincare",
      "Lycopene extract – antioxidant supplement from rejected tomatoes",
      "Compost – tomato pomace decomposes quickly into rich compost"
    ],
    buyProduct: { name: "Tomato Seed Oil (100ml)", price: 290 },
    ecoImpact: "Diverts 80kg waste per 100kg processed"
  },
  {
    crop: "Potato",
    wasteType: "Potato Peel & Starch Water",
    reuseMethods: [
      "Potato peel crisps – zero-waste snack",
      "Potato starch – biodegradable packaging",
      "Peel compost – rich in potassium"
    ],
    buyProduct: { name: "Potato Peel Chips (150g)", price: 120 },
    ecoImpact: "Reduces kitchen waste by 25%"
  },
  {
    crop: "Onion",
    wasteType: "Onion Skins & Tops",
    reuseMethods: [
      "Natural fabric dye – yellow to orange hues",
      "Onion skin powder – antioxidant supplement",
      "Compost activator – high sulphur content"
    ],
    buyProduct: { name: "Onion Skin Dye Kit", price: 220 },
    ecoImpact: "Repurposes 90% of onion skins usually discarded"
  },
  {
    crop: "Carrot",
    wasteType: "Carrot Tops & Peel",
    reuseMethods: [
      "Carrot top pesto – delicious sauce",
      "Carrot peel crisps – healthy snack",
      "Beta-carotene extract – natural colourant"
    ],
    buyProduct: { name: "Carrot Top Pesto (150g)", price: 180 },
    ecoImpact: "Uses 100% of carrot plant, zero waste"
  },
  {
    crop: "Cabbage",
    wasteType: "Cabbage Outer Leaves & Core",
    reuseMethods: [
      "Kimchi – fermented from outer leaves",
      "Cabbage core slaw – crunchy salad",
      "Leaf compost – quick decomposition"
    ],
    buyProduct: { name: "Artisanal Kimchi (300g)", price: 210 },
    ecoImpact: "Saves 40% of cabbage from landfill"
  },
  {
    crop: "Cauliflower",
    wasteType: "Cauliflower Leaves & Stems",
    reuseMethods: [
      "Cauliflower leaf chips – baked snack",
      "Stem soup base – creamy and nutritious",
      "Leaf powder – gluten-free flour additive"
    ],
    buyProduct: { name: "Cauliflower Leaf Chips (100g)", price: 150 },
    ecoImpact: "Utilises 70% of cauliflower plant"
  },
  {
    crop: "Spinach",
    wasteType: "Spinach Stems & Wilted Leaves",
    reuseMethods: [
      "Spinach stem pesto – use instead of basil",
      "Smoothie packs – frozen waste for green smoothies",
      "Chlorophyll extract – natural green dye"
    ],
    buyProduct: { name: "Spinach Stem Pesto (120g)", price: 170 },
    ecoImpact: "Reduces leafy green waste by 50%"
  },
  {
    crop: "Brinjal (Eggplant)",
    wasteType: "Brinjal Calyx & Peel",
    reuseMethods: [
      "Pickled calyx – tangy condiment",
      "Peel powder – natural colourant",
      "Seed oil – used in traditional medicine"
    ],
    buyProduct: { name: "Brinjal Pickle (250g)", price: 140 },
    ecoImpact: "Converts 30% of brinjal waste into pickles"
  },
  {
    crop: "Capsicum",
    wasteType: "Capsicum Seeds & Core",
    reuseMethods: [
      "Capsicum seed oil – rich in capsaicin",
      "Core powder – spice blend ingredient",
      "Seed sprouting – grow microgreens"
    ],
    buyProduct: { name: "Capsicum Seed Oil (50ml)", price: 310 },
    ecoImpact: "Reduces bell pepper waste by 20%"
  },
  {
    crop: "Peas",
    wasteType: "Pea Pods & Vines",
    reuseMethods: [
      "Pea pod crisps – roasted snack",
      "Pod compost – nitrogen-rich",
      "Vine fodder – livestock feed"
    ],
    buyProduct: { name: "Roasted Pea Pods (100g)", price: 130 },
    ecoImpact: "Utilises 60% of pea plant biomass"
  },
  {
    crop: "Radish",
    wasteType: "Radish Greens & Tops",
    reuseMethods: [
      "Radish leaf pesto – peppery flavour",
      "Green smoothie packs",
      "Leaf compost – fast decomposition"
    ],
    buyProduct: { name: "Radish Leaf Pesto (120g)", price: 160 },
    ecoImpact: "Saves 80% of radish greens from waste"
  },
  {
    crop: "Beetroot",
    wasteType: "Beetroot Peels & Tops",
    reuseMethods: [
      "Beet peel crisps – earthy snack",
      "Natural red dye – from peels",
      "Leaf sauté – nutritious greens"
    ],
    buyProduct: { name: "Beetroot Peel Chips (100g)", price: 140 },
    ecoImpact: "Zero-waste beet processing"
  },
  {
    crop: "Broccoli",
    wasteType: "Broccoli Stems & Leaves",
    reuseMethods: [
      "Broccoli stem slaw – crunchy salad",
      "Leaf chips – baked snack",
      "Stem soup base"
    ],
    buyProduct: { name: "Broccoli Stem Slaw Mix (200g)", price: 150 },
    ecoImpact: "Uses 90% of broccoli plant"
  },
  {
    crop: "Bitter Gourd",
    wasteType: "Bitter Gourd Seeds & Peel",
    reuseMethods: [
      "Seed powder – traditional diabetes remedy",
      "Peel pickle – bitter and tangy",
      "Compost – pest-repellent properties"
    ],
    buyProduct: { name: "Bitter Gourd Pickle (250g)", price: 190 },
    ecoImpact: "Reduces medicinal herb waste by 40%"
  },
  {
    crop: "Bottle Gourd",
    wasteType: "Bottle Gourd Peel & Seeds",
    reuseMethods: [
      "Gourd utensil – dried shell as bowl",
      "Seed oil – cooking oil substitute",
      "Peel compost – high water content"
    ],
    buyProduct: { name: "Bottle Gourd Bowl (handcrafted)", price: 300 },
    ecoImpact: "Creates durable products from 100% waste"
  },
  {
    crop: "Pumpkin",
    wasteType: "Pumpkin Seeds & Pulp",
    reuseMethods: [
      "Roasted pumpkin seeds – healthy snack",
      "Pumpkin seed oil – rich in zinc",
      "Pulp puree – soup base"
    ],
    buyProduct: { name: "Pumpkin Seed Oil (250ml)", price: 380 },
    ecoImpact: "Repurposes 95% of pumpkin waste"
  },
  {
    crop: "Ladyfinger (Okra)",
    wasteType: "Okra Stems & Fibrous Pods",
    reuseMethods: [
      "Okra fibre – natural thickener",
      "Stem compost – mucilage improves soil",
      "Dried pods – decorative crafts"
    ],
    buyProduct: { name: "Okra Fibre Powder (100g)", price: 200 },
    ecoImpact: "Converts 50% of okra plant into valuable fibre"
  },
  {
    crop: "Sweet Potato",
    wasteType: "Sweet Potato Peels & Vines",
    reuseMethods: [
      "Sweet potato peel crisps – sweet snack",
      "Vine fodder – nutritious animal feed",
      "Peel flour – gluten-free baking"
    ],
    buyProduct: { name: "Sweet Potato Peel Flour (500g)", price: 220 },
    ecoImpact: "Utilises entire sweet potato plant"
  },
  {
    crop: "Turnip",
    wasteType: "Turnip Greens & Peel",
    reuseMethods: [
      "Turnip green pesto – zesty flavour",
      "Peel chips – roasted snack",
      "Greens in stir-fry"
    ],
    buyProduct: { name: "Turnip Green Pesto (120g)", price: 170 },
    ecoImpact: "Zero-waste turnip cooking"
  },
  {
    crop: "Zucchini",
    wasteType: "Zucchini Ends & Peel",
    reuseMethods: [
      "Zucchini peel noodles – low-carb pasta",
      "Ends in vegetable stock",
      "Peel compost – quick breakdown"
    ],
    buyProduct: { name: "Zucchini Noodle Maker", price: 450 },
    ecoImpact: "Reduces summer squash waste by 30%"
  },

  // ===== FLOWERS =====
  {
    crop: "Rose",
    wasteType: "Rose Petals & Stems",
    reuseMethods: [
      "Rose water – distilled from petals",
      "Dried rose petals – tea and potpourri",
      "Rose hip oil – from fruit of rose"
    ],
    buyProduct: { name: "Organic Rose Water (200ml)", price: 160 },
    ecoImpact: "Uses 100% of rose flowers"
  },
  {
    crop: "Sunflower",
    wasteType: "Sunflower Stalks & Hulls",
    reuseMethods: [
      "Sunflower hulls – biomass fuel",
      "Stalk fibre – paper making",
      "Seed press cake – animal feed"
    ],
    buyProduct: { name: "Sunflower Hull Briquettes (5kg)", price: 280 },
    ecoImpact: "Converts 90% of sunflower plant to energy"
  },
  {
    crop: "Jasmine",
    wasteType: "Jasmine Flowers & Leaves",
    reuseMethods: [
      "Jasmine essential oil – from spent flowers",
      "Dried jasmine tea – scented tea",
      "Leaf compost – fragrant soil"
    ],
    buyProduct: { name: "Jasmine Essential Oil (10ml)", price: 350 },
    ecoImpact: "Extracts value from 100% of jasmine harvest"
  },
  {
    crop: "Lily",
    wasteType: "Lily Bulbs & Stems",
    reuseMethods: [
      "Lily bulb starch – used in Asian cuisine",
      "Stem fibre – textile experiments",
      "Bulb compost – nutrient-rich"
    ],
    buyProduct: { name: "Dried Lily Bulbs (200g)", price: 240 },
    ecoImpact: "Minimises floral waste by 60%"
  },
  {
    crop: "Marigold",
    wasteType: "Marigold Petals & Leaves",
    reuseMethods: [
      "Natural orange dye – from petals",
      "Marigold oil – anti-inflammatory",
      "Leaf compost – pest-repellent properties"
    ],
    buyProduct: { name: "Marigold Dye Powder (50g)", price: 120 },
    ecoImpact: "Turns 80% of marigold waste into dye"
  },
  {
    crop: "Tulip",
    wasteType: "Tulip Petals & Bulbs",
    reuseMethods: [
      "Tulip petal vinegar – edible flower vinegar",
      "Bulb starch – adhesive base",
      "Petals in potpourri"
    ],
    buyProduct: { name: "Tulip Petal Vinegar (250ml)", price: 280 },
    ecoImpact: "Repurposes 70% of tulip waste"
  },
  {
    crop: "Orchid",
    wasteType: "Orchid Spent Flowers & Roots",
    reuseMethods: [
      "Orchid compost – specialised for orchids",
      "Dried flowers – decorative crafts",
      "Root powder – traditional medicine"
    ],
    buyProduct: { name: "Orchid Compost Mix (2kg)", price: 320 },
    ecoImpact: "Recycles 100% of orchid plant material"
  },
  {
    crop: "Hibiscus",
    wasteType: "Hibiscus Petals & Calyx",
    reuseMethods: [
      "Hibiscus tea – dried calyx",
      "Natural hair dye – red colour",
      "Petals in jams and chutneys"
    ],
    buyProduct: { name: "Hibiscus Tea (25 bags)", price: 150 },
    ecoImpact: "Uses 90% of hibiscus flower"
  },
  {
    crop: "Lotus",
    wasteType: "Lotus Stem & Seed Pods",
    reuseMethods: [
      "Lotus stem curry – popular dish",
      "Dried seed pods – decorative",
      "Stem fibre – textile"
    ],
    buyProduct: { name: "Pickled Lotus Stem (300g)", price: 210 },
    ecoImpact: "Zero-waste sacred flower"
  },
  {
    crop: "Lavender",
    wasteType: "Lavender Stems & Spent Flowers",
    reuseMethods: [
      "Lavender sachets – from dried stems",
      "Lavender hydrosol – byproduct of oil distillation",
      "Stem compost – aromatic soil"
    ],
    buyProduct: { name: "Lavender Sachet (3 pack)", price: 220 },
    ecoImpact: "Utilises 95% of lavender plant"
  },
  {
    crop: "Daisy",
    wasteType: "Daisy Flowers & Leaves",
    reuseMethods: [
      "Daisy tea – mild sedative",
      "Flower vinegar – infused",
      "Leaf poultice – wound healing"
    ],
    buyProduct: { name: "Daisy Flower Vinegar (250ml)", price: 190 },
    ecoImpact: "Reduces daisy waste by 60%"
  },
  {
    crop: "Chrysanthemum",
    wasteType: "Chrysanthemum Petals & Leaves",
    reuseMethods: [
      "Chrysanthemum tea – popular beverage",
      "Natural insecticide – from leaves",
      "Petal garnish – culinary"
    ],
    buyProduct: { name: "Chrysanthemum Tea (20 bags)", price: 180 },
    ecoImpact: "Converts 80% of flowers into tea"
  },
  {
    crop: "Dahlia",
    wasteType: "Dahlia Tubers & Petals",
    reuseMethods: [
      "Dahlia tuber – edible (like jicama)",
      "Petal salad – colourful addition",
      "Tuber starch – thickener"
    ],
    buyProduct: { name: "Dahlia Tuber Chips (150g)", price: 200 },
    ecoImpact: "Edible flower waste reduction"
  },
  {
    crop: "Petunia",
    wasteType: "Petunia Spent Flowers",
    reuseMethods: [
      "Natural dye – purple hues",
      "Flower press – art projects",
      "Compost – quick breakdown"
    ],
    buyProduct: { name: "Petunia Dye Kit", price: 180 },
    ecoImpact: "Repurposes 100% of petunia waste"
  },
  {
    crop: "Magnolia",
    wasteType: "Magnolia Leaves & Petals",
    reuseMethods: [
      "Magnolia leaf mulch – fragrant",
      "Petal oil – perfumery",
      "Bark extract – traditional medicine"
    ],
    buyProduct: { name: "Magnolia Essential Oil (10ml)", price: 420 },
    ecoImpact: "Utilises entire magnolia tree"
  },
  {
    crop: "Bougainvillea",
    wasteType: "Bougainvillea Bracts & Stems",
    reuseMethods: [
      "Natural dye – magenta colour",
      "Stem cuttings – propagate new plants",
      "Bract compost – colourful mulch"
    ],
    buyProduct: { name: "Bougainvillea Dye Powder (50g)", price: 160 },
    ecoImpact: "Turns 90% of bracts into dye"
  },
  {
    crop: "Bluebell",
    wasteType: "Bluebell Flowers & Bulbs",
    reuseMethods: [
      "Bluebell bulb glue – traditional adhesive",
      "Flower vinegar – mild flavour",
      "Bulb starch – bookbinding"
    ],
    buyProduct: { name: "Bluebell Flower Vinegar (250ml)", price: 240 },
    ecoImpact: "Revives traditional uses of bluebells"
  },
  {
    crop: "Carnation",
    wasteType: "Carnation Petals & Stems",
    reuseMethods: [
      "Carnation oil – used in perfumes",
      "Petals in potpourri",
      "Stem fibre – paper making"
    ],
    buyProduct: { name: "Carnation Potpourri (200g)", price: 170 },
    ecoImpact: "Saves 70% of carnation waste"
  },
  {
    crop: "Poppy",
    wasteType: "Poppy Petals & Seed Pods",
    reuseMethods: [
      "Poppy seed – culinary use",
      "Dried pods – floral arrangements",
      "Petal syrup – flavoured syrup"
    ],
    buyProduct: { name: "Poppy Seed Pod Wreath", price: 350 },
    ecoImpact: "Uses 100% of poppy plant"
  },
  {
    crop: "Geranium",
    wasteType: "Geranium Leaves & Spent Flowers",
    reuseMethods: [
      "Geranium essential oil – from leaves",
      "Leaf sachets – insect repellent",
      "Flower vinegar – edible"
    ],
    buyProduct: { name: "Geranium Essential Oil (10ml)", price: 300 },
    ecoImpact: "Converts 80% of geranium waste into oil"
  },

  // ===== HERBS =====
  {
    crop: "Basil",
    wasteType: "Basil Stems & Wilted Leaves",
    reuseMethods: [
      "Basil stem pesto – blend with oil",
      "Infused olive oil – from stems",
      "Dried leaf powder – seasoning"
    ],
    buyProduct: { name: "Basil Infused Oil (250ml)", price: 240 },
    ecoImpact: "Zero-waste herb processing"
  },
  {
    crop: "Mint",
    wasteType: "Mint Stems & Leaves",
    reuseMethods: [
      "Mint tea – dried stems and leaves",
      "Mint syrup – from crushed leaves",
      "Stem compost – aromatic"
    ],
    buyProduct: { name: "Mint Syrup (200ml)", price: 190 },
    ecoImpact: "Uses 100% of mint plant"
  },
  {
    crop: "Coriander",
    wasteType: "Coriander Stems & Roots",
    reuseMethods: [
      "Coriander stem chutney – blend with spices",
      "Root powder – curry base",
      "Stem compost – fast breakdown"
    ],
    buyProduct: { name: "Coriander Root Curry Paste (100g)", price: 150 },
    ecoImpact: "Repurposes 90% of coriander plant"
  },
  {
    crop: "Parsley",
    wasteType: "Parsley Stems",
    reuseMethods: [
      "Parsley stem salt – dehydrated and ground",
      "Stem stock – flavourful broth",
      "Parsley pesto – use stems"
    ],
    buyProduct: { name: "Parsley Stem Salt (100g)", price: 130 },
    ecoImpact: "Reduces herb waste by 40%"
  },
  {
    crop: "Thyme",
    wasteType: "Thyme Stems",
    reuseMethods: [
      "Thyme stem skewers – for grilling",
      "Infused honey – with stems",
      "Stem compost – aromatic"
    ],
    buyProduct: { name: "Thyme Infused Honey (250g)", price: 280 },
    ecoImpact: "Utilises 100% of thyme"
  },
  {
    crop: "Rosemary",
    wasteType: "Rosemary Stems",
    reuseMethods: [
      "Rosemary skewers – flavourful grilling",
      "Stem wreath – decorative",
      "Infused oil – from stems"
    ],
    buyProduct: { name: "Rosemary Skewers (12 pack)", price: 180 },
    ecoImpact: "Zero-waste rosemary"
  },
  {
    crop: "Oregano",
    wasteType: "Oregano Stems",
    reuseMethods: [
      "Oregano stem tea – mild flavour",
      "Infused vinegar",
      "Dried stem powder – seasoning"
    ],
    buyProduct: { name: "Oregano Infused Vinegar (250ml)", price: 200 },
    ecoImpact: "Uses 90% of oregano plant"
  },
  {
    crop: "Sage",
    wasteType: "Sage Stems",
    reuseMethods: [
      "Sage smudge sticks – dried stems",
      "Infused butter – with stems",
      "Stem tea – digestive"
    ],
    buyProduct: { name: "Sage Smudge Stick", price: 160 },
    ecoImpact: "Repurposes 100% of sage"
  },
  {
    crop: "Dill",
    wasteType: "Dill Stems",
    reuseMethods: [
      "Dill pickle brine – use stems",
      "Dill seed – from flower heads",
      "Stem compost"
    ],
    buyProduct: { name: "Dill Pickle Brine Mix", price: 140 },
    ecoImpact: "Saves 50% of dill waste"
  },
  {
    crop: "Lemongrass",
    wasteType: "Lemongrass Leaves & Stalks",
    reuseMethods: [
      "Lemongrass tea – dried leaves",
      "Essential oil – from stalks",
      "Stalk compost"
    ],
    buyProduct: { name: "Lemongrass Essential Oil (10ml)", price: 220 },
    ecoImpact: "Converts 80% of lemongrass to oil"
  },
  {
    crop: "Bay Leaf",
    wasteType: "Bay Leaves (old/damaged)",
    reuseMethods: [
      "Bay leaf powder – ground spice",
      "Infused oil – from crushed leaves",
      "Potpourri"
    ],
    buyProduct: { name: "Bay Leaf Powder (100g)", price: 120 },
    ecoImpact: "Uses 100% of bay harvest"
  },
  {
    crop: "Chives",
    wasteType: "Chive Flowers & Stems",
    reuseMethods: [
      "Chive blossom vinegar – pink colour",
      "Stem salt – flavoured salt",
      "Flower garnish"
    ],
    buyProduct: { name: "Chive Blossom Vinegar (250ml)", price: 210 },
    ecoImpact: "Zero-waste chives"
  },
  {
    crop: "Fennel",
    wasteType: "Fennel Stalks & Fronds",
    reuseMethods: [
      "Fennel stalk – used like celery",
      "Frond pesto – anise flavour",
      "Seed tea – from dried flowers"
    ],
    buyProduct: { name: "Fennel Frond Pesto (120g)", price: 180 },
    ecoImpact: "Utilises 90% of fennel plant"
  },
  {
    crop: "Tarragon",
    wasteType: "Tarragon Stems",
    reuseMethods: [
      "Tarragon vinegar – infused",
      "Stem mustard – flavoured condiment",
      "Dried stem powder"
    ],
    buyProduct: { name: "Tarragon Vinegar (250ml)", price: 230 },
    ecoImpact: "Repurposes 70% of tarragon"
  },
  {
    crop: "Marjoram",
    wasteType: "Marjoram Stems",
    reuseMethods: [
      "Marjoram tea – mild sedative",
      "Infused oil",
      "Stem compost"
    ],
    buyProduct: { name: "Marjoram Infused Oil (250ml)", price: 240 },
    ecoImpact: "Reduces herb waste by 60%"
  },
  {
    crop: "Stevia",
    wasteType: "Stevia Leaves & Stems",
    reuseMethods: [
      "Stevia powder – natural sweetener",
      "Stevia syrup – from leaves",
      "Stem compost"
    ],
    buyProduct: { name: "Stevia Leaf Powder (100g)", price: 280 },
    ecoImpact: "Uses 100% of stevia plant"
  },
  {
    crop: "Ashwagandha",
    wasteType: "Ashwagandha Roots & Leaves",
    reuseMethods: [
      "Ashwagandha powder – from dried roots",
      "Leaf tea – calming",
      "Root compost – medicinal soil"
    ],
    buyProduct: { name: "Ashwagandha Root Powder (200g)", price: 320 },
    ecoImpact: "Converts 80% of plant to supplements"
  },
  {
    crop: "Aloe Vera",
    wasteType: "Aloe Vera Peels",
    reuseMethods: [
      "Aloe vera gel – from inner leaf",
      "Peel compost – rich in nutrients",
      "Peel as fertiliser"
    ],
    buyProduct: { name: "Aloe Vera Gel (250ml)", price: 190 },
    ecoImpact: "Zero-waste aloe processing"
  },
  {
    crop: "Tulsi (Holy Basil)",
    wasteType: "Tulsi Stems & Leaves",
    reuseMethods: [
      "Tulsi tea – dried leaves",
      "Tulsi drops – tincture",
      "Stem compost – sacred"
    ],
    buyProduct: { name: "Tulsi Tea (25 bags)", price: 160 },
    ecoImpact: "Uses 100% of tulsi plant"
  },
  {
    crop: "Fenugreek (Methi)",
    wasteType: "Fenugreek Leaves & Seeds",
    reuseMethods: [
      "Methi leaves – dried for cooking",
      "Fenugreek seed powder – spice",
      "Leaf compost"
    ],
    buyProduct: { name: "Dried Fenugreek Leaves (100g)", price: 130 },
    ecoImpact: "Repurposes 90% of fenugreek"
  },

  // ===== GRAINS =====
  {
    crop: "Rice",
    wasteType: "Rice Husk & Straw",
    reuseMethods: [
      "Rice husk silica – industrial abrasive and filtration material",
      "Rice straw boards – compressed into eco-friendly building boards",
      "Paddy husk charcoal – smokeless fuel with high calorific value"
    ],
    buyProduct: { name: "Rice Husk Grow Bags (Set of 10)", price: 220 },
    ecoImpact: "Prevents field burning of 500kg straw per acre"
  },
  {
    crop: "Wheat",
    wasteType: "Wheat Straw & Bran",
    reuseMethods: [
      "Wheat straw – biodegradable packaging",
      "Wheat bran – animal feed",
      "Straw bales – construction material"
    ],
    buyProduct: { name: "Wheat Straw Drinking Straws (100 pcs)", price: 150 },
    ecoImpact: "Replaces plastic with 100% agricultural waste"
  },
  {
    crop: "Maize (Corn)",
    wasteType: "Corn Cobs & Husks",
    reuseMethods: [
      "Corn cob – biofuel pellets",
      "Corn husk – natural fibre for crafts",
      "Cob charcoal – grilling fuel"
    ],
    buyProduct: { name: "Corn Cob Charcoal (2kg)", price: 190 },
    ecoImpact: "Converts 80% of corn waste into energy"
  },
  {
    crop: "Barley",
    wasteType: "Barley Straw & Husks",
    reuseMethods: [
      "Barley straw – pond algae control",
      "Barley husk – animal bedding",
      "Straw mulch – soil protection"
    ],
    buyProduct: { name: "Barley Straw Pellets (5kg)", price: 280 },
    ecoImpact: "Reduces algae growth naturally"
  },
  {
    crop: "Oats",
    wasteType: "Oat Hulls",
    reuseMethods: [
      "Oat hulls – dietary fibre supplement",
      "Hull biomass – fuel pellets",
      "Hull compost – soil conditioner"
    ],
    buyProduct: { name: "Oat Fibre Powder (500g)", price: 210 },
    ecoImpact: "Utilises 100% of oat grain"
  },
  {
    crop: "Millet",
    wasteType: "Millet Husk",
    reuseMethods: [
      "Millet husk – poultry feed",
      "Husk biochar – soil amendment",
      "Husk as fuel"
    ],
    buyProduct: { name: "Millet Husk Biochar (1kg)", price: 170 },
    ecoImpact: "Turns 60% of millet waste into soil enhancer"
  },
  {
    crop: "Sorghum",
    wasteType: "Sorghum Stalks",
    reuseMethods: [
      "Sorghum syrup – from stalks",
      "Stalk fibre – paper making",
      "Stalk compost"
    ],
    buyProduct: { name: "Sorghum Syrup (500ml)", price: 260 },
    ecoImpact: "Extracts sweetener from 90% of stalk"
  },
  {
    crop: "Quinoa",
    wasteType: "Quinoa Saponins",
    reuseMethods: [
      "Quinoa saponin – natural soap",
      "Husk – biodegradable abrasive",
      "Saponin as biopesticide"
    ],
    buyProduct: { name: "Quinoa Saponin Soap (100g)", price: 240 },
    ecoImpact: "Repurposes 70% of quinoa waste"
  },
  {
    crop: "Rye",
    wasteType: "Rye Straw",
    reuseMethods: [
      "Rye straw – thatching roofs",
      "Straw mulch – garden beds",
      "Straw as animal bedding"
    ],
    buyProduct: { name: "Rye Straw Mulch (5kg)", price: 190 },
    ecoImpact: "Sustainable building material"
  },
  {
    crop: "Buckwheat",
    wasteType: "Buckwheat Hulls",
    reuseMethods: [
      "Buckwheat hull pillows – hypoallergenic",
      "Hull as mulch",
      "Hull biofuel"
    ],
    buyProduct: { name: "Buckwheat Hull Pillow", price: 450 },
    ecoImpact: "Uses 100% of buckwheat harvest"
  },
  {
    crop: "Ragi (Finger Millet)",
    wasteType: "Ragi Husk",
    reuseMethods: [
      "Ragi husk – cattle feed",
      "Husk compost",
      "Husk as fuel"
    ],
    buyProduct: { name: "Ragi Husk Compost (2kg)", price: 120 },
    ecoImpact: "Reduces millet waste by 50%"
  },
  {
    crop: "Foxtail Millet",
    wasteType: "Foxtail Husk",
    reuseMethods: [
      "Husk – poultry feed",
      "Husk biochar",
      "Husk as fuel"
    ],
    buyProduct: { name: "Foxtail Millet Husk (1kg)", price: 100 },
    ecoImpact: "Converts 60% of husk to feed"
  },
  {
    crop: "Pearl Millet (Bajra)",
    wasteType: "Bajra Stalks",
    reuseMethods: [
      "Stalk – thatching",
      "Stalk as cattle fodder",
      "Stalk compost"
    ],
    buyProduct: { name: "Bajra Stalk Bale (10kg)", price: 180 },
    ecoImpact: "Zero-waste millet farming"
  },
  {
    crop: "Brown Rice",
    wasteType: "Rice Bran",
    reuseMethods: [
      "Rice bran oil – from bran",
      "Bran as animal feed",
      "Bran in cosmetics"
    ],
    buyProduct: { name: "Rice Bran Oil (1L)", price: 220 },
    ecoImpact: "Extracts oil from 100% of bran"
  },
  {
    crop: "Wild Rice",
    wasteType: "Wild Rice Hulls",
    reuseMethods: [
      "Hulls – mulch",
      "Hull as biochar",
      "Hull in crafts"
    ],
    buyProduct: { name: "Wild Rice Hull Mulch (2kg)", price: 200 },
    ecoImpact: "Preserves wild rice ecosystems"
  },
  {
    crop: "Amaranth",
    wasteType: "Amaranth Stems & Leaves",
    reuseMethods: [
      "Amaranth leaves – cooked as greens",
      "Stem – fibre",
      "Seed waste – animal feed"
    ],
    buyProduct: { name: "Dried Amaranth Leaves (100g)", price: 140 },
    ecoImpact: "Uses entire amaranth plant"
  },
  {
    crop: "Teff",
    wasteType: "Teff Straw",
    reuseMethods: [
      "Teff straw – animal feed",
      "Straw – building material",
      "Straw compost"
    ],
    buyProduct: { name: "Teff Straw Bale (5kg)", price: 210 },
    ecoImpact: "Ethiopian tradition of zero waste"
  },
  {
    crop: "Triticale",
    wasteType: "Triticale Straw",
    reuseMethods: [
      "Straw – animal bedding",
      "Straw mulch",
      "Straw biofuel"
    ],
    buyProduct: { name: "Triticale Straw Pellets (10kg)", price: 260 },
    ecoImpact: "Hybrid grain waste repurposed"
  },
  {
    crop: "Kodo Millet",
    wasteType: "Kodo Husk",
    reuseMethods: [
      "Husk – poultry feed",
      "Husk compost",
      "Husk as fuel"
    ],
    buyProduct: { name: "Kodo Millet Husk (1kg)", price: 110 },
    ecoImpact: "Sustainable millet processing"
  },
  {
    crop: "Barnyard Millet",
    wasteType: "Barnyard Husk",
    reuseMethods: [
      "Husk – animal feed",
      "Husk biochar",
      "Husk as fuel"
    ],
    buyProduct: { name: "Barnyard Millet Husk (1kg)", price: 120 },
    ecoImpact: "Converts 70% of husk to energy"
  }
];

window.SEED_PRODUCTS = SEED_PRODUCTS;
window.SEED_ARTICLES = SEED_ARTICLES;
window.SEED_WASTE = SEED_WASTE;
