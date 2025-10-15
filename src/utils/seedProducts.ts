import { supabase } from "@/integrations/supabase/client";

const sampleProducts = [
  // Fashion - Dresses
  { name: "Floral Maxi Dress", category: "Dresses", description: "Elegant flowing dress with floral print", image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", price: 89.99, brand: "StyleHub" },
  { name: "Little Black Dress", category: "Dresses", description: "Classic LBD perfect for any occasion", image_url: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500", price: 79.99, brand: "Elegance" },
  { name: "Summer Sundress", category: "Dresses", description: "Light and breezy cotton sundress", image_url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500", price: 59.99, brand: "SunnyDays" },
  { name: "Evening Gown", category: "Dresses", description: "Sophisticated floor-length gown", image_url: "https://images.unsplash.com/photo-1566174053071-7fdb8ec4bc68?w=500", price: 199.99, brand: "Luxe" },
  { name: "Wrap Dress", category: "Dresses", description: "Flattering wrap style dress", image_url: "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=500", price: 69.99, brand: "ChicWear" },
  
  // Fashion - Tops
  { name: "White Button-Up Shirt", category: "Tops", description: "Crisp white cotton shirt", image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", price: 49.99, brand: "Classic" },
  { name: "Striped T-Shirt", category: "Tops", description: "Casual striped cotton tee", image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", price: 29.99, brand: "CasualCo" },
  { name: "Silk Blouse", category: "Tops", description: "Luxurious silk blouse", image_url: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500", price: 89.99, brand: "SilkStyle" },
  { name: "Crop Top", category: "Tops", description: "Trendy fitted crop top", image_url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500", price: 34.99, brand: "TrendSet" },
  { name: "Turtleneck Sweater", category: "Tops", description: "Cozy knit turtleneck", image_url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500", price: 64.99, brand: "Warmth" },
  
  // Fashion - Bottoms
  { name: "High-Waist Jeans", category: "Bottoms", description: "Classic blue denim jeans", image_url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500", price: 79.99, brand: "DenimCo" },
  { name: "Pleated Skirt", category: "Bottoms", description: "Midi pleated skirt", image_url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500", price: 54.99, brand: "Feminine" },
  { name: "Leather Pants", category: "Bottoms", description: "Edgy faux leather pants", image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500", price: 99.99, brand: "EdgeWear" },
  { name: "Cargo Shorts", category: "Bottoms", description: "Casual utility shorts", image_url: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500", price: 44.99, brand: "Outdoor" },
  { name: "Wide Leg Trousers", category: "Bottoms", description: "Elegant wide-leg pants", image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500", price: 89.99, brand: "Professional" },
  
  // Accessories - Bags
  { name: "Leather Tote Bag", category: "Bags", description: "Spacious leather tote", image_url: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500", price: 129.99, brand: "LeatherLux" },
  { name: "Crossbody Bag", category: "Bags", description: "Compact crossbody purse", image_url: "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=500", price: 69.99, brand: "OnTheGo" },
  { name: "Backpack", category: "Bags", description: "Stylish urban backpack", image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", price: 89.99, brand: "UrbanStyle" },
  { name: "Clutch Purse", category: "Bags", description: "Evening clutch bag", image_url: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500", price: 59.99, brand: "Evening" },
  { name: "Messenger Bag", category: "Bags", description: "Canvas messenger bag", image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", price: 74.99, brand: "Commuter" },
  
  // Accessories - Shoes
  { name: "White Sneakers", category: "Shoes", description: "Classic white trainers", image_url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", price: 89.99, brand: "SportStyle" },
  { name: "Black Heels", category: "Shoes", description: "Elegant stiletto heels", image_url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500", price: 99.99, brand: "Heels&Co" },
  { name: "Ankle Boots", category: "Shoes", description: "Leather ankle boots", image_url: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500", price: 149.99, brand: "BootCraft" },
  { name: "Loafers", category: "Shoes", description: "Classic leather loafers", image_url: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500", price: 119.99, brand: "Classic" },
  { name: "Sandals", category: "Shoes", description: "Summer leather sandals", image_url: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500", price: 64.99, brand: "SummerFeet" },
  
  // Accessories - Jewelry
  { name: "Gold Necklace", category: "Jewelry", description: "Delicate gold chain necklace", image_url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500", price: 159.99, brand: "GoldCraft" },
  { name: "Silver Earrings", category: "Jewelry", description: "Sterling silver hoops", image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500", price: 79.99, brand: "SilverStyle" },
  { name: "Pearl Bracelet", category: "Jewelry", description: "Freshwater pearl bracelet", image_url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500", price: 89.99, brand: "PearlLux" },
  { name: "Diamond Ring", category: "Jewelry", description: "Solitaire diamond ring", image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500", price: 999.99, brand: "Diamonds" },
  { name: "Watch", category: "Jewelry", description: "Minimalist wristwatch", image_url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500", price: 199.99, brand: "TimeStyle" },
  
  // Outerwear
  { name: "Denim Jacket", category: "Outerwear", description: "Classic blue denim jacket", image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", price: 89.99, brand: "DenimCo" },
  { name: "Leather Jacket", category: "Outerwear", description: "Black leather biker jacket", image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", price: 249.99, brand: "Rebel" },
  { name: "Trench Coat", category: "Outerwear", description: "Beige trench coat", image_url: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500", price: 179.99, brand: "Classic" },
  { name: "Puffer Jacket", category: "Outerwear", description: "Warm puffer jacket", image_url: "https://images.unsplash.com/photo-1544923408-75c5cef46f45?w=500", price: 129.99, brand: "WarmUp" },
  { name: "Blazer", category: "Outerwear", description: "Tailored black blazer", image_url: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500", price: 159.99, brand: "Professional" },
  
  // More categories
  { name: "Sunglasses", category: "Accessories", description: "Classic aviator sunglasses", image_url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500", price: 149.99, brand: "SunStyle" },
  { name: "Baseball Cap", category: "Accessories", description: "Casual cotton cap", image_url: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500", price: 29.99, brand: "CapCo" },
  { name: "Scarf", category: "Accessories", description: "Silk printed scarf", image_url: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=500", price: 44.99, brand: "SilkStyle" },
  { name: "Belt", category: "Accessories", description: "Leather dress belt", image_url: "https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=500", price: 54.99, brand: "LeatherCraft" },
  { name: "Wallet", category: "Accessories", description: "Minimalist leather wallet", image_url: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500", price: 69.99, brand: "Minimal" },
  
  // Athletic wear
  { name: "Yoga Pants", category: "Activewear", description: "High-waist leggings", image_url: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500", price: 59.99, brand: "ActiveFit" },
  { name: "Sports Bra", category: "Activewear", description: "Supportive sports bra", image_url: "https://images.unsplash.com/photo-1618677831916-f3b8b1805075?w=500", price: 39.99, brand: "FitWear" },
  { name: "Running Shorts", category: "Activewear", description: "Lightweight running shorts", image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", price: 34.99, brand: "Runner" },
  { name: "Hoodie", category: "Activewear", description: "Cozy athletic hoodie", image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", price: 64.99, brand: "Comfort" },
  { name: "Track Jacket", category: "Activewear", description: "Zip-up track jacket", image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500", price: 74.99, brand: "SportStyle" },
  
  // Swimwear
  { name: "One-Piece Swimsuit", category: "Swimwear", description: "Classic black swimsuit", image_url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500", price: 79.99, brand: "Swim" },
  { name: "Bikini Set", category: "Swimwear", description: "Two-piece bikini set", image_url: "https://images.unsplash.com/photo-1588447575462-d121f5bce2d2?w=500", price: 69.99, brand: "BeachWear" },
  { name: "Board Shorts", category: "Swimwear", description: "Men's board shorts", image_url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500", price: 49.99, brand: "Surf" },
  { name: "Rash Guard", category: "Swimwear", description: "UV protection rash guard", image_url: "https://images.unsplash.com/photo-1580657018950-c7f7d6a6d990?w=500", price: 54.99, brand: "SunSafe" },
  { name: "Cover-Up", category: "Swimwear", description: "Beach cover-up dress", image_url: "https://images.unsplash.com/photo-1566174053447-9e731c0e80c5?w=500", price: 44.99, brand: "BeachStyle" },
  
  // Formal wear
  { name: "Tuxedo", category: "Formal", description: "Classic black tuxedo", image_url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500", price: 399.99, brand: "Formal" },
  { name: "Cocktail Dress", category: "Formal", description: "Elegant cocktail dress", image_url: "https://images.unsplash.com/photo-1566174053447-9e731c0e80c5?w=500", price: 149.99, brand: "Evening" },
  { name: "Dress Shirt", category: "Formal", description: "White dress shirt", image_url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", price: 79.99, brand: "Professional" },
];

export const seedProducts = async () => {
  try {
    console.log("Starting product seed...");
    
    // Check if products already exist
    const { data: existingProducts, error: checkError } = await supabase
      .from("products")
      .select("id")
      .limit(1);

    if (checkError) {
      console.error("Error checking existing products:", checkError);
      return { success: false, error: checkError.message };
    }

    if (existingProducts && existingProducts.length > 0) {
      console.log("Products already seeded");
      return { success: true, message: "Products already exist" };
    }

    // Insert sample products
    const { data, error } = await supabase
      .from("products")
      .insert(sampleProducts)
      .select();

    if (error) {
      console.error("Error seeding products:", error);
      return { success: false, error: error.message };
    }

    console.log(`Successfully seeded ${data.length} products`);
    return { success: true, count: data.length };
  } catch (error: any) {
    console.error("Unexpected error during seeding:", error);
    return { success: false, error: error.message };
  }
};
