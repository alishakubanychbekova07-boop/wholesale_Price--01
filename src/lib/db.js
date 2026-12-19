import { supabase } from "./supabase";

// ===== ТОВАРЫ (общие для всех пользователей) =====
export async function fetchProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createProduct(product) {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateProduct(id, updates) {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProduct(id) {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);
  if (error) throw error;
}

// ===== ОТЗЫВЫ =====
export async function fetchReviews(productId = null) {
  let query = supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  if (productId != null) {
    query = query.eq("product_id", productId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function createReview(review) {
  const { data, error } = await supabase
    .from("reviews")
    .insert([review])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function setReviewApproved(id, isApproved) {
  const { data, error } = await supabase
    .from("reviews")
    .update({ is_approved: Boolean(isApproved) })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteReview(id) {
  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", id);
  if (error) throw error;
}

// ===== ПОЛЬЗОВАТЕЛИ / ПРОФИЛИ =====
export async function fetchProfiles() {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, role, updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function updateProfileRole(id, role) {
  const { data, error } = await supabase
    .from("profiles")
    .update({ role, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}