/* Language switch (AR/EN). Arabic is the source text; EN maps it to English. Choice saved in localStorage; the switch reloads the page. */
const LANG=(()=>{try{return localStorage.getItem('bc-lang')==='ar'?'ar':'en'}catch(e){return'en'}})();
const EN={
'القائمة الرئيسية':'Main menu','فتح سلة الطلب':'Open cart','بحث في المنيو':'Search the menu','تبديل الوضع الداكن':'Toggle dark mode','القائمة':'Menu','أبرز المنتجات':'Featured products','إعلانات':'Announcements','ابحث في المنيو…':'Search the menu…','الترتيب':'Sort','سلة الطلب':'Order cart','إغلاق':'Close','الاسم':'Name','رقم الموبايل':'Mobile number','العنوان بالتفصيل':'Full address','ملاحظات على الطلب (اختياري)':'Order notes (optional)','تفاصيل المنتج':'Product details',
'بيليسيمو كوفي: قهوة، مشروبات باردة وساخنة، حلويات وسندوتشات طازجة. شوف المنيو واطلب ديليفري.':'Bellissimo Coffee: coffee, hot and cold drinks, desserts and fresh sandwiches. Browse the menu and order delivery.',
'المنيو الكامل وطلب ديليفري عبر واتساب.':'Full menu and delivery orders via WhatsApp.','Bellissimo Coffee | بيليسيمو كوفي':'Bellissimo Coffee',
'الرئيسية':'Home','الوضع الداكن':'Dark mode','الوضع الفاتح':'Light mode','المتجر':'Shop','المفضلة':'Favorites','تواصل':'Contact','السلة وإرسال الطلب على واتساب':'Cart and send your order on WhatsApp','السلة':'Cart',
'ديليفري لحد باب البيت':'Delivery to your door','لحد باب البيت':'Right to your door','ديليفري':'Delivery','اطلب بسهولة وأرسل الطلب على واتساب':'Order easily and send it on WhatsApp','اطلب بسهولة':'Easy ordering',
'منيو الصيف: أصناف جديدة منعشة':'Summer menu: new refreshing items','منيو الصيف':'Summer menu','أصناف جديدة منعشة':'New refreshing items',
'تسوّق حسب القسم':'Shop by category','اختار قسمك وادخل على المنيو على طول.':'Pick a category and jump straight into the menu.',
'ماتشا، سبايسي صودا، حلويات وسندوتشات طازجة اتضافت لمنيو الصيف.':'Matcha, spicy soda, desserts and fresh sandwiches just joined the summer menu.','شوف منيو الصيف':'See the summer menu','صنف جديد':'new items',
'ابحث، رتّب، وأضف لسلتك.':'Search, sort and add to your cart.','الترتيب الافتراضي':'Default order','الأرخص أولاً':'Price: low to high','الأغلى أولاً':'Price: high to low',
'عالم بيليسيمو':'The world of Bellissimo','قهوة، مشروبات منعشة وحلويات تتاكل بالعين قبل الفم.':'Coffee, refreshing drinks and desserts you eat with your eyes first.',
'قهوة، مشروبات باردة وساخنة، حلويات وسندوتشات طازجة. اطلب ديليفري لحد باب البيت.':'Coffee, hot and cold drinks, desserts and fresh sandwiches. Order delivery to your door.',
'الأقسام':'Categories','جديد الصيف':'New Summer','باردة':'Cold','ساخنة':'Hot','حلويات':'Sweets','سندوتشات ومخبوزات':'Sandwiches & Bakery','الكل':'All','روابط':'Links','اتصل الآن':'Call now','واتساب':'WhatsApp','جميع الحقوق محفوظة.':'All rights reserved.',
'صنف':'items','ج.م':'EGP','عرض السلة':'View cart','طلبك':'Your order','الإجمالي':'Total','أرسل الطلب على واتساب':'Send order on WhatsApp','تفريغ السلة':'Clear cart',
/* app.js */
'جديد':'New','عرض التفاصيل':'View details','إنقاص':'Decrease','زيادة':'Increase','خصم':'off','عرض الكل':'View all','أقسام':'categories','اختار قسم أو ابحث.':'Pick a category or search.','عرض':'Showing','من':'of','مفيش نتائج. جرّب كلمة تانية أو قسم تاني.':'No results. Try another word or category.','عرض المزيد':'Show more','متبقي':'left',
'السلة فاضية. اختار من المتجر وهتظهر هنا.':'Your cart is empty. Pick from the shop and items will show up here.','تمت الإضافة':'Added','تم نسخ الرابط':'Link copied','المكونات':'Ingredients','ملاحظات على الصنف':'Item notes','مثال: من غير سكر':'e.g. no sugar','مشاركة':'Share','أضف للسلة':'Add to cart','إضافة للمفضلة':'Add to favorites','أضف':'Add','للسلة':'to cart','للمفضلة':'to favorites',
'ديليفري لحد باب البيت ':'Delivery to your door ','الطلب بيتأكد على واتساب':'Order is confirmed on WhatsApp','ممكن يعجبك كمان':'You may also like','اكتب اسمك':'Enter your name','اكتب رقم الموبايل':'Enter your mobile number','اكتب العنوان':'Enter your address',
'للأعلى':'Back to top','رجوع':'Back','المنتج التالي':'Next product','المنتج السابق':'Previous product','افتح':'Open','شوف':'See',
/* menu data */
'سندوتشات':'Sandwiches','مشروبات':'Drinks','حلويات مميزة':'Signature Desserts','وافل وبان كيك':'Waffles & Pancakes','كوكيز وتارت وسينابون':'Cookies, Tarts & Cinnabon','كيك':'Cakes','تشيز كيك وبراونيز':'Cheesecakes & Brownies','مخبوزات':'Bakery',
'ساندوتش بيبروني ستاك - جبنة شيدر - صوص أخضر - مع ايس ماتشا كوفي':'Stacked pepperoni sandwich - cheddar - green sauce - with an iced matcha coffee',
'سالمون مدخن ستاك - خس - صوص كريمي - مع مشروب الليمون':'Stacked smoked salmon sandwich - lettuce - creamy sauce - with a lime drink',
'موكا بالشوكولاتة مثلج - كريمة مخفوقة - صوص شوكولاتة - كراميل مقرمش':'Iced chocolate mocha - whipped cream - chocolate sauce - crunchy caramel',
'موس ليمون بجلاسيه لامع - كريمة ليمون كيرد - قاعدة بسكويت - شرائح ليمون':'Lemon mousse with a glossy glaze - lemon curd cream - biscuit base - lemon slices',
'تشيز كيك بطبقة كراميل - قاعدة بسكويت - مع ايس كراميل ماكياتو':'Cheesecake with a caramel layer - biscuit base - with an iced caramel macchiato',
'كوب شوكولاتة بالحليب - حافة شوكولاتة بيضاء - إسبريسو ساخن':'Milk chocolate cup - white chocolate rim - hot espresso',
'رومي مدخن - جبنة شيدر - خس - صوص - عيش بالحبوب':'Smoked turkey - cheddar - lettuce - sauce - multigrain bread',
'جبنة شيدر سايحة - خليط كريمي بالمخلل والأعشاب':'Melted cheddar - creamy pickle and herb mix',
'سالمون مدخن نرويجي - جبنة كريمي سبريد - جرجير - بصل - شبت - ليمون':'Norwegian smoked salmon - cream cheese spread - arugula - onion - dill - lemon',
'فصوص رومي طبيعي بالبابريكا - خس - جبنة شيدر - ميكس صوص':'Natural smoked turkey with paprika - lettuce - cheddar - mixed sauce',
'جبنة كريمي سبريد - جبنة ريكفورد - جبنة شيدر - جبنة بارميزان':'Cream cheese spread - roquefort - cheddar - parmesan',
'روست بيف بقري فريش - جبنة شيدر - جرجير - ميكس صوص':'Fresh beef roast beef - cheddar - arugula - mixed sauce'};
const KEYS=Object.keys(EN).filter(k=>k.length>=4||k==='صنف'||k==='ج.م').sort((a,b)=>b.length-a.length);
const T=s=>LANG==='en'&&EN[s]!==undefined?EN[s]:s;
const TX=s=>{if(LANG!=='en')return s;for(const k of KEYS)if(s.includes(k))s=s.split(k).join(EN[k]);return s};
document.documentElement.lang=LANG;document.documentElement.dir=LANG==='en'?'ltr':'rtl';
if(LANG==='en'){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{if(/[؀-ۿ]/.test(n.nodeValue)&&!n.parentNode.closest('script,style'))n.nodeValue=TX(n.nodeValue)});
 document.querySelectorAll('[aria-label],[placeholder],[title]').forEach(e=>['aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&/[؀-ۿ]/.test(v))e.setAttribute(a,TX(v))}));
 document.querySelectorAll('meta[content]').forEach(m=>{const v=m.getAttribute('content');if(/[؀-ۿ]/.test(v))m.setAttribute('content',TX(v))});
 document.title=TX(document.title);
}
{const sw=document.createElement('button');sw.className='tg lsw';sw.id='langsw';sw.type='button';sw.textContent=LANG==='en'?'عربي':'EN';sw.setAttribute('aria-label',LANG==='en'?'التبديل إلى العربية':'Switch to English');
 sw.onclick=()=>{try{localStorage.setItem('bc-lang',LANG==='en'?'ar':'en');sessionStorage.setItem('bc-y',scrollY)}catch(e){}location.reload()};
 const ml=document.querySelector('.mn-lang');if(ml){ml.querySelector('span').textContent=LANG==='en'?'العربية':'English';ml.setAttribute('aria-label',sw.getAttribute('aria-label'));ml.onclick=sw.onclick}
 const a=document.querySelector('.acts'),th=a&&a.querySelector('[data-theme-toggle]');if(a)a.insertBefore(sw,th);
 try{const y=sessionStorage.getItem('bc-y');if(y){sessionStorage.removeItem('bc-y');addEventListener('load',()=>scrollTo(0,+y))}}catch(e){}}
