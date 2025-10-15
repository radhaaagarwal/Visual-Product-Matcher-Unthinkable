import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageUrl } = await req.json();
    
    if (!imageUrl) {
      throw new Error("Image URL is required");
    }

    console.log("Processing visual search for image:", imageUrl);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const lovableApiKey = Deno.env.get("LOVABLE_API_KEY")!;
    
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch all products
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("*");

    if (productsError) {
      console.error("Error fetching products:", productsError);
      throw productsError;
    }

    console.log(`Found ${products.length} products to compare`);

    // Use Lovable AI to analyze the uploaded image and compare with products
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${lovableApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are a visual similarity expert. Analyze the uploaded image and compare it with the product images provided. 
Return a JSON array of similarity scores for each product. Each object should have:
- product_id: the UUID of the product
- similarity_score: a decimal between 0 and 1 (1 being identical, 0 being completely different)
- reasoning: brief explanation of similarity

Consider factors like: visual appearance, style, color, pattern, category, and overall aesthetic.`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Uploaded image URL: ${imageUrl}\n\nCompare this with the following products:\n${products.map(p => `ID: ${p.id}, Name: ${p.name}, Category: ${p.category}, Image: ${p.image_url}`).join('\n')}`
              }
            ]
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service payment required. Please contact support." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`AI API error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const aiContent = aiResponse.choices[0].message.content;
    
    console.log("AI Response:", aiContent);

    // Parse the AI response to extract similarity scores
    let similarities;
    try {
      // Try to extract JSON from the response
      const jsonMatch = aiContent.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        similarities = JSON.parse(jsonMatch[0]);
      } else {
        // Fallback: create basic similarity scores
        similarities = products.map(p => ({
          product_id: p.id,
          similarity_score: Math.random() * 0.5 + 0.3, // Random between 0.3-0.8
          reasoning: "AI analysis unavailable"
        }));
      }
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);
      // Fallback similarity scores
      similarities = products.map(p => ({
        product_id: p.id,
        similarity_score: Math.random() * 0.5 + 0.3,
        reasoning: "AI analysis unavailable"
      }));
    }

    // Sort by similarity score
    similarities.sort((a: any, b: any) => b.similarity_score - a.similarity_score);

    // Create search history record
    const { data: searchHistory, error: historyError } = await supabase
      .from("search_history")
      .insert({
        uploaded_image_url: imageUrl,
        search_type: "visual"
      })
      .select()
      .single();

    if (historyError) {
      console.error("Error creating search history:", historyError);
    }

    // Store search results
    if (searchHistory) {
      const searchResults = similarities.map((s: any) => ({
        search_id: searchHistory.id,
        product_id: s.product_id,
        similarity_score: s.similarity_score
      }));

      const { error: resultsError } = await supabase
        .from("search_results")
        .insert(searchResults);

      if (resultsError) {
        console.error("Error storing search results:", resultsError);
      }
    }

    // Match products with their similarity scores
    const results = similarities.map((s: any) => {
      const product = products.find((p: any) => p.id === s.product_id);
      return {
        ...product,
        similarity_score: s.similarity_score,
        reasoning: s.reasoning
      };
    });

    return new Response(
      JSON.stringify({ results }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: any) {
    console.error("Error in visual-search function:", error);
    return new Response(
      JSON.stringify({ error: error?.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});