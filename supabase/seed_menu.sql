-- Seed data for Poorna Curry Point & Restaurant, generated from the printed menu
-- Run AFTER schema.sql and AFTER you've inserted your outlets + profiles row.
-- Replace the outlet name below if you used a different one when inserting outlets.

do $$
declare
  v_outlet_id uuid;
  v_category_id uuid;
  v_product_id uuid;
begin
  select id into v_outlet_id from outlets where name = 'Poorna Curry Point & Restaurant' limit 1;
  if v_outlet_id is null then
    raise exception 'No outlet found with that name — insert your outlets row first';
  end if;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Soups', 0)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Manchow Soup', 40, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Clear Soup', 40, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Hot Garlic Soup', 40, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Manchow Soup', 50, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Clear Soup', 60, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Hot Garlic Soup', 70, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Starters', 1)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Aloo Manchurian', 60, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Manchurian', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Aloo 65', 70, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg 65', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Chilli', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Honey Chilli Potato', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Manchurian', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Crispy', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Crispy Corn', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Manchurian', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Chilli', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer 65', 170, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Schezwan', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Crispy', 190, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Pepper Paneer', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Gobi Manchurian', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Gobi 65', 110, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Gobi Chilli', 100, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Starters', 2)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Lemon Chicken', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken 555', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chilli Chicken', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Manchurian', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken 65 (Dry/Wet)', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Honey Chicken', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Hyderabadi Chicken Dry', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Fingers', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Pepper Chicken', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Majestic', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Dragon Chicken', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Crispy Chicken', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Drumsticks', 170, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Lollipop', 170, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kaju Chicken', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Fish Fingers', 210, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Fish 65', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Apollo Fish', 220, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chilli Prawns', 260, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Loose Prawns', 300, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg Chilli', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg Manchurian', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg 65', 100, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Tandoori', 3)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Hara Bara Kabab', 170, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Garlic Paneer Kabab', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Banjara Kabab', 190, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Achari Paneer Kabab', 190, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Tikka', 200, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Tandoori', 4)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Tandoori Chicken', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 250);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Garlic Kebab', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Banjara', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Ginger Chicken Kebab', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Tikka', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Malai Tikka', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Reshmi Kebab', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 200);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Kalmi Kebab', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 140);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Thangidi Kebab', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Full', 140);

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Roti', 5)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Rumali Roti', 15, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Tandoori Roti', 15, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Butter Roti', 20, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Garlic Roti', 30, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kulcha', 30, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Aloo Paratha', 40, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Paratha', 60, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Lacha Paratha', 30, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Plain Naan', 25, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Butter Naan', 30, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Garlic Naan', 35, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kothmir Naan', 35, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Curries', 6)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Dal Fry', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Dal Tadka', 110, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mixed Vegetable Curry', 150, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Kolhapuri', 160, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Kolhapuri', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Kadai', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Patiala', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Malai Kofta', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Masala', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Kofta', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Kolhapuri', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Patiala', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Matar Paneer', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Tikka Masala', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kaju Paneer Masala', 220, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Shahi Paneer', 250, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Curries', 7)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Butter Chicken', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Tikka Masala', 210, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Afghani Chicken', 230, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Fry', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Mughlai', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Kadai', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Do Pyaza', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Murghmusallam (Half)', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Murghmusallam (Full)', 500, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Methi', 190, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Andhra Chicken', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Telangana Chicken', 180, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Punjabi Chicken', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Kolhapuri', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Chatpata', 200, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Handi', 230, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Palak Chicken', 190, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Ghee Roast', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Patiala', 230, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Handi', 450, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Masala', 350, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Kadai', 320, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Fry', 370, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Ghee Roast', 400, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Prawns Masala', 350, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Prawns Kolhapuri', 300, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Apollo Fish Masala', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Apollo Fish Kolhapuri', 260, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Noodles', 8)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Noodles', 70, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Manchurian Noodles', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Schezwan Noodles', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Singapore Noodles', 110, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Noodles', 9)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg Noodles', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg Schezwan Noodles', 90, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Noodles', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Schezwan Noodles', 110, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Rice', 10)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Fried Rice', 70, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Manchurian Rice', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Fried Rice', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Schezwan Fried Rice', 90, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kaju Rice', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Fried Rice', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Schezwan Fried Rice', 110, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Garlic Fried Rice', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Jeera Rice', 90, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Curd Rice', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Steam Rice', 70, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Rice', 11)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Egg Fried Rice', 80, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Fried Rice', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Schezwan Fried Rice', 110, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Triple Rice', 130, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Hong Kong Chicken Rice', 130, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Veg Biryani', 12)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Veg Biryani', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mushroom Biryani', 100, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Paneer Biryani', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Kaju Biryani', 140, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Non-Veg Biryani', 13)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Dum Biryani (Single)', 120, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Plate', 80);
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Family Pack', 340);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Fry Biryani', 140, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Chicken Special Biryani', 170, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Biryani (Single)', 220, 2.5, 2.5)
    returning id into v_product_id;
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Plate', 200);
  insert into product_variants (product_id, name, price_delta)
    values (v_product_id, 'Family Pack', 630);
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Mutton Fry Biryani', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Apollo Fish Biryani', 250, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Prawns Biryani', 220, 2.5, 2.5)
    returning id into v_product_id;

  insert into categories (outlet_id, name, sort_order)
    values (v_outlet_id, 'Extras', 14)
    returning id into v_category_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Masala Papad', 30, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Fry Papad', 20, 2.5, 2.5)
    returning id into v_product_id;
  insert into products (outlet_id, category_id, name, base_price, cgst_rate, sgst_rate)
    values (v_outlet_id, v_category_id, 'Extra Salad', 10, 2.5, 2.5)
    returning id into v_product_id;

end $$;