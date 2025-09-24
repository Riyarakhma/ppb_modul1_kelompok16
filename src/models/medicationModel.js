import { supabase } from "../config/supabaseClient.js"; 
export const MedicationModel = { 
async getAll({ search = "", page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    let query = supabase
      .from("medications")
      .select(
        "id, sku, name, description, price, quantity, category_id, supplier_id",
        { count: "exact" }
      )
      .range(offset, offset + limit - 1);

    if (search) {
      query = query.ilike("name", `%${search}%`);
    }

    const { data, error, count } = await query;
    if (error) throw error;

    return {
      data,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };
  },

async getById(id) { 
const { data, error } = await supabase 
.from("medications") 
.select( 
` 
id, sku, name, description, price, quantity, 
categories ( id, name ), 
suppliers ( id, name, email, phone ), 
` 
) 
.eq("id", id) 
.single(); 
if (error) throw error; 
return data; 
}, 


async create(payload) { 
const { data, error } = await supabase 
.from("medications") 
.insert([payload]) 
.select(); 

if (payload.price === undefined || isNaN(payload.price) || payload.price <= 0) {
        throw new Error("Harga harus berupa angka dan lebih dari 0");
      }
      if (payload.quantity === undefined || isNaN(payload.quantity) || payload.quantity < 0) {
        throw new Error("Stok tidak boleh kosong atau negatif");
      }

if (error) throw error; 
return data[0]; 
}, 



async update(id, payload) { 
const { data, error } = await supabase 
.from("medications") 
.update(payload) 
.eq("id", id) 
.select(); 
if (error) throw error; 
return data[0]; 
}, 
async remove(id) { 
const { error } = await supabase.from("medications").delete().eq("id", id); 
if (error) throw error; 
return { success: true }; 
}, 

async Search (){
const {data, error} = await supabase

    .form ("medications")
    .select ("*")
    .ilike ("name", '%${keyword$}%');

        if (error) throw error;
        return data; 
},
 async Total() {
  const { data, error } = await supabase
    .from("medications")
    .select("quantity");

  if (error) throw new Error(error.message);

  // Hitung jumlah total quantity menggunakan reduce
  const totalQuantity = data.reduce((sum, record) => {
    return sum + (record.quantity ?? 0);
  }, 0);

  return totalQuantity;
}

    
    
};

