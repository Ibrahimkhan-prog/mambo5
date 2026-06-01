/**
 * Pizza Mambo #5 — Complete Menu Seeder
 * Data sourced directly from restaurant menu images
 * Run: npx sequelize-cli db:seed:all
 */

const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface) => {
    const now = new Date();

    // ─── 1. Categories ─────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('categories', [
      { id: 1,  name: 'Pizzas',            name_fr: 'Pizzas',              slug: 'pizzas',            icon: '🍕', display_order: 1,  is_active: true, created_at: now, updated_at: now },
      { id: 2,  name: 'Sous-Marins',       name_fr: 'Sous-Marins',         slug: 'sous-marins',       icon: '🥖', display_order: 2,  is_active: true, created_at: now, updated_at: now },
      { id: 3,  name: 'Italian',           name_fr: 'Mets Italiens',       slug: 'italian',           icon: '🍝', display_order: 3,  is_active: true, created_at: now, updated_at: now },
      { id: 4,  name: 'Burgers',           name_fr: 'Burgers',             slug: 'burgers',           icon: '🍔', display_order: 4,  is_active: true, created_at: now, updated_at: now },
      { id: 5,  name: 'Poutines',          name_fr: 'Poutines',            slug: 'poutines',          icon: '🍟', display_order: 5,  is_active: true, created_at: now, updated_at: now },
      { id: 6,  name: 'Fried Chicken',     name_fr: 'Poulet Frit',         slug: 'fried-chicken',     icon: '🍗', display_order: 6,  is_active: true, created_at: now, updated_at: now },
      { id: 7,  name: 'Salads',            name_fr: 'Salades',             slug: 'salads',            icon: '🥗', display_order: 7,  is_active: true, created_at: now, updated_at: now },
      { id: 8,  name: 'Club Sandwiches',   name_fr: 'Sandwichs 3-étages',  slug: 'club-sandwiches',   icon: '🥪', display_order: 8,  is_active: true, created_at: now, updated_at: now },
      { id: 9,  name: 'Snacks',            name_fr: 'Casse-Croûte',        slug: 'snacks',            icon: '🌭', display_order: 9,  is_active: true, created_at: now, updated_at: now },
      { id: 10, name: 'Drinks',            name_fr: 'Breuvages',           slug: 'drinks',            icon: '🥤', display_order: 10, is_active: true, created_at: now, updated_at: now },
      { id: 11, name: 'Desserts',          name_fr: 'Desserts',            slug: 'desserts',          icon: '🍰', display_order: 11, is_active: true, created_at: now, updated_at: now },
      { id: 12, name: 'Family Meals',      name_fr: 'Repas Familiaux',     slug: 'family-meals',      icon: '👨‍👩‍👧‍👦', display_order: 12, is_active: true, created_at: now, updated_at: now },
    ]);

    // ─── 2. Menu Items ─────────────────────────────────────────────────────────
    // Helper to generate UUID-like IDs for seeding
    const items = [
      // === PIZZAS (category_id: 1) ===
      // Note: Pizzas use variants for sizes (10", 12", 14", 16")
      { name: 'Nature', name_fr: 'Nature', description: 'Classic tomato sauce and cheese', description_fr: 'Sauce tomate et fromage classique', base_price: 17.45, category_id: 1, is_featured: false, display_order: 1 },
      { name: 'Pepperoni', name_fr: 'Pepperoni', description: 'Classic pepperoni pizza (Halal)', description_fr: 'Pizza pepperoni classique (Halal)', base_price: 18.75, category_id: 1, is_featured: true, is_halal: true, display_order: 2 },
      { name: 'Green Peppers & Mushrooms', name_fr: 'Piments Verts OU Champignons', description: 'Green peppers or mushrooms on tomato sauce', description_fr: 'Piments verts ou champignons sur sauce tomate', base_price: 17.25, category_id: 1, display_order: 3 },
      { name: 'Fully Loaded', name_fr: 'Toute Garnie', description: 'Everything on it — the full works!', description_fr: 'Tout ce qu\'il y a — la totale!', base_price: 18.95, category_id: 1, is_featured: true, display_order: 4 },
      { name: 'Vegetarian', name_fr: 'Végétarienne', description: 'Mushrooms, green peppers, onions, tomatoes and olives', description_fr: 'Champignons, piments, oignons, tomates et olives', base_price: 18.95, category_id: 1, tags: JSON.stringify(['vegetarian']), display_order: 5 },
      { name: 'Hawaiian', name_fr: 'Hawaienne', description: 'Ham and pineapple', description_fr: 'Jambon et ananas', base_price: 18.95, category_id: 1, display_order: 6 },
      { name: 'Greek', name_fr: 'Grecque', description: 'Mushrooms, green peppers, onions, tomatoes, olives and feta cheese', description_fr: 'Champignons, piments, oignons, tomates, olives et feta', base_price: 19.95, category_id: 1, is_featured: true, display_order: 7 },
      { name: 'Québécoise', name_fr: 'Québécoise', description: 'Fully loaded plus bacon and onions', description_fr: 'Toute garnie plus bacon et oignons', base_price: 20.95, category_id: 1, display_order: 8 },
      { name: 'House Special', name_fr: 'Spéciale Maison', description: 'Pepperoni, smoked meat, mushrooms and green peppers', description_fr: 'Pepperoni, viande fumée, champignons et piments', base_price: 20.95, category_id: 1, is_featured: true, display_order: 9 },
      { name: 'Family Special', name_fr: 'Spéciale-Famille', description: 'Fully loaded with smoked meat and meat sauce', description_fr: 'Toute garnie avec viande fumée et sauce à la viande', base_price: 21.95, category_id: 1, display_order: 10 },
      { name: 'Meat Lover', name_fr: 'Meat Lover', description: 'Pepperoni, smoked meat, ham and bacon', description_fr: 'Pepperoni, viande fumée, jambon et bacon', base_price: 21.95, category_id: 1, is_featured: true, display_order: 11 },
      { name: 'Mexican', name_fr: 'Mexicaine', description: 'Ground beef, pepperoni, mushrooms and spicy sauce', description_fr: 'Boeuf haché, pepperoni, champignons, sauce piquante', base_price: 21.95, category_id: 1, tags: JSON.stringify(['spicy']), display_order: 12 },
      { name: 'Delice', name_fr: 'Délice', description: 'Fully loaded with meat sauce', description_fr: 'Toute garnie avec sauce à la viande', base_price: 21.95, category_id: 1, display_order: 13 },
      { name: 'Seafood', name_fr: 'Fruits de Mer', description: 'Shrimp, clams and crab with white sauce', description_fr: 'Crevettes, palourdes, crabe avec sauce blanche', base_price: 21.95, category_id: 1, display_order: 14 },
      { name: 'Shrimp', name_fr: 'Crevettes', description: 'Tomato sauce and Matane shrimp', description_fr: 'Sauce aux tomates et crevettes matane', base_price: 21.95, category_id: 1, display_order: 15 },

      // === SOUS-MARINS (category_id: 2) ===
      // Served with fries, coleslaw, pickles, onions, cheese, salad, tomato and house vinaigrette
      { name: '#1 House Special Sub', name_fr: '#1 Spécial Maison', description: 'Served with fries, coleslaw, pickles and house vinaigrette', description_fr: 'Servi avec frites, salade de chou et vinaigrette maison', base_price: 17.95, category_id: 2, is_featured: true, display_order: 1 },
      { name: '#2 Meatball Sub', name_fr: '#2 Boulettes Viande', description: 'Hearty meatball sub', description_fr: 'Sous-marin aux boulettes de viande', base_price: 18.95, category_id: 2, display_order: 2 },
      { name: '#3 Steak Sub', name_fr: '#3 Steak et encore du Steak', description: 'Loaded with steak', description_fr: 'Chargé de steak', base_price: 16.95, category_id: 2, is_featured: true, display_order: 3 },
      { name: '#4 La Fiesta Sub', name_fr: '#4 La Fiesta', description: 'Steak and pepperoni', description_fr: 'Steak et pepperoni', base_price: 16.95, category_id: 2, display_order: 4 },
      { name: '#5 Chicken Sub', name_fr: '#5 Le Coq', description: 'Sliced chicken breast', description_fr: 'Tranches de poulet', base_price: 16.95, category_id: 2, display_order: 5 },
      { name: '#6 Vegetarian Sub', name_fr: '#6 Végétarien', description: 'Garden fresh vegetables', description_fr: 'Légumes frais du jardin', base_price: 16.95, category_id: 2, tags: JSON.stringify(['vegetarian']), display_order: 6 },
      { name: '#7 Le Sicilien Sub', name_fr: '#7 Le Sicilien', description: 'Pepperoni and Italian sausage', description_fr: 'Pepperoni, saucisse italienne', base_price: 16.95, category_id: 2, display_order: 7 },
      { name: '#8 Chicago Sub', name_fr: '#8 Le Chicago', description: 'Meat sauce and Italian sausage', description_fr: 'Sauce à la viande, saucisse italienne', base_price: 16.95, category_id: 2, display_order: 8 },
      { name: '#9 Le Fou Viandes Sub', name_fr: '#9 Le Fou Viandes', description: 'Steak, pepperoni and smoked meat', description_fr: 'Steak et pepperoni, viande fumée', base_price: 18.95, category_id: 2, display_order: 9 },
      { name: '#10 Le Délî Sub', name_fr: '#10 Le Délî', description: 'Smoked meat sub', description_fr: 'Sous-marin viande fumée', base_price: 18.95, category_id: 2, display_order: 10 },

      // === ITALIAN (category_id: 3) ===
      { name: 'Spaghetti with Meat Sauce', name_fr: 'Spaghetti — Sauce à la Viande', description: 'Classic spaghetti with rich meat sauce', base_price: 14.95, category_id: 3, is_featured: true, display_order: 1 },
      { name: 'Rigatoni with Meat Sauce', name_fr: 'Rigatoni — Sauce à la Viande', description: 'Rigatoni pasta with hearty meat sauce', base_price: 14.95, category_id: 3, display_order: 2 },
      { name: 'Lasagna', name_fr: 'Lasagne', description: 'Layered lasagna with meat sauce', base_price: 14.95, category_id: 3, is_featured: true, display_order: 3 },
      { name: 'Fettuccine Alfredo', name_fr: 'Fettuccine «Alfredo» ou Rosé', description: 'Creamy Alfredo or rose sauce fettuccine', base_price: 19.95, category_id: 3, display_order: 4 },
      { name: 'Fettuccine Carbonara', name_fr: 'Fettuccine «Carbonara»', description: 'Classic carbonara with pancetta and egg cream sauce', base_price: 23.95, category_id: 3, display_order: 5 },
      { name: 'Seafood Fettuccine', name_fr: 'Fettuccine aux Fruits de Mer', description: 'Fettuccine with shrimp, clams and crab', description_fr: 'Crevettes, palourdes, crabe', base_price: 23.95, category_id: 3, display_order: 6 },
      { name: 'Shrimp Fettuccine', name_fr: 'Fettuccine aux Crevettes', description: 'Fettuccine with shrimp', base_price: 22.95, category_id: 3, display_order: 7 },
      { name: 'Garlic Bread', name_fr: 'Pain à l\'Ail', description: 'Toasted garlic bread', base_price: 4.75, category_id: 3, display_order: 8 },
      { name: 'Garlic Bread Gratiné', name_fr: 'Pain à l\'Ail Gratiné', description: 'Garlic bread topped with melted cheese', base_price: 6.95, category_id: 3, display_order: 9 },

      // === BURGERS 5oz (category_id: 4) ===
      { name: 'Classic Hamburger', name_fr: 'Hamburger Classique', description: 'Juicy 5oz beef patty with classic toppings. Served as a sandwich or full plate with fries, coleslaw and salad.', base_price: 6.95, category_id: 4, is_featured: true, display_order: 1 },
      { name: 'Double Hamburger', name_fr: 'Hamburger Double', description: 'Two juicy 5oz beef patties', base_price: 8.95, category_id: 4, display_order: 2 },
      { name: 'Classic Cheeseburger', name_fr: 'Cheeseburger Classique', description: 'Classic burger with melted cheese', base_price: 7.95, category_id: 4, display_order: 3 },
      { name: 'Double Cheeseburger', name_fr: 'Cheeseburger Double', description: 'Two patties with double cheese', base_price: 9.95, category_id: 4, display_order: 4 },
      { name: 'House Burger', name_fr: 'Burger Maison', description: 'With cheese, bacon, tomatoes and salad', description_fr: 'Avec fromage, bacon, tomates et salade', base_price: 8.95, category_id: 4, is_featured: true, display_order: 5 },
      { name: 'Buffalo Burger', name_fr: 'Burger Buffalo', description: 'With cheese, bacon, tomatoes and salad in spicy buffalo sauce', base_price: 8.95, category_id: 4, tags: JSON.stringify(['spicy']), display_order: 6 },
      { name: 'Crispy Chicken Burger', name_fr: 'Au Poulet Pané', description: 'Crispy breaded chicken burger', base_price: 5.95, category_id: 4, display_order: 7 },

      // === POUTINES (category_id: 5) ===
      { name: 'Traditional Poutine', name_fr: 'Poutine Traditionnelle', description: 'Classic Quebec poutine — fries, cheese curds and brown gravy', base_price: 12.95, category_id: 5, is_featured: true, display_order: 1 },
      { name: 'Italian Poutine', name_fr: 'Poutine Italienne', description: 'Fries with cheese curds and meat sauce', base_price: 13.95, category_id: 5, is_featured: true, display_order: 2 },
      { name: 'Chicken Poutine', name_fr: 'Poutine Poulet', description: 'Poutine topped with grilled chicken', base_price: 13.95, category_id: 5, display_order: 3 },
      { name: 'Chicken & Green Peas Poutine', name_fr: 'Poutine Poulet et Pois Verts', description: 'Chicken poutine with green peas', base_price: 13.95, category_id: 5, display_order: 4 },
      { name: 'Popcorn Chicken Poutine', name_fr: 'Poutine Poulet Pop-corn', description: 'Loaded with crispy popcorn chicken bites', base_price: 13.95, category_id: 5, display_order: 5 },
      { name: 'Vegetarian Poutine', name_fr: 'Poutine Végétarienne', description: 'Vegetarian poutine with fresh vegetables', base_price: 13.95, category_id: 5, tags: JSON.stringify(['vegetarian']), display_order: 6 },
      { name: 'Ground Beef Poutine', name_fr: 'Poutine Boeuf Haché', description: 'Poutine with seasoned ground beef', base_price: 13.95, category_id: 5, display_order: 7 },
      { name: 'Bacon & Onion Poutine', name_fr: 'Poutine Bacon et Oignons', description: 'Classic poutine with crispy bacon and caramelized onions', base_price: 13.95, category_id: 5, display_order: 8 },
      { name: 'Fully Loaded Poutine', name_fr: 'Poutine Toute Garnie', description: 'Everything on it — the ultimate poutine experience', base_price: 13.95, category_id: 5, is_featured: true, display_order: 9 },

      // === FRIED CHICKEN (category_id: 6) ===
      { name: '2-Piece Chicken Meal', name_fr: '2 Morceaux — Repas', description: 'Coleslaw, fries and BBQ sauce + 355ml drink', description_fr: 'Salade de chou, frites et sauce B.B.Q. + Boisson gazeuse 355ml', base_price: 11.99, category_id: 6, is_featured: true, display_order: 1 },
      { name: '3-Piece Chicken Meal', name_fr: '3 Morceaux — Repas', description: 'Coleslaw, fries and BBQ sauce + 355ml drink', base_price: 13.99, category_id: 6, display_order: 2 },
      { name: '4-Piece Chicken Meal', name_fr: '4 Morceaux — Repas', description: 'Coleslaw, fries and BBQ sauce + 355ml drink', base_price: 15.99, category_id: 6, display_order: 3 },
      { name: '8-Piece Chicken', name_fr: '8 Morceaux de Poulet', description: 'Coleslaw, fries and BBQ sauce + 3 soft drinks', base_price: 25.99, category_id: 6, display_order: 4 },
      { name: '12-Piece Chicken', name_fr: '12 Morceaux de Poulet', description: 'Coleslaw, fries and BBQ sauce + 3 soft drinks', base_price: 39.99, category_id: 6, display_order: 5 },
      { name: '12 Wings', name_fr: '12 Ailes de Poulet', description: 'Crispy chicken wings', base_price: 15.99, category_id: 6, display_order: 6 },
      { name: '18 Wings', name_fr: '18 Ailes de Poulet', description: 'Crispy chicken wings', base_price: 22.99, category_id: 6, display_order: 7 },
      { name: '30 Wings', name_fr: '30 Ailes de Poulet', description: 'Crispy chicken wings — party size', base_price: 33.99, category_id: 6, display_order: 8 },

      // === SALADS (category_id: 7) ===
      { name: 'Chef Salad', name_fr: 'Salade du Chef', description: 'Fresh garden chef salad', base_price: 9.95, category_id: 7, tags: JSON.stringify(['vegetarian']), display_order: 1 },
      { name: 'Caesar Salad', name_fr: 'Salade César', description: 'Classic Caesar salad with croutons and Parmesan', base_price: 10.95, category_id: 7, display_order: 2 },
      { name: 'Ground Beef Salad', name_fr: 'Salade Boeuf Haché', description: 'Salad topped with seasoned ground beef', base_price: 14.95, category_id: 7, display_order: 3 },
      { name: 'Greek Salad', name_fr: 'Salade Grecque', description: 'Classic Greek salad with feta, olives and house dressing', base_price: 12.95, category_id: 7, tags: JSON.stringify(['vegetarian']), display_order: 4 },

      // === CLUB SANDWICHES (category_id: 8) ===
      { name: 'Club Sandwich', name_fr: 'Club Sandwich', description: 'White bread, chicken, bacon, tomato and cheese. Served with fries and coleslaw.', base_price: 15.95, category_id: 8, display_order: 1 },
      { name: 'Club Vendredi', name_fr: 'Club Vendredi', description: 'Friday special club sandwich', base_price: 15.95, category_id: 8, display_order: 2 },
      { name: 'Grilled Chicken Club', name_fr: 'Club au Poulet Grillé', description: 'Club sandwich with grilled chicken breast', base_price: 16.95, category_id: 8, display_order: 3 },
      { name: 'Club-Burger', name_fr: 'Club-Burger', description: 'Triple-deck burger club. Served with fries, coleslaw and tartar sauce.', base_price: 16.95, category_id: 8, display_order: 4 },

      // === SNACKS (category_id: 9) ===
      { name: 'Toasted Hot Dog', name_fr: 'Hot-Dog Toasté', description: 'Classic toasted hot dog', base_price: 3.00, category_id: 9, display_order: 1 },
      { name: 'Michigan Hot Dog', name_fr: 'Hot-Dog Michigan Toasté', description: 'Hot dog topped with meat sauce — Montreal style', base_price: 4.75, category_id: 9, display_order: 2 },
      { name: 'Onion Rings', name_fr: 'Rondelles d\'Oignon', description: 'Golden crispy onion rings', base_price: 6.75, category_id: 9, display_order: 3 },
      { name: 'Fries', name_fr: 'Frites', description: 'Golden crispy fries', base_price: 4.49, category_id: 9, display_order: 4 },
      { name: 'Poutine Fries', name_fr: 'Frites Sauce', description: 'Fries with gravy and cheese curds', base_price: 7.99, category_id: 9, display_order: 5 },
      { name: '2 Vegetable Samosas', name_fr: '2 Samosas aux Légumes', description: 'Crispy homemade vegetable samosas', description_fr: 'Samosas croustillants faits maison aux légumes', base_price: 5.00, category_id: 9, tags: JSON.stringify(['vegetarian']), display_order: 6 },

      // === DRINKS (category_id: 10) ===
      { name: 'Soft Drink 355ml', name_fr: 'Boisson Gazeuse 355ml', description: 'Pepsi, Diet Pepsi, 7Up, Orange Crush, Ginger Ale', base_price: 1.95, category_id: 10, display_order: 1 },
      { name: 'Soft Drink 710ml', name_fr: 'Boisson Gazeuse 710ml', description: 'Large fountain soft drink', base_price: 3.00, category_id: 10, display_order: 2 },
      { name: 'Red Bull 250ml', name_fr: 'Red Bull 250ml', description: 'Red Bull Energy Drink', base_price: 4.50, category_id: 10, display_order: 3 },
      { name: 'Monster 473ml', name_fr: 'Monster 473ml', description: 'Monster Energy Drink', base_price: 4.50, category_id: 10, display_order: 4 },
      { name: 'Couronne 591ml', name_fr: 'Couronne 591ml', description: 'Couronne sparkling water', base_price: 3.00, category_id: 10, display_order: 5 },
      { name: 'Juice', name_fr: 'Jus Assortis', description: 'Assorted juices', base_price: 2.99, category_id: 10, display_order: 6 },
      { name: 'Chocolate Milk', name_fr: 'Lait au Chocolat', description: 'Cold chocolate milk', base_price: 2.99, category_id: 10, display_order: 7 },
      { name: 'Coffee', name_fr: 'Café', description: 'Hot coffee', base_price: 2.00, category_id: 10, display_order: 8 },

      // === DESSERTS (category_id: 11) ===
      { name: 'Black Forest Cake', name_fr: 'Gâteau Forêt Noire', description: 'Classic Black Forest cake with cherries and cream', base_price: 4.99, category_id: 11, display_order: 1 },
      { name: 'Cheesecake', name_fr: 'Gâteau au Fromage', description: 'Creamy New York style cheesecake', base_price: 5.99, category_id: 11, display_order: 2 },
      { name: 'Chocolate Cake', name_fr: 'Gâteau au Chocolat', description: 'Rich chocolate layer cake', base_price: 4.99, category_id: 11, display_order: 3 },
      { name: 'Lemon Tart', name_fr: 'Tarte au Citron', description: 'Tangy lemon tart with meringue', base_price: 4.99, category_id: 11, display_order: 4 },
      { name: 'Sugar Tart', name_fr: 'Tarte au Sucre', description: 'Traditional Quebec sugar pie', base_price: 4.99, category_id: 11, is_featured: true, display_order: 5 },

      // === FAMILY MEALS (category_id: 12) ===
      { name: 'Family Meal #1 — $40.99', name_fr: 'Repas Familial #1', description: '1 Large Pizza (Pepperoni or Fully Loaded or Vegetarian) + 6 pcs Fried Chicken + Fries + Coleslaw + BBQ Sauce', base_price: 40.99, category_id: 12, is_featured: true, display_order: 1 },
      { name: 'Family Meal #2 — $59.99', name_fr: 'Repas Familial #2', description: '2 Large Pizzas (Pepperoni or Fully Loaded or Vegetarian) + 6 pcs Fried Chicken + Fries + Coleslaw + BBQ Sauce + 2L Soft Drink', base_price: 59.99, category_id: 12, is_featured: true, display_order: 2 },
    ];

    const menuRows = items.map((item, idx) => ({
      id: `item-${String(idx + 1).padStart(4, '0')}-mambo5`,
      category_id: item.category_id,
      name: item.name,
      name_fr: item.name_fr || item.name,
      description: item.description || '',
      description_fr: item.description_fr || item.description || '',
      base_price: item.base_price,
      image_url: `https://res.cloudinary.com/mambo5/image/upload/menu/${item.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}.jpg`,
      thumbnail_url: null,
      is_available: true,
      is_featured: item.is_featured || false,
      is_halal: item.is_halal || false,
      preparation_time: item.category_id === 1 ? 25 : item.category_id === 3 ? 20 : 15,
      calories: null,
      allergens: JSON.stringify([]),
      tags: item.tags || JSON.stringify([]),
      display_order: item.display_order || 0,
      created_at: now,
      updated_at: now,
    }));

    await queryInterface.bulkInsert('menu_items', menuRows);

    // ─── 3. Pizza Variants (sizes) ─────────────────────────────────────────────
    // Pizza items are the first 15 items
    const pizzaPrices = {
      'Nature':                 [17.45, 23.95, 30.95, 35.95],
      'Pepperoni':              [18.75, 25.95, 33.95, 42.95],
      'Green Peppers & Mushrooms': [17.25, 24.95, 30.95, 39.95],
      'Fully Loaded':           [18.95, 27.95, 34.95, 43.95],
      'Vegetarian':             [18.95, 27.95, 36.95, 43.95],
      'Hawaiian':               [18.95, 27.95, 36.95, 44.95],
      'Greek':                  [19.95, 29.95, 39.95, 47.95],
      'Québécoise':             [20.95, 32.95, 39.95, 49.95],
      'House Special':          [20.95, 32.95, 42.95, 49.95],
      'Family Special':         [21.95, 34.95, 42.95, 49.95],
      'Meat Lover':             [21.95, 34.95, 42.95, 49.95],
      'Mexican':                [21.95, 34.95, 42.95, 49.95],
      'Delice':                 [21.95, 34.95, 42.95, 49.95],
      'Seafood':                [21.95, 34.95, 42.95, 49.95],
      'Shrimp':                 [21.95, 34.95, 42.95, 49.95],
    };
    const sizes = ['10"', '12"', '14"', '16"'];

    const variantRows = [];
    menuRows.filter(r => r.category_id === 1).forEach((pizzaRow, idx) => {
      const pizzaName = items[idx].name;
      const prices = pizzaPrices[pizzaName] || [17.45, 23.95, 30.95, 35.95];
      sizes.forEach((size, sIdx) => {
        variantRows.push({
          menu_item_id: pizzaRow.id,
          name: size,
          name_fr: size,
          price: prices[sIdx],
          is_available: true,
          display_order: sIdx + 1,
          created_at: now,
          updated_at: now,
        });
      });
    });

    // Sub variants (small 10" / large 14")
    menuRows.filter(r => r.category_id === 2).forEach(subRow => {
      const basePrice = items.find(i => i.name === menuRows.find(m => m.id === subRow.id)?.name)?.base_price || 16.95;
      const largePrice = basePrice + 2;
      variantRows.push(
        { menu_item_id: subRow.id, name: '10"', name_fr: '10"', price: basePrice, is_available: true, display_order: 1, created_at: now, updated_at: now },
        { menu_item_id: subRow.id, name: '14"', name_fr: '14"', price: largePrice, is_available: true, display_order: 2, created_at: now, updated_at: now },
      );
    });

    // Poutine variants (Small / Large)
    const poutineSmallLarge = { 'Traditional Poutine': [12.95, 16.95] };
    menuRows.filter(r => r.category_id === 5).forEach(pRow => {
      const pName = items.find(i => `item-${String(items.indexOf(i) + 1).padStart(4, '0')}-mambo5` === pRow.id)?.name || '';
      const prices = poutineSmallLarge[pName] || [12.95, 18.95];
      variantRows.push(
        { menu_item_id: pRow.id, name: 'Small', name_fr: 'Petite', price: prices[0], is_available: true, display_order: 1, created_at: now, updated_at: now },
        { menu_item_id: pRow.id, name: 'Large', name_fr: 'Grande', price: prices[1] || prices[0] + 5, is_available: true, display_order: 2, created_at: now, updated_at: now },
      );
    });

    // Salad size variants
    menuRows.filter(r => r.category_id === 7).forEach(sRow => {
      const basePrice = parseFloat(sRow.base_price);
      variantRows.push(
        { menu_item_id: sRow.id, name: 'Small', name_fr: 'Petite', price: basePrice, is_available: true, display_order: 1, created_at: now, updated_at: now },
        { menu_item_id: sRow.id, name: 'Large', name_fr: 'Grande', price: basePrice + 3, is_available: true, display_order: 2, created_at: now, updated_at: now },
      );
    });

    await queryInterface.bulkInsert('menu_item_variants', variantRows);

    // ─── 4. Admin User ─────────────────────────────────────────────────────────
    const password_hash = await bcrypt.hash('Mambo5Admin2024!', 12);
    await queryInterface.bulkInsert('users', [{
      id: 'admin-0000-mambo5-pizza-qc01',
      name: 'Admin',
      email: 'admin@mambo5pizza.ca',
      password_hash,
      role: 'admin',
      is_verified: true,
      phone: '514-374-3833',
      created_at: now,
      updated_at: now,
    }]);

    // ─── 5. Coupons ────────────────────────────────────────────────────────────
    await queryInterface.bulkInsert('coupons', [
      { code: 'ONLINE10', description: '10% off online orders', discount_type: 'percentage', discount_value: 10, min_order_amount: 15, max_discount: 20, max_uses: 9999, used_count: 0, is_active: true, created_at: now, updated_at: now },
      { code: 'WELCOME', description: 'Welcome discount — $5 off first order', discount_type: 'fixed', discount_value: 5, min_order_amount: 20, max_uses: 1000, used_count: 0, is_active: true, created_at: now, updated_at: now },
      { code: 'FAMILY15', description: '15% off family meals', discount_type: 'percentage', discount_value: 15, min_order_amount: 40, max_discount: 15, max_uses: 500, used_count: 0, is_active: true, created_at: now, updated_at: now },
      { code: 'PIZZA20', description: '$20 pizza deal', discount_type: 'fixed', discount_value: 5, min_order_amount: 25, max_uses: 200, used_count: 0, is_active: true, expires_at: new Date('2025-12-31'), created_at: now, updated_at: now },
    ]);

    // ─── 6. Sample Approved Reviews ────────────────────────────────────────────
    await queryInterface.bulkInsert('reviews', [
      { id: 'rev-0001-mambo5', user_id: 'admin-0000-mambo5-pizza-qc01', rating: 5, comment: 'Best pizza in Montreal! The Meat Lover is absolutely incredible. Fast delivery too!', is_approved: true, is_featured: true, created_at: now, updated_at: now },
      { id: 'rev-0002-mambo5', user_id: 'admin-0000-mambo5-pizza-qc01', rating: 5, comment: 'Incroyable! Le sous-marin spécial maison est magnifique. Je commande chaque semaine.', is_approved: true, is_featured: true, created_at: now, updated_at: now },
      { id: 'rev-0003-mambo5', user_id: 'admin-0000-mambo5-pizza-qc01', rating: 5, comment: 'Great place, great price for take out. $3 burger is amazing, unbeatable value in the city.', is_approved: true, is_featured: true, created_at: now, updated_at: now },
      { id: 'rev-0004-mambo5', user_id: 'admin-0000-mambo5-pizza-qc01', rating: 4, comment: 'Poutine is delicious! Very generous portions and always hot. Will definitely be back.', is_approved: true, is_featured: false, created_at: now, updated_at: now },
      { id: 'rev-0005-mambo5', user_id: 'admin-0000-mambo5-pizza-qc01', rating: 5, comment: 'Ordered the family meal deal — incredible value! Pizza was fresh and the chicken was perfectly crispy.', is_approved: true, is_featured: true, created_at: now, updated_at: now },
    ]);

    // ─── 7. Restaurant Settings ────────────────────────────────────────────────
    await queryInterface.bulkInsert('restaurant_settings', [
      { key: 'restaurant_name',      value: 'Pizza Mambo #5', type: 'string', created_at: now, updated_at: now },
      { key: 'phone',                value: '514-374-3833', type: 'string', created_at: now, updated_at: now },
      { key: 'address',              value: '3583, Boul. St-Catherine Est (Près Joliette), Montréal, QC', type: 'string', created_at: now, updated_at: now },
      { key: 'email',                value: 'info@mambo5pizza.ca', type: 'string', created_at: now, updated_at: now },
      { key: 'website',              value: 'mambo5pizza.ca', type: 'string', created_at: now, updated_at: now },
      { key: 'hours',                value: JSON.stringify({ mon: '10:00-01:00', tue: '10:00-01:00', wed: '10:00-01:00', thu: '10:00-01:00', fri: '10:00-02:00', sat: '10:00-02:00', sun: '11:00-01:00' }), type: 'json', created_at: now, updated_at: now },
      { key: 'delivery_fee',         value: '3.99', type: 'number', created_at: now, updated_at: now },
      { key: 'free_delivery_min',    value: '40.00', type: 'number', created_at: now, updated_at: now },
      { key: 'tax_rate',             value: '0.14975', type: 'number', created_at: now, updated_at: now },
      { key: 'online_discount',      value: '0.10', type: 'number', created_at: now, updated_at: now },
      { key: 'google_maps_url',      value: 'https://maps.google.com/?q=Pizza+Mambo+5+Montreal', type: 'string', created_at: now, updated_at: now },
      { key: 'whatsapp_number',      value: '15143743833', type: 'string', created_at: now, updated_at: now },
      { key: 'min_order_delivery',   value: '15.00', type: 'number', created_at: now, updated_at: now },
      { key: 'is_open',              value: 'true', type: 'boolean', created_at: now, updated_at: now },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('restaurant_settings', null, {});
    await queryInterface.bulkDelete('reviews', null, {});
    await queryInterface.bulkDelete('coupons', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('menu_item_variants', null, {});
    await queryInterface.bulkDelete('menu_items', null, {});
    await queryInterface.bulkDelete('categories', null, {});
  },
};
