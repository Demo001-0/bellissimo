/* Menu data. Format: Name|price (or price1/price2)|optional description. Lines starting with # are sub-headings. */
const SAND=`#سندوتشات
Smoked Salmon|210|سالمون مدخن نرويجي - جبنة كريمي سبريد - جرجير - بصل - شبت - ليمون
Smoked Turkey Lobes|150|فصوص رومي طبيعي بالبابريكا - خس - جبنة شيدر - ميكس صوص
Mix Cheese|190|جبنة كريمي سبريد - جبنة ريكفورد - جبنة شيدر - جبنة بارميزان
Smoked Roast Beef|165|روست بيف بقري فريش - جبنة شيدر - جرجير - ميكس صوص`;
const M={
summer:`#مشروبات
Matcha Brown Sugar|130
Matcha Coconut|130
Matcha Taro|130
Matcha Passion Mango|130
Iced Strawberry Matcha|130
Lychee Spicy Soda|105
Mango Orange Spicy Soda|105
Chocolate Coconut Espresso|110
Coffee Chocolate Orange Frappé|115
Coffee Chocolate Cinnamon Frappé|115
Iced Chocolate Mocha Delight|125|موكا بالشوكولاتة مثلج - كريمة مخفوقة - صوص شوكولاتة - كراميل مقرمش
#حلويات
Cheese Cake Lemon|125
Oreo Cookie Cream|100
Pistachio Lava Cake|130
Lemon Mousse Dome|130|موس ليمون بجلاسيه لامع - كريمة ليمون كيرد - قاعدة بسكويت - شرائح ليمون
`+SAND,
cold:`Iced Caramel Macchiato|125
Mixed Berries Yogurt|130
Peach Yogurt|130
Red Berries Digestive|120
Salted Caramel Digestive|120
Raspberry Iced Tea|120
Peach Iced Tea|120
Mango Smoothie|105
Strawberry Smoothie|105
Peach Smoothie|105
Lemon Smoothie|105
Raspberry Smoothie|105
Peach Mint Lemon Smoothie|115
Juices|85
Chocolate Truffle|120
Mocha Original|125
Oreo Mocha Original|130
French Vanilla|105
Latte Freeze|120
Coffee Toffee|130
Chaillatte|105
Ice White Mocha|120
Chocolate Cookies|125
Hazelnut Cream|125
Chocolate Snickers|125
Iced Espresso|95
Iced Latte|105
Iced Mocha|120
Iced Americano|95
Iced Chocolate Mint|115
Coffee and Caramel Cheesecake|165|تشيز كيك بطبقة كراميل - قاعدة بسكويت - مع ايس كراميل ماكياتو`,
hot:`Turkish Coffee|55/65
French Coffee|65/75
Hazelnut Coffee|65/75
Tea|45
French Press Tea|90
Hot Chocolate|100/115
Cream Hot Chocolate|110/120
Hazelnut Hot Chocolate|110/120
Mochachino|130
Chocolate Coffee Cup|140|كوب شوكولاتة بالحليب - حافة شوكولاتة بيضاء - إسبريسو ساخن
White Chocolate|100/115
Cream White Chocolate|110/120
Hot Caramel|90/100
Cream Hot Caramel|100/115
Hazelnut Hot Caramel|100/120
White Mocha|115/125
Caramel Macchiato|115/125
Espresso|60/70
Espresso Macchiato|60/70
Espresso Con Panna|65/75
Espresso Affogato|80/90
Pour Over Coffee|125
French Press Coffee|95
Corto Coffee|85
Corto Chocolate|95
Corto Cookies|95
Flat White|105/120
Latte|95/105
Latte Pistachio|125
Pumpkin Spice Latte|125
Cappuccino|95/105
Mocha|115/125
Mocha Caramel or Hazelnut|115/125`,
sweets:`#حلويات مميزة
Strawberry Trifle|130
Kunafa Cream Bowl|130
Pistachio Baklava|130
Pistachio Kunafa|130
#وافل وبان كيك
Waffle|120
Waffle Nuts|130
Waffle Flutes|130
Waffle Ice Cream|135
Waffle Lotus|135
Mini Pancakes Nutella|105
Mini Pancakes Lotus|110
Mini Pancakes Pistachio|120
#كوكيز وتارت وسينابون
Chocolate Cookies|90
Double Chocolate Cookies|90
Chauvin Cookies|75
Lemon Tart|105
Snickers Tart|95
Apple Pie Tart|95
Caramel Banana Pecan|125
Cinnamon Roll|115
Cinnamon Roll Caramel|125
Cinnamon Roll Chocolate|125
Cinnamon Roll Lotus|135
#كيك
Red Velvet Cake|120
Carrot Cake|120
Honey Cake|105
Mocha Cake|100
Molten Cake|155
Chocolate Fudge|130
Nutella Cake|105
Lazy Cake|120
Lazy Cake Lotus|135
Ferrero Rocher Cake|135
#تشيز كيك وبراونيز
Blueberry Cheesecake|130
Almond Cheesecake|125
Lotus Cheesecake|155
Pistachio Cake|155
Oreo Cheesecake|120
Brownies Lotus|120`,
bites:SAND+`
Smoked Turkey Sandwich|130
Smoked Turkey Sandwich Brown|130|رومي مدخن - جبنة شيدر - خس - صوص - عيش بالحبوب
Pepperoni Sandwich|120
Pepperoni Sandwich Brown|120
Pepperoni Combo|250|ساندوتش بيبروني ستاك - جبنة شيدر - صوص أخضر - مع ايس ماتشا كوفي
Smoked Salmon Combo|315|سالمون مدخن ستاك - خس - صوص كريمي - مع مشروب الليمون
Double Cheese Sandwich|120|جبنة شيدر سايحة - خليط كريمي بالمخلل والأعشاب
Bagel Smoked Turkey|105
Bagel Pastirma Brown|105
#مخبوزات
Romy Croissant|75
Thyme Croissant|75
Double Chocolate Muffin|80
Vanilla Muffin|75
Blueberry Muffin|75`};
/* Hero slider: 3 featured products. w=giant word, bg=flat backdrop, ph=photo, box=[x,y,w,h] of the arch (1440x900 frame), pc=7 floating crops (see CR). */
const HERO=[{n:'Iced Americano',w:'Americano',bg:'#C99A6B',ph:'americano',box:[549,183,345,529],pc:['a2','a1','a2','a1','a2','a1','a1']},
{n:'Iced Latte',w:'Latte',bg:'#D8B894',ph:'latte',box:[548,184,345,528],pc:['l2','l1','l2','l1','l2','l1','l1']},
{n:'Red Berries Digestive',w:'Berries',bg:'#DDA3B4',ph:'redberry',box:[547,85,345,627],pc:['r1','r2','r3','r4','r1','r3','r2']},
{n:'Salted Caramel Digestive',w:'Caramel',bg:'#E0AE74',ph:'caramel',box:[551,114,345,598],pc:['c1','c2','c3','c4','c1','c3','c2']},
{n:'Pistachio Lava Cake',w:'Pistachio',sc:'lava cake',bg:'#CDB577',ph:'pistachio',box:[484,-455,471,1261],pc:[]},
{n:'Iced Strawberry Matcha',w:'Matcha',sc:'iced strawberry',scc:'#a3284f',scp:[['dm',345,452,112,-9],['mb',562,428,58,-9]],bg:'#B7C98E',ph:'strawberrymatcha',box:[510,197,420,515],pc:[]},
{n:'Pumpkin Spice Latte',w:'Pumpkin',sc:'spice latte',scc:'#8a3416',scp:[['dm',305,462,106,-9],['mb',720,792,66,-6]],bg:'#E8A15B',ph:'pumpkin',box:[490,268,460,442],pc:[]}];
/* crops: [photo, x, y, size] in the photo's own pixels (see PW in hero.js) */
const CR={a1:['americano',250,30,300],a2:['americano',250,420,300],a3:['americano',250,780,300],
l1:['latte',250,40,300],l2:['latte',250,460,300],l3:['latte',250,800,300],
r1:['redberry',220,60,360],r2:['redberry',470,0,260],r3:['redberry',200,560,400],r4:['redberry',250,860,300],
c1:['caramel',190,50,380],c2:['caramel',490,0,270],c3:['caramel',210,560,380],c4:['caramel',230,860,300]};


