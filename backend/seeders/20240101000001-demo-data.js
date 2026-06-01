'use strict';
const bcrypt = require('bcryptjs');

// All IDs are proper UUID v4 format (36 chars: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
const IDS = {
  admin: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  reviews: [
    'b1000001-0000-0000-0000-000000000001',
    'b1000001-0000-0000-0000-000000000002',
    'b1000001-0000-0000-0000-000000000003',
    'b1000001-0000-0000-0000-000000000004',
    'b1000001-0000-0000-0000-000000000005',
  ],
  // Pizzas
  'pi-001':'c0000001-0000-0000-0000-000000000001',
  'pi-002':'c0000001-0000-0000-0000-000000000002',
  'pi-003':'c0000001-0000-0000-0000-000000000003',
  'pi-004':'c0000001-0000-0000-0000-000000000004',
  'pi-005':'c0000001-0000-0000-0000-000000000005',
  'pi-006':'c0000001-0000-0000-0000-000000000006',
  'pi-007':'c0000001-0000-0000-0000-000000000007',
  'pi-008':'c0000001-0000-0000-0000-000000000008',
  'pi-009':'c0000001-0000-0000-0000-000000000009',
  'pi-010':'c0000001-0000-0000-0000-000000000010',
  'pi-011':'c0000001-0000-0000-0000-000000000011',
  'pi-012':'c0000001-0000-0000-0000-000000000012',
  'pi-013':'c0000001-0000-0000-0000-000000000013',
  'pi-014':'c0000001-0000-0000-0000-000000000014',
  'pi-015':'c0000001-0000-0000-0000-000000000015',
  // Sous-Marins
  'sm-001':'c0000002-0000-0000-0000-000000000001',
  'sm-002':'c0000002-0000-0000-0000-000000000002',
  'sm-003':'c0000002-0000-0000-0000-000000000003',
  'sm-004':'c0000002-0000-0000-0000-000000000004',
  'sm-005':'c0000002-0000-0000-0000-000000000005',
  'sm-006':'c0000002-0000-0000-0000-000000000006',
  'sm-007':'c0000002-0000-0000-0000-000000000007',
  'sm-008':'c0000002-0000-0000-0000-000000000008',
  'sm-009':'c0000002-0000-0000-0000-000000000009',
  'sm-010':'c0000002-0000-0000-0000-000000000010',
  // Italian
  'it-001':'c0000003-0000-0000-0000-000000000001',
  'it-002':'c0000003-0000-0000-0000-000000000002',
  'it-003':'c0000003-0000-0000-0000-000000000003',
  'it-004':'c0000003-0000-0000-0000-000000000004',
  'it-005':'c0000003-0000-0000-0000-000000000005',
  'it-006':'c0000003-0000-0000-0000-000000000006',
  'it-007':'c0000003-0000-0000-0000-000000000007',
  'it-008':'c0000003-0000-0000-0000-000000000008',
  'it-009':'c0000003-0000-0000-0000-000000000009',
  // Burgers
  'bu-001':'c0000004-0000-0000-0000-000000000001',
  'bu-002':'c0000004-0000-0000-0000-000000000002',
  'bu-003':'c0000004-0000-0000-0000-000000000003',
  'bu-004':'c0000004-0000-0000-0000-000000000004',
  'bu-005':'c0000004-0000-0000-0000-000000000005',
  'bu-006':'c0000004-0000-0000-0000-000000000006',
  'bu-007':'c0000004-0000-0000-0000-000000000007',
  // Poutines
  'po-001':'c0000005-0000-0000-0000-000000000001',
  'po-002':'c0000005-0000-0000-0000-000000000002',
  'po-003':'c0000005-0000-0000-0000-000000000003',
  'po-004':'c0000005-0000-0000-0000-000000000004',
  'po-005':'c0000005-0000-0000-0000-000000000005',
  'po-006':'c0000005-0000-0000-0000-000000000006',
  'po-007':'c0000005-0000-0000-0000-000000000007',
  'po-008':'c0000005-0000-0000-0000-000000000008',
  // Fried Chicken
  'fc-001':'c0000006-0000-0000-0000-000000000001',
  'fc-002':'c0000006-0000-0000-0000-000000000002',
  'fc-003':'c0000006-0000-0000-0000-000000000003',
  'fc-004':'c0000006-0000-0000-0000-000000000004',
  'fc-005':'c0000006-0000-0000-0000-000000000005',
  'fc-006':'c0000006-0000-0000-0000-000000000006',
  'fc-007':'c0000006-0000-0000-0000-000000000007',
  'fc-008':'c0000006-0000-0000-0000-000000000008',
  // Salads
  'sa-001':'c0000007-0000-0000-0000-000000000001',
  'sa-002':'c0000007-0000-0000-0000-000000000002',
  'sa-003':'c0000007-0000-0000-0000-000000000003',
  'sa-004':'c0000007-0000-0000-0000-000000000004',
  // Club Sandwiches
  'cs-001':'c0000008-0000-0000-0000-000000000001',
  'cs-002':'c0000008-0000-0000-0000-000000000002',
  'cs-003':'c0000008-0000-0000-0000-000000000003',
  'cs-004':'c0000008-0000-0000-0000-000000000004',
  // Snacks
  'sn-001':'c0000009-0000-0000-0000-000000000001',
  'sn-002':'c0000009-0000-0000-0000-000000000002',
  'sn-003':'c0000009-0000-0000-0000-000000000003',
  'sn-004':'c0000009-0000-0000-0000-000000000004',
  'sn-005':'c0000009-0000-0000-0000-000000000005',
  'sn-006':'c0000009-0000-0000-0000-000000000006',
  // Drinks
  'dr-001':'c0000010-0000-0000-0000-000000000001',
  'dr-002':'c0000010-0000-0000-0000-000000000002',
  'dr-003':'c0000010-0000-0000-0000-000000000003',
  'dr-004':'c0000010-0000-0000-0000-000000000004',
  'dr-005':'c0000010-0000-0000-0000-000000000005',
  'dr-006':'c0000010-0000-0000-0000-000000000006',
  'dr-007':'c0000010-0000-0000-0000-000000000007',
  // Desserts
  'de-001':'c0000011-0000-0000-0000-000000000001',
  'de-002':'c0000011-0000-0000-0000-000000000002',
  'de-003':'c0000011-0000-0000-0000-000000000003',
  'de-004':'c0000011-0000-0000-0000-000000000004',
  'de-005':'c0000011-0000-0000-0000-000000000005',
  // Family Meals
  'fm-001':'c0000012-0000-0000-0000-000000000001',
  'fm-002':'c0000012-0000-0000-0000-000000000002',
};

