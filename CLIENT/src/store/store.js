import { create } from "zustand";
import axios from "axios";

export const StateManagement = create((set) => ({
  AuthStatus: false,
  product: [],
  perfumes: [],
  shirts: [],
  earbuds: [],
  watches: [],
  shoes: [],
  mobiles: [],
  SingleProduct: null,
  item: [],

  // ===================== AUTH =====================
  Signup: async (d) => {
    try {
      let res = await axios.post("http://localhost:8000/api/auth/signup", d);
      set({ AuthStatus: res.data.status });
      console.log(res.data);
      alert(res.data.msg);
    } catch (e) {
      console.error("Signup error:", e);
      alert("Signup error: " + (e.response?.data?.msg || e.message));
      set({ AuthStatus: false });
    }
  },

  Signin: async (a) => {
    try {
      let res = await axios.post("http://localhost:8000/api/auth/signin", a);
      set({ AuthStatus: res.data.status });
      console.log(res.data);
      alert(res.data.msg);
    } catch (e) {
      console.error("Signin error:", e);
      alert("Signin error: " + (e.response?.data?.msg || e.message));
      set({ AuthStatus: false });
    }
  },

  // ===================== PRODUCT =====================
  GetProduct: async () => {
    try {
      let res = await axios.get("http://localhost:8000/api/getproduct");
      set({
        product: res.data.product,
        perfumes: res.data.perfumes,
        watches: res.data.watches,
        earbuds: res.data.earbuds,
        mobiles: res.data.mobiles,
        shirts: res.data.shirts,
        shoes: res.data.shoes,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      alert("Error fetching products: " + (error.response?.data?.msg || error.message));
    }
  },

  GetSingleProduct: async (id) => {
    try {
      let res = await axios.get(`http://localhost:8000/api/single/product/${id}`);
      set({ SingleProduct: res.data.data });
    } catch (error) {
      console.error("Error fetching product:", error);
      alert("Error fetching product: " + (error.response?.data?.msg || error.message));
    }
  },

  // ===================== CART =====================
  addCart: async (id) => {
    try {
      let res = await axios.post("http://localhost:8000/api/cart/postcart", { id });
      alert(res.data.msg);

      // refresh cart after adding
      let updated = await axios.get("http://localhost:8000/api/cart/getcart");
      set({ item: updated.data });
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding to cart: " + (error.response?.data?.msg || error.message));
    }
  },

  getAllCart: async () => {
    try {
      let res = await axios.get("http://localhost:8000/api/cart/getcart");
      console.log("Fetched Cart:", res.data);
      set({ item: res.data });
    } catch (error) {
      console.error("Error fetching cart:", error);
      alert("Error fetching cart: " + (error.response?.data?.msg || error.message));
    }
  },

  removeCart: async (id) => {
  try {
    let r =  await axios.delete(`http://localhost:8000/api/cart/delcart/${id}`);

    alert(r.data.msg)
 
    
  } catch (error) {
    console.error("Error removing cart:", error);
    alert("Error removing cart: " + (error.response?.data?.msg || error.message));
  }
},


  // ===================== ORDER =====================
  OrderCart: async (orderData) => {
    try {
      let r = await axios.post("http://localhost:8000/api/order/postorder", orderData);
      alert(r.data.msg);
    } catch (error) {
      console.error("Order error:", error);
      alert("Error placing order: " + (error.response?.data?.msg || error.message));
    }
  },
}));