/* Cut-out sheets for the pieces floating around a product (Americano, Red Berries and Caramel for now).
   assets/sheets/<ph>.webp is 2048x2048, transparent, 2x2 grid: Latte: 1 = milk jug, 2 = ice cubes, 3 = coffee foam bowl, 4 = beans bag + ground coffee, 5 = coffee bean. Americano: item 1 = ice cube, 2 = coffee bean (no orange). Red Berries: 1 = biscuit, 2 = berry jam, 3 = pink berry mousse. Caramel: 1 = pecans, 2 = caramel, 3 = biscuit (item 0 = the cup, kept as hero-<ph>.png).
   SHEET[ph][item] = [x,y,w,h,zoom] box inside the sheet. Products without an entry keep the old round crops (CR). */
const SHEET={"americano":{"1":[1216,282,640,459,0.97],"2":[42,1121,940,831,0.97]},"redberry":{"1":[1186,164,700,695,0.97],"2":[112,1305,800,462,0.97],"3":[1136,1317,800,437,0.97]},"caramel":{"1":[1156,293,760,438,0.97],"2":[112,1268,800,536,0.97],"3":[1187,1186,698,700,0.97]},"latte":{"1":[184,176,315,330,0.97],"2":[763,206,520,271,0.97],"3":[1490,197,430,288,0.97],"4":[41,844,600,359,0.97],"5":[838,860,370,327,0.97]},"pistachio":{"1":[328,419,368,186,0.97],"2":[1472,440,128,144,0.97],"3":[395,1463,234,146,0.97],"4":[1441,1450,190,172,0.97]},"strawberrymatcha":{"1":[112,1305,800,462,0.97],"2":[1136,1317,800,437,0.97]},"pumpkin":{"1":[60,60,454,358,0.97],"2":[700,60,554,118,0.97],"3":[60,700,281,144,0.97]}};

