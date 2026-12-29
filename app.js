"use strict";
const byId = id => document.getElementById(id);
const money = value => '$' + Number(value).toFixed(2);
const sizes = (a,b,c) => [['10 oz',a],['12 oz',b],['16 oz',c]];
const fixed = (name,desc,price,label='Regular',choice=null,alcohol=false) => ({name,desc,options:[[label,price]],choice,alcohol});
const drink = (name,desc,a,b,c) => ({name,desc,options:sizes(a,b,c),choice:{label:'Temperature',values:['Hot','Iced']}});
const alcoholic = (name,desc,price,label='Regular') => fixed(name,desc,price,label,null,true);
const flavor = (label,values) => ({label,values});
const MENU = [
{label:'Coffee & espresso',key:'coffee',items:[
{name:'Drip Coffee',desc:'Coffee roasted fresh daily.',options:sizes(1.50,1.75,1.95)},
drink('Café Mocha','Dark or white chocolate.',5,5.5,6),
drink('Café Latte','Espresso, steamed milk and froth.',4.25,4.75,5.25),
drink('Café Breve','Espresso, steamed half & half and froth.',5,5.5,6),
drink('Cappuccino','Espresso, half froth and half steamed milk.',4.25,4.75,5.25),
drink('Mocha','Espresso with chocolate and steamed milk.',5,5.5,6),
drink('Caramel Macchiato','Espresso with vanilla, milk and caramel drizzle.',5.25,5.75,6.25),
drink('White Chocolate Mocha','Espresso with white chocolate and steamed milk.',5.25,5.75,6.25),
drink('Chai Latte','Spiced chai with steamed milk.',4.75,5.25,5.75),
fixed('Extra Espresso Shot','Add an extra boost.',.75,'Shot'),
fixed('Add a Flavor','Customize your coffee.',1,'Add-on',flavor('Flavor',['Caramel','Vanilla','Hazelnut','Mocha','White Chocolate','Irish Cream','Coconut']))
]},
{label:'Frappes, tea & more',key:'beverages',items:[
{name:'Frappe',desc:'Blended and creamy.',options:[['12 oz',5],['16 oz',5.75]],choice:flavor('Flavor',['Mocha','Caramel','Vanilla'])},
{name:'Tea',desc:'Ask your barista about our selection.',options:sizes(2,2.5,3)},
fixed('Hot Chocolate','Rich, creamy and delicious.',2.75),
fixed('Refresher','Choose your flavor; ask about today’s selection.',3.25),
fixed('Bottled Water','Cold bottled water.',1,'Bottle')
]},
{label:'Breakfast',key:'breakfast',items:[
fixed('Breakfast Platter','Eggs, grits, two sausage patties and toast.',5.75,'Platter'),
fixed('Eggs','Breakfast side.',1.50),
fixed('Grits','Warm and satisfying.',1.50),
fixed('Sausage Patties','Breakfast favorite.',1.75,'Each'),
fixed('Toast','Wheat or white.',1.25,'Order',flavor('Bread',['Wheat','White'])),
fixed('Oatmeal','Choose your flavor.',1.50,'Bowl',flavor('Flavor',['Maple & Cinnamon','Peaches & Cream','Regular'])),
fixed('French Toast Sticks','Four golden French toast sticks.',4.50,'4 pieces')
]},
{label:'Wings & meals',key:'wings',items:[
{name:'Just Wings',desc:'Air-fried wings. Dipping sauces: Ranch, Honey Mustard or BBQ.',options:[['6 pieces',8],['8 pieces',10],['10 pieces',12]],choice:flavor('Wing flavor',['Hot','Oven Roasted','Garlic Parm']),sauce:true},
{name:'Wings Meal',desc:'Wings, fries and a 12 oz drink.',options:[['6 pieces',12],['8 pieces',15],['10 pieces',18]],choice:flavor('Wing flavor',['Hot','Oven Roasted','Garlic Parm']),sauce:true},
fixed('Extra Dipping Sauce','Ranch, honey mustard or BBQ.',.50,'Add-on',flavor('Sauce',['Ranch','Honey Mustard','BBQ'])),
fixed('Just Chicken Tenders','Three chicken tenders.',6,'3 pieces'),
fixed('Chicken Tenders Meal','Chicken tenders, fries and a 12 oz drink.',11,'Meal'),
fixed('Chicken Tenders & Waffles','Served with a 12 oz drink.',12,'Meal')
]},
{label:'Pizza & snacks',key:'snacks',items:[
fixed('Whole Pizza','Pick your favorite toppings.',9,'Whole pizza',flavor('Flavor',['Pepperoni','Cheese','Sausage','Sausage & Pepperoni','Supreme'])),
fixed('Nachos','Classic cheese nachos.',3.50),
fixed('Add Jalapeños','Add to your nachos.',1,'Add-on'),
fixed('French Fries','Side order.',3,'Side'),
fixed('Egg Rolls','Two egg rolls.',4,'2 pieces')
]},
{label:'Cocktails',key:'cocktails',items:[
alcoholic('Grandad (Long Island)','Our house Long Island.',12),
alcoholic('Old Fashioned','Bourbon, bitters, sugar and orange.',12),
alcoholic('Pineapple Margarita','Pineapple, tequila, triple sec and lime.',9),
alcoholic('Classic Margarita','Tequila, triple sec and fresh lime.',8),
alcoholic('Tequila & Pineapple Juice','Tequila blended with pineapple.',9),
alcoholic('Amaretto Sour','Amaretto, sour mix and a splash of sweetness.',9),
alcoholic('C2C','Our signature cocktail.',11),
alcoholic('Strawberry Margarita','Strawberries, tequila, triple sec and lime.',9),
alcoholic('French 75','Gin, lemon juice, simple syrup and sparkling wine.',11),
alcoholic('Lemon Drop','Citrus vodka, lemon and a touch of sweetness.',10),
alcoholic('Vodka Soda','Crisp, clean and refreshing.',9),
alcoholic('Tequila Soda','Tequila, soda water and lime.',9),
alcoholic('Simple Henny','Hennessy and your choice of mixer.',9)
]},
{label:'Signature coffees',key:'signature',items:[
alcoholic('Cup of: XO','Espresso, Irish cream, caramel and whiskey.',13),
alcoholic('The 2-4-1','RumChata, caramel and Crown Royal.',13),
alcoholic('Mocha Martini','Espresso, mocha, Irish cream and vodka.',13),
alcoholic('Coffee Old Fashioned','Whiskey, coffee and simple syrup.',13),
alcoholic('Irish Coffee','Jameson and coffee with a touch of cream.',13),
alcoholic('Cinnamon Toast Crunch','RumChata, vanilla and cinnamon whiskey.',13),
alcoholic('Peanut Butter Cup','Frangelico and chocolate vodka.',13)
]},
{label:'Beer & wine',key:'beer-wine',items:[
alcoholic('Michelob Ultra','Beer.',4.50,'Bottle'),
alcoholic('Bud Light','Beer.',4.50,'Bottle'),
{name:'Budweiser',desc:'Beer. Call for current price.',options:[],alcohol:true},
alcoholic('Corona','Beer.',5.50,'Bottle'),
...['Chardonnay','Moscato','White Zinfandel','Cabernet Sauvignon','Merlot','Red Sangria','White Sangria'].map(name=>alcoholic(name,'Wine.',7,'Glass'))
]}
];
let active = 'coffee', query = '', cart = [], pending = null;
const el = (tag,cls,text) => {const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
const action = (text,cls,handler) => {const node=el('button',cls,text);node.type='button';node.addEventListener('click',handler);return node;};
const select = (label,values) => {const wrapper=el('label','choice-label',label);const input=el('select');values.forEach(value=>{const opt=el('option','',value);opt.value=value;input.append(opt)});wrapper.append(input);return {wrapper,input};};
function renderTabs(){
  const tabs=byId('menuTabs');tabs.replaceChildren();
  MENU.forEach(group=>{const btn=action(group.label,'tab',()=>{active=group.key;query='';byId('menuSearch').value='';renderTabs();renderMenu();});btn.setAttribute('aria-pressed',String(group.key===active&&!query));tabs.append(btn)});
}
function renderMenu(){
  const grid=byId('menuGrid');grid.replaceChildren();
  const group=MENU.find(x=>x.key===active);
  const results=query ? MENU.flatMap(g=>g.items).filter(item=>[item.name,item.desc,item.choice?.values?.join(' ')].join(' ').toLowerCase().includes(query)) : group.items;
  byId('categoryTitle').textContent=query ? 'Search results' : group.label;
  if(!results.length){grid.append(el('p','no-results','No matching items. Try a different search.'));return;}
  results.forEach(item=>{
    const card=el('article','menu-card'+(item.alcohol?' alcohol':''));
    const top=el('div','item-top'), price=el('span','item-price',item.options.length?money(item.options[0][1]):'Call for price');
    top.append(el('h3','',item.name),price);card.append(top,el('p','item-desc',item.desc));
    let idx=0;const choices=[];
    if(item.options.length>1){
      const opts=el('div','options');
      item.options.forEach((option,i)=>{const button=action(option[0]+' · '+money(option[1]),'option',()=>{idx=i;opts.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));price.textContent=money(option[1]);});button.setAttribute('aria-pressed',String(i===0));opts.append(button)});
      card.append(opts);
    }else if(item.options.length && !['Regular','Order'].includes(item.options[0][0])){card.append(el('p','item-desc',item.options[0][0]));}
    if(item.choice){const s=select(item.choice.label,item.choice.values);card.append(s.wrapper);choices.push(s.input);}
    if(item.sauce){const s=select('Dipping sauce',['Ranch','Honey Mustard','BBQ','No sauce']);card.append(s.wrapper);choices.push(s.input);}
    const bottom=el('div','card-bottom');bottom.append(el('small','',item.alcohol?'21+ ID REQUIRED':''));
    if(!item.options.length){const call=el('a','add-btn','Call to order');call.href='tel:+16012725044';bottom.append(call);}
    else bottom.append(action('+ Add to list','add-btn',()=>{const option=item.options[idx];const details=[option[0],...choices.map(c=>c.value)].filter(Boolean).join(' · ');const orderAction=()=>addItem(item.name,details,option[1]);if(item.alcohol){pending=orderAction;byId('ageDialog').showModal();}else{orderAction();}}));
    card.append(bottom);grid.append(card);
  });
}
function addItem(name,detail,price){const key=name+'|'+detail;const found=cart.find(x=>x.key===key);if(found)found.qty++;else cart.push({key,name,detail,price,qty:1});renderCart();const b=byId('floatingCart');b.setAttribute('aria-label', 'Review order list, '+cart.reduce((a,x)=>a+x.qty,0)+' items');byId('orderDialog').showModal();}
function renderCart(){
  const items=byId('cartItems');items.replaceChildren();
  cart.forEach(item=>{
    const row=el('div','cart-item'),info=el('div'),qty=el('div','qty');
    info.append(el('strong','',item.name),el('small','',item.detail+' — '+money(item.price)));
    const less=action('−','',()=>{item.qty--;if(item.qty===0)cart=cart.filter(x=>x!==item);renderCart();});
    const more=action('+','',()=>{item.qty++;renderCart();});
    less.setAttribute('aria-label','Remove one '+item.name);more.setAttribute('aria-label','Add one '+item.name);
    qty.append(less,el('span','',String(item.qty)),more);row.append(info,qty);items.append(row);
  });
  byId('emptyCart').hidden=cart.length>0;byId('cartCount').textContent=cart.reduce((a,x)=>a+x.qty,0);byId('subtotal').textContent=money(cart.reduce((a,x)=>a+x.qty*x.price,0));byId('copyOrderBtn').disabled=!cart.length;byId('copyStatus').textContent='';
}
byId('menuSearch').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderTabs();renderMenu();});
document.querySelectorAll('[data-open-order]').forEach(b=>b.addEventListener('click',()=>{renderCart();byId('orderDialog').showModal();}));
document.querySelectorAll('[data-close-order]').forEach(b=>b.addEventListener('click',()=>byId('orderDialog').close()));
byId('confirmAge').addEventListener('click',()=>{byId('ageDialog').close();const fn=pending;pending=null;if(fn)fn();});
byId('cancelAge').addEventListener('click',()=>{pending=null;byId('ageDialog').close();});
byId('ageDialog').addEventListener('cancel',()=>{pending=null;});
byId('copyOrderBtn').addEventListener('click',async()=>{
  const total=cart.reduce((a,x)=>a+x.qty*x.price,0);
  const summary=['Coffee ta Cocktails — call-in order list',...cart.map(x=>x.qty+' × '+x.name+' ('+x.detail+') — '+money(x.qty*x.price)),'Estimated total: '+money(total),'Call 601.272.5044 to confirm and pay. Not yet submitted.'].join('\n');
  try{await navigator.clipboard.writeText(summary);byId('copyStatus').textContent='Order list copied. Call 601.272.5044 to place your order.';}
  catch{byId('copyStatus').textContent='Unable to copy automatically. Please keep the list open while calling.';}
});
const toggle=byId('mobileToggle'),nav=byId('siteNav');
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
const cfg=window.C2C_CONFIG||{};
if(cfg.eventExpiresAt && Date.now()>=Date.parse(cfg.eventExpiresAt)){['eventBanner','new-year','eventNav','holidayHours'].forEach(id=>byId(id).hidden=true);}
byId('year').textContent=String(new Date().getFullYear());
renderTabs();renderMenu();renderCart();