module.exports = {
  up: async (queryInterface) => {
    const now = new Date();

    // ── 1. CATEGORIES ─────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('categories', [
      { id:1,  name:'Pizzas',          name_fr:'Pizzas',             slug:'pizzas',          icon:'🍕', display_order:1,  is_active:true, created_at:now, updated_at:now },
      { id:2,  name:'Sous-Marins',     name_fr:'Sous-Marins',        slug:'sous-marins',     icon:'🥖', display_order:2,  is_active:true, created_at:now, updated_at:now },
      { id:3,  name:'Italian',         name_fr:'Mets Italiens',      slug:'italian',         icon:'🍝', display_order:3,  is_active:true, created_at:now, updated_at:now },
      { id:4,  name:'Burgers',         name_fr:'Burgers',            slug:'burgers',         icon:'🍔', display_order:4,  is_active:true, created_at:now, updated_at:now },
      { id:5,  name:'Poutines',        name_fr:'Poutines',           slug:'poutines',        icon:'🍟', display_order:5,  is_active:true, created_at:now, updated_at:now },
      { id:6,  name:'Fried Chicken',   name_fr:'Poulet Frit',        slug:'fried-chicken',   icon:'🍗', display_order:6,  is_active:true, created_at:now, updated_at:now },
      { id:7,  name:'Salads',          name_fr:'Salades',            slug:'salads',          icon:'🥗', display_order:7,  is_active:true, created_at:now, updated_at:now },
      { id:8,  name:'Club Sandwiches', name_fr:'Sandwichs 3-etages', slug:'club-sandwiches', icon:'🥪', display_order:8,  is_active:true, created_at:now, updated_at:now },
      { id:9,  name:'Snacks',          name_fr:'Casse-Croute',       slug:'snacks',          icon:'🌭', display_order:9,  is_active:true, created_at:now, updated_at:now },
      { id:10, name:'Drinks',          name_fr:'Breuvages',          slug:'drinks',          icon:'🥤', display_order:10, is_active:true, created_at:now, updated_at:now },
      { id:11, name:'Desserts',        name_fr:'Desserts',           slug:'desserts',        icon:'🍰', display_order:11, is_active:true, created_at:now, updated_at:now },
      { id:12, name:'Family Meals',    name_fr:'Repas Familiaux',    slug:'family-meals',    icon:'🏠', display_order:12, is_active:true, created_at:now, updated_at:now },
    ]);

    // ── 2. MENU ITEMS ─────────────────────────────────────────────────────────
    const makeItem = (key, cat, name, nameFr, desc, price, featured=false, halal=false, order=1) => ({
      id: IDS[key], category_id: cat, name, name_fr: nameFr,
      description: desc, description_fr: desc,
      base_price: price, image_url: null, thumbnail_url: null,
      is_available: true, is_featured: featured, is_halal: halal,
      preparation_time: cat === 1 ? 25 : cat === 3 ? 20 : 15,
      calories: null, allergens: JSON.stringify([]), tags: JSON.stringify([]),
      display_order: order, created_at: now, updated_at: now,
    });

    await queryInterface.bulkInsert('menu_items', [
      // PIZZAS
      makeItem('pi-001',1,'Nature','Nature','Classic tomato sauce and cheese',17.45,false,false,1),
      makeItem('pi-002',1,'Pepperoni','Pepperoni','Classic pepperoni pizza (Halal available)',18.75,true,true,2),
      makeItem('pi-003',1,'Green Peppers & Mushrooms','Piments Verts & Champignons','Green peppers and mushrooms on tomato sauce',17.25,false,false,3),
      makeItem('pi-004',1,'Fully Loaded','Toute Garnie','Everything on it - the full works!',18.95,true,false,4),
      makeItem('pi-005',1,'Vegetarian','Vegetarienne','Mushrooms, green peppers, onions, tomatoes and olives',18.95,false,false,5),
      makeItem('pi-006',1,'Hawaiian','Hawaienne','Ham and pineapple',18.95,false,false,6),
      makeItem('pi-007',1,'Greek','Grecque','Mushrooms, green peppers, onions, tomatoes, olives and feta cheese',19.95,true,false,7),
      makeItem('pi-008',1,'Quebecoise','Quebecoise','Fully loaded plus bacon and onions',20.95,false,false,8),
      makeItem('pi-009',1,'House Special','Speciale Maison','Pepperoni, smoked meat, mushrooms and green peppers',20.95,true,false,9),
      makeItem('pi-010',1,'Family Special','Speciale-Famille','Fully loaded with smoked meat and meat sauce',21.95,false,false,10),
      makeItem('pi-011',1,'Meat Lover','Meat Lover','Pepperoni, smoked meat, ham and bacon',21.95,true,false,11),
      makeItem('pi-012',1,'Mexican','Mexicaine','Ground beef, pepperoni, mushrooms and spicy sauce',21.95,false,false,12),
      makeItem('pi-013',1,'Delice','Delice','Fully loaded with meat sauce',21.95,false,false,13),
      makeItem('pi-014',1,'Seafood','Fruits de Mer','Shrimp, clams and crab with white sauce',21.95,false,false,14),
      makeItem('pi-015',1,'Shrimp','Crevettes','Tomato sauce and Matane shrimp',21.95,false,false,15),
      // SOUS-MARINS
      makeItem('sm-001',2,'#1 House Special Sub','#1 Special Maison','Served with fries, coleslaw, pickles and house vinaigrette',17.95,true,false,1),
      makeItem('sm-002',2,'#2 Meatball Sub','#2 Boulettes Viande','Hearty meatball sub',18.95,false,false,2),
      makeItem('sm-003',2,'#3 Steak Sub','#3 Steak et encore Steak','Loaded with steak',16.95,true,false,3),
      makeItem('sm-004',2,'#4 La Fiesta Sub','#4 La Fiesta','Steak and pepperoni',16.95,false,false,4),
      makeItem('sm-005',2,'#5 Chicken Sub','#5 Le Coq','Sliced chicken breast',16.95,false,false,5),
      makeItem('sm-006',2,'#6 Vegetarian Sub','#6 Vegetarien','Garden fresh vegetables',16.95,false,false,6),
      makeItem('sm-007',2,'#7 Le Sicilien Sub','#7 Le Sicilien','Pepperoni and Italian sausage',16.95,false,false,7),
      makeItem('sm-008',2,'#8 Chicago Sub','#8 Le Chicago','Meat sauce and Italian sausage',16.95,false,false,8),
      makeItem('sm-009',2,'#9 Le Fou Viandes Sub','#9 Le Fou Viandes','Steak, pepperoni and smoked meat',18.95,false,false,9),
      makeItem('sm-010',2,'#10 Le Deli Sub','#10 Le Deli','Smoked meat sub',18.95,false,false,10),
      // ITALIAN
      makeItem('it-001',3,'Spaghetti Meat Sauce','Spaghetti Sauce Viande','Classic spaghetti with rich meat sauce',14.95,true,false,1),
      makeItem('it-002',3,'Rigatoni Meat Sauce','Rigatoni Sauce Viande','Rigatoni pasta with hearty meat sauce',14.95,false,false,2),
      makeItem('it-003',3,'Lasagna','Lasagne','Layered lasagna with meat sauce',14.95,true,false,3),
      makeItem('it-004',3,'Fettuccine Alfredo','Fettuccine Alfredo','Creamy Alfredo or rose sauce fettuccine',19.95,false,false,4),
      makeItem('it-005',3,'Fettuccine Carbonara','Fettuccine Carbonara','Classic carbonara with pancetta and egg cream sauce',23.95,false,false,5),
      makeItem('it-006',3,'Seafood Fettuccine','Fettuccine Fruits de Mer','Fettuccine with shrimp, clams and crab',23.95,false,false,6),
      makeItem('it-007',3,'Shrimp Fettuccine','Fettuccine Crevettes','Fettuccine with shrimp in cream sauce',22.95,false,false,7),
      makeItem('it-008',3,'Garlic Bread',"Pain a l'Ail",'Toasted garlic bread',4.75,false,false,8),
      makeItem('it-009',3,'Garlic Bread Gratine',"Pain a l'Ail Gratine",'Garlic bread topped with melted cheese',6.95,false,false,9),
      // BURGERS
      makeItem('bu-001',4,'Classic Hamburger','Hamburger Classique','Juicy 5oz beef patty with classic toppings',6.95,false,false,1),
      makeItem('bu-002',4,'Double Hamburger','Hamburger Double','Two juicy 5oz beef patties',8.95,false,false,2),
      makeItem('bu-003',4,'Classic Cheeseburger','Cheeseburger Classique','Classic burger with melted cheese',7.95,false,false,3),
      makeItem('bu-004',4,'Double Cheeseburger','Cheeseburger Double','Two patties with double cheese',9.95,false,false,4),
      makeItem('bu-005',4,'House Burger','Burger Maison','With cheese, bacon, tomatoes and salad',8.95,true,false,5),
      makeItem('bu-006',4,'Buffalo Burger','Burger Buffalo','Cheese, bacon, tomatoes and salad in spicy buffalo sauce',8.95,false,false,6),
      makeItem('bu-007',4,'Crispy Chicken Burger','Au Poulet Pane','Crispy breaded chicken burger',5.95,false,false,7),
      // POUTINES
      makeItem('po-001',5,'Traditional Poutine','Poutine Traditionnelle','Classic Quebec poutine - fries, cheese curds and brown gravy',12.95,true,false,1),
      makeItem('po-002',5,'Italian Poutine','Poutine Italienne','Fries with cheese curds and meat sauce',13.95,true,false,2),
      makeItem('po-003',5,'Chicken Poutine','Poutine Poulet','Poutine topped with grilled chicken',13.95,false,false,3),
      makeItem('po-004',5,'Popcorn Chicken Poutine','Poutine Poulet Pop-corn','Loaded with crispy popcorn chicken bites',13.95,false,false,4),
      makeItem('po-005',5,'Vegetarian Poutine','Poutine Vegetarienne','Vegetarian poutine with fresh vegetables',13.95,false,false,5),
      makeItem('po-006',5,'Ground Beef Poutine','Poutine Boeuf Hache','Poutine with seasoned ground beef',13.95,false,false,6),
      makeItem('po-007',5,'Bacon & Onion Poutine','Poutine Bacon Oignons','Classic poutine with crispy bacon and caramelized onions',13.95,false,false,7),
      makeItem('po-008',5,'Fully Loaded Poutine','Poutine Toute Garnie','Everything on it - the ultimate poutine experience',13.95,true,false,8),
      // FRIED CHICKEN
      makeItem('fc-001',6,'2-Piece Chicken Meal','2 Morceaux Repas','Coleslaw, fries, BBQ sauce + 355ml drink',11.99,true,false,1),
      makeItem('fc-002',6,'3-Piece Chicken Meal','3 Morceaux Repas','Coleslaw, fries, BBQ sauce + 355ml drink',13.99,false,false,2),
      makeItem('fc-003',6,'4-Piece Chicken Meal','4 Morceaux Repas','Coleslaw, fries, BBQ sauce + 355ml drink',15.99,false,false,3),
      makeItem('fc-004',6,'8-Piece Chicken','8 Morceaux de Poulet','Coleslaw, fries, BBQ sauce + 3 soft drinks',25.99,false,false,4),
      makeItem('fc-005',6,'12-Piece Chicken','12 Morceaux de Poulet','Coleslaw, fries, BBQ sauce + 3 soft drinks',39.99,false,false,5),
      makeItem('fc-006',6,'12 Wings','12 Ailes de Poulet','Crispy chicken wings',15.99,false,false,6),
      makeItem('fc-007',6,'18 Wings','18 Ailes de Poulet','Crispy chicken wings',22.99,false,false,7),
      makeItem('fc-008',6,'30 Wings','30 Ailes de Poulet','Crispy chicken wings - party size',33.99,false,false,8),
      // SALADS
      makeItem('sa-001',7,'Chef Salad','Salade du Chef','Fresh garden chef salad',9.95,false,false,1),
      makeItem('sa-002',7,'Caesar Salad','Salade Cesar','Classic Caesar with croutons and Parmesan',10.95,false,false,2),
      makeItem('sa-003',7,'Ground Beef Salad','Salade Boeuf Hache','Salad topped with seasoned ground beef',14.95,false,false,3),
      makeItem('sa-004',7,'Greek Salad','Salade Grecque','Classic Greek salad with feta, olives and house dressing',12.95,false,false,4),
      // CLUB SANDWICHES
      makeItem('cs-001',8,'Club Sandwich','Club Sandwich','White bread, chicken, bacon, tomato and cheese with fries and coleslaw',15.95,false,false,1),
      makeItem('cs-002',8,'Club Vendredi','Club Vendredi','Friday special club sandwich',15.95,false,false,2),
      makeItem('cs-003',8,'Grilled Chicken Club','Club Poulet Grille','Club sandwich with grilled chicken breast',16.95,false,false,3),
      makeItem('cs-004',8,'Club-Burger','Club-Burger','Triple-deck burger club with fries, coleslaw and tartar sauce',16.95,false,false,4),
      // SNACKS
      makeItem('sn-001',9,'Toasted Hot Dog','Hot-Dog Toaste','Classic toasted hot dog',3.00,false,false,1),
      makeItem('sn-002',9,'Michigan Hot Dog','Hot-Dog Michigan','Hot dog topped with meat sauce - Montreal style',4.75,false,false,2),
      makeItem('sn-003',9,'Onion Rings',"Rondelles d'Oignon",'Golden crispy onion rings',6.75,false,false,3),
      makeItem('sn-004',9,'Fries','Frites','Golden crispy fries',4.49,false,false,4),
      makeItem('sn-005',9,'Poutine Fries','Frites Sauce','Fries with gravy and cheese curds',7.99,false,false,5),
      makeItem('sn-006',9,'2 Vegetable Samosas','2 Samosas aux Legumes','Crispy homemade vegetable samosas',5.00,false,false,6),
      // DRINKS
      makeItem('dr-001',10,'Soft Drink 355ml','Boisson Gazeuse 355ml','Pepsi, Diet Pepsi, 7Up, Orange Crush, Ginger Ale',1.95,false,false,1),
      makeItem('dr-002',10,'Soft Drink 710ml','Boisson Gazeuse 710ml','Large fountain soft drink',3.00,false,false,2),
      makeItem('dr-003',10,'Red Bull 250ml','Red Bull 250ml','Red Bull Energy Drink',4.50,false,false,3),
      makeItem('dr-004',10,'Monster 473ml','Monster 473ml','Monster Energy Drink',4.50,false,false,4),
      makeItem('dr-005',10,'Juice','Jus Assortis','Assorted fruit juices',2.99,false,false,5),
      makeItem('dr-006',10,'Chocolate Milk','Lait au Chocolat','Cold chocolate milk',2.99,false,false,6),
      makeItem('dr-007',10,'Coffee','Cafe','Hot coffee',2.00,false,false,7),
      // DESSERTS
      makeItem('de-001',11,'Black Forest Cake','Gateau Foret Noire','Classic Black Forest cake with cherries and cream',4.99,false,false,1),
      makeItem('de-002',11,'Cheesecake','Gateau au Fromage','Creamy New York style cheesecake',5.99,false,false,2),
      makeItem('de-003',11,'Chocolate Cake','Gateau au Chocolat','Rich chocolate layer cake',4.99,false,false,3),
      makeItem('de-004',11,'Lemon Tart','Tarte au Citron','Tangy lemon tart with meringue',4.99,false,false,4),
      makeItem('de-005',11,'Sugar Tart','Tarte au Sucre','Traditional Quebec sugar pie',4.99,true,false,5),
      // FAMILY MEALS
      makeItem('fm-001',12,'Family Meal #1','Repas Familial #1','1 Large Pizza + 6 pcs Fried Chicken + Fries + Coleslaw + BBQ Sauce',40.99,true,false,1),
      makeItem('fm-002',12,'Family Meal #2','Repas Familial #2','2 Large Pizzas + 6 pcs Fried Chicken + Fries + Coleslaw + 2L Drink',59.99,true,false,2),
    ]);

    // ── 3. VARIANTS ───────────────────────────────────────────────────────────
    const variants = [];

    // Pizza sizes
    const pizzaPrices = {
      'pi-001':[17.45,23.95,30.95,35.95], 'pi-002':[18.75,25.95,33.95,42.95],
      'pi-003':[17.25,24.95,30.95,39.95], 'pi-004':[18.95,27.95,34.95,43.95],
      'pi-005':[18.95,27.95,36.95,43.95], 'pi-006':[18.95,27.95,36.95,44.95],
      'pi-007':[19.95,29.95,39.95,47.95], 'pi-008':[20.95,32.95,39.95,49.95],
      'pi-009':[20.95,32.95,42.95,49.95], 'pi-010':[21.95,34.95,42.95,49.95],
      'pi-011':[21.95,34.95,42.95,49.95], 'pi-012':[21.95,34.95,42.95,49.95],
      'pi-013':[21.95,34.95,42.95,49.95], 'pi-014':[21.95,34.95,42.95,49.95],
      'pi-015':[21.95,34.95,42.95,49.95],
    };
    const sizes = [['10"','10"'],['12"','12"'],['14"','14"'],['16"','16"']];
    for (const [key, prices] of Object.entries(pizzaPrices)) {
      sizes.forEach(([n, nfr], i) => {
        variants.push({ menu_item_id:IDS[key], name:n, name_fr:nfr, price:prices[i], is_available:true, display_order:i+1, created_at:now, updated_at:now });
      });
    }

    // Sub sizes (10" / 14")
    ['sm-001','sm-002','sm-003','sm-004','sm-005','sm-006','sm-007','sm-008','sm-009','sm-010'].forEach(k => {
      const base = { 'sm-001':17.95,'sm-002':18.95,'sm-009':18.95,'sm-010':18.95 }[k] || 16.95;
      variants.push(
        { menu_item_id:IDS[k], name:'10"', name_fr:'10"', price:base,       is_available:true, display_order:1, created_at:now, updated_at:now },
        { menu_item_id:IDS[k], name:'14"', name_fr:'14"', price:base+2.00,  is_available:true, display_order:2, created_at:now, updated_at:now },
      );
    });

    // Poutine sizes
    ['po-001','po-002','po-003','po-004','po-005','po-006','po-007','po-008'].forEach(k => {
      const base = k === 'po-001' ? 12.95 : 13.95;
      variants.push(
        { menu_item_id:IDS[k], name:'Small', name_fr:'Petite', price:base,      is_available:true, display_order:1, created_at:now, updated_at:now },
        { menu_item_id:IDS[k], name:'Large', name_fr:'Grande', price:base+4.00, is_available:true, display_order:2, created_at:now, updated_at:now },
      );
    });

    // Salad sizes
    ['sa-001','sa-002','sa-003','sa-004'].forEach(k => {
      const base = { 'sa-001':9.95,'sa-002':10.95,'sa-003':14.95,'sa-004':12.95 }[k];
      variants.push(
        { menu_item_id:IDS[k], name:'Small', name_fr:'Petite', price:base,      is_available:true, display_order:1, created_at:now, updated_at:now },
        { menu_item_id:IDS[k], name:'Large', name_fr:'Grande', price:base+3.00, is_available:true, display_order:2, created_at:now, updated_at:now },
      );
    });

    await queryInterface.bulkInsert('menu_item_variants', variants);

    // ── 4. ADMIN USER ─────────────────────────────────────────────────────────
    const password_hash = await bcrypt.hash('Mambo5Admin2024!', 12);
    await queryInterface.bulkInsert('users', [{
      id:           IDS.admin,
      name:         'Admin',
      email:        'admin@mambo5pizza.ca',
      password_hash,
      role:         'admin',
      is_verified:  true,
      phone:        '514-374-3833',
      created_at:   now,
      updated_at:   now,
    }]);

    // ── 5. COUPONS ────────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('coupons', [
      { code:'ONLINE10', description:'10% off all online orders',  discount_type:'percentage', discount_value:10.00, min_order_amount:15.00, max_discount:20.00, max_uses:9999, used_count:0, is_active:true, created_at:now, updated_at:now },
      { code:'WELCOME',  description:'$5 off your first order',    discount_type:'fixed',      discount_value:5.00,  min_order_amount:20.00, max_discount:null,  max_uses:1000, used_count:0, is_active:true, created_at:now, updated_at:now },
      { code:'FAMILY15', description:'15% off family meals',       discount_type:'percentage', discount_value:15.00, min_order_amount:40.00, max_discount:15.00, max_uses:500,  used_count:0, is_active:true, created_at:now, updated_at:now },
      { code:'MAMBO5',   description:'5% off any order',           discount_type:'percentage', discount_value:5.00,  min_order_amount:10.00, max_discount:10.00, max_uses:9999, used_count:0, is_active:true, created_at:now, updated_at:now },
    ]);

    // ── 6. REVIEWS ────────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('reviews', [
      { id:IDS.reviews[0], user_id:IDS.admin, rating:5, comment:'Best pizza in Montreal! The Meat Lover is absolutely incredible. Fast delivery too!',                    is_approved:true, is_featured:true,  created_at:now, updated_at:now },
      { id:IDS.reviews[1], user_id:IDS.admin, rating:5, comment:'Incroyable! Le sous-marin special maison est magnifique. Je commande chaque semaine.',                  is_approved:true, is_featured:true,  created_at:now, updated_at:now },
      { id:IDS.reviews[2], user_id:IDS.admin, rating:5, comment:'Great place, great price. The burger is unbeatable value - and it actually tastes amazing!',            is_approved:true, is_featured:true,  created_at:now, updated_at:now },
      { id:IDS.reviews[3], user_id:IDS.admin, rating:4, comment:'Poutine is delicious! Very generous portions and always hot. Will definitely be back.',                 is_approved:true, is_featured:false, created_at:now, updated_at:now },
      { id:IDS.reviews[4], user_id:IDS.admin, rating:5, comment:'Ordered the family meal - incredible value! Pizza was fresh and the chicken was perfectly crispy.',     is_approved:true, is_featured:true,  created_at:now, updated_at:now },
    ]);

    // ── 7. RESTAURANT SETTINGS ────────────────────────────────────────────────
    await queryInterface.bulkInsert('restaurant_settings', [
      { key:'restaurant_name',   value:'Pizza Mambo #5',                             type:'string',  created_at:now, updated_at:now },
      { key:'phone',             value:'514-374-3833',                               type:'string',  created_at:now, updated_at:now },
      { key:'address',           value:'3583, Boul. St-Catherine Est, Montreal, QC', type:'string',  created_at:now, updated_at:now },
      { key:'email',             value:'info@mambo5pizza.ca',                        type:'string',  created_at:now, updated_at:now },
      { key:'hours',             value:'{"mon":"10:00-01:00","fri":"10:00-02:00","sat":"10:00-02:00","sun":"11:00-01:00"}', type:'json', created_at:now, updated_at:now },
      { key:'delivery_fee',      value:'3.99',                                       type:'number',  created_at:now, updated_at:now },
      { key:'free_delivery_min', value:'40.00',                                      type:'number',  created_at:now, updated_at:now },
      { key:'tax_rate',          value:'0.14975',                                    type:'number',  created_at:now, updated_at:now },
      { key:'is_open',           value:'true',                                       type:'boolean', created_at:now, updated_at:now },
      { key:'whatsapp_number',   value:'15143743833',                                type:'string',  created_at:now, updated_at:now },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('restaurant_settings', null, {});
    await queryInterface.bulkDelete('reviews',             null, {});
    await queryInterface.bulkDelete('coupons',             null, {});
    await queryInterface.bulkDelete('menu_item_variants',  null, {});
    await queryInterface.bulkDelete('menu_items',          null, {});
    await queryInterface.bulkDelete('categories',          null, {});
    await queryInterface.bulkDelete('users',               null, {});
  },
};