/* Discounts (optional). Old price per size, same order as the prices in the menu above.
   Example: 'Waffle':[150]  ->  card shows old price struck through + an automatic "-20%" badge. Empty = no discounts. */
const WAS={};

/* Product card photos (shop cards only; the hero has its own images).
   Key = product name exactly as in the menu above. src = image path. bg = optional backdrop colour behind a cut-out photo.
   Products NOT listed here show an empty placeholder image on their card.
   To add a photo: drop it in assets/menu/ and add a line, e.g.  'Lychee Spicy Soda':{src:'assets/menu/lychee.jpg'}  */
const PHOTO={
'Smoked Turkey Sandwich Brown':{src:'assets/menu/turkey-brown-sandwich.webp',bg:'linear-gradient(165deg,#f3e0c2,#d9ae78)'},
'Double Cheese Sandwich':{src:'assets/menu/double-cheese-sandwich.webp',bg:'linear-gradient(165deg,#fcebbd,#efc364)'},
'Iced Strawberry Matcha':{src:'assets/menu/iced-strawberry-matcha.webp',bg:'linear-gradient(165deg,#e4edc9,#b7c98e)'},
'Pumpkin Spice Latte':{src:'assets/products/hero-pumpkin.png',bg:'linear-gradient(165deg,#f4cfa2,#E8A15B)'},
'Pepperoni Combo':{src:'assets/menu/pepperoni-combo.webp',bg:'linear-gradient(165deg,#f6dcc0,#e9b27c)'},
'Smoked Salmon Combo':{src:'assets/menu/salmon-combo.webp',bg:'linear-gradient(165deg,#fbe3cf,#f0b38a)'},
'Latte':{src:'assets/menu/latte-art-cup.webp',bg:'linear-gradient(165deg,#f6e6d0,#dcb68c)'},
'Cream Hot Chocolate':{src:'assets/menu/cream-hot-chocolate.webp',bg:'linear-gradient(165deg,#efd9c4,#c99a76)'},
'Strawberry Trifle':{src:'assets/menu/strawberry-trifle.webp',bg:'linear-gradient(165deg,#fbdde3,#eba3b2)'},
'Kunafa Cream Bowl':{src:'assets/menu/kunafa-cream-bowl.webp',bg:'linear-gradient(165deg,#fbe6c4,#f0b866)'},
'Pistachio Baklava':{src:'assets/menu/pistachio-baklava.webp',bg:'linear-gradient(165deg,#f6e8cf,#dcc08e)'},
'Pistachio Kunafa':{src:'assets/menu/pistachio-kunafa.webp',bg:'linear-gradient(165deg,#e9efcf,#b9cc88)'},
'Lemon Mousse Dome':{src:'assets/menu/lemon-mousse-dome.webp',bg:'linear-gradient(165deg,#fff6c9,#f6dc5e)'},
'Iced Chocolate Mocha Delight':{src:'assets/menu/iced-chocolate-mocha.webp',bg:'linear-gradient(165deg,#ead3bf,#b98a68)'},
'Chocolate Coffee Cup':{src:'assets/menu/chocolate-coffee-cup.webp',bg:'linear-gradient(165deg,#f3e3cf,#d3a883)'},
'Coffee and Caramel Cheesecake':{src:'assets/menu/coffee-caramel-cheesecake.webp',bg:'linear-gradient(165deg,#f8e5c8,#e3ad6c)'}
};


/* v8.25 — product DETAILS photo. Used by the full-screen product page (not the cards).
   Order: PHOTO[name] (above) -> DPHOTO[name] (below) -> empty placeholder.
   To add a photo: drop it in assets/menu/ and add a line:  'Product name':{src:'assets/menu/x.jpg',bg:'optional backdrop',fit:'contain|cover'} */
const DPHOTO={
'Iced Americano':{src:'assets/products/americano.jpg',fit:'contain',bg:'#100b08'},
'Iced Latte':{src:'assets/products/latte.jpg',fit:'contain',bg:'#100b08'},
'Red Berries Digestive':{src:'assets/products/redberry.jpg',fit:'contain',bg:'#100b08'},
'Salted Caramel Digestive':{src:'assets/products/caramel.jpg',fit:'contain',bg:'#100b08'},
'Pistachio Lava Cake':{src:'assets/menu/pistachio-lava-cake-detail.webp',fit:'contain',bg:'linear-gradient(165deg,#e3ecc6,#a9bd7c)'}
};

/* v8.27 — product photos on the shop CARDS (homepage rows + shop grid). Cards read PHOTO first, then CPHOTO below.
   The details page is NOT affected (it still uses PHOTO -> DPHOTO). bg = the product's own hero colour behind the cut-out.
   To add a card photo: drop it in assets/menu/ and add  'Product name':{src:'assets/menu/x.webp',bg:'optional backdrop'}  */
const CPHOTO={
'Iced Americano':{src:'assets/products/hero-americano.png',bg:'linear-gradient(165deg,#dcb88e,#C99A6B)'},
'Iced Latte':{src:'assets/products/hero-latte.png',bg:'linear-gradient(165deg,#ecd5b9,#D8B894)'},
'Red Berries Digestive':{src:'assets/products/hero-redberry.png',bg:'linear-gradient(165deg,#f0c4d1,#DDA3B4)'},
'Salted Caramel Digestive':{src:'assets/products/hero-caramel.png',bg:'linear-gradient(165deg,#f0c897,#E0AE74)'},
'Pistachio Lava Cake':{src:'assets/menu/pistachio-lava-cake-detail.webp',bg:'linear-gradient(165deg,#e3ecc6,#a9bd7c)'}
};
