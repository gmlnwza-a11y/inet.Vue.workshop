import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

// ฟังก์ชันสำหรับโหลดข้อมูล cart จาก localStorage
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('shopping_cart')
    return savedCart ? JSON.parse(savedCart) : []
  } catch (error) {
    console.error('Error loading cart from localStorage:', error)
    return []
  }
}

// ฟังก์ชันสำหรับบันทึกข้อมูล cart ลง localStorage
const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem('shopping_cart', JSON.stringify(cart))
  } catch (error) {
    console.error('Error saving cart to localStorage:', error)
  }
}

export default new Vuex.Store({
  state: {
    cart: loadCartFromStorage() // โหลดข้อมูลจาก localStorage เมื่อเริ่มต้น
  },
  getters: {
    cartItems: state => state.cart,
    cartCount: state => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: state => state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  },
  mutations: {
    ADD_TO_CART(state, { product, quantity }) {
      const existing = state.cart.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        state.cart.push({ ...product, quantity })
      }
      // บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
      saveCartToStorage(state.cart)
    },
    REMOVE_FROM_CART(state, productId) {
      const index = state.cart.findIndex(item => item.id === productId)
      if (index !== -1) {
        state.cart.splice(index, 1)
      }
      // บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
      saveCartToStorage(state.cart)
    },
    UPDATE_CART_QUANTITY(state, { productId, quantity }) {
      const item = state.cart.find(item => item.id === productId)
      if (item && quantity > 0) {
        item.quantity = quantity
      }
      // บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
      saveCartToStorage(state.cart)
    },
    CLEAR_CART(state) {
      state.cart = []
      // บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
      saveCartToStorage(state.cart)
    }
  },
  actions: {
    addToCart({ commit }, payload) {
      commit('ADD_TO_CART', payload)
    },
    removeFromCart({ commit }, productId) {
      commit('REMOVE_FROM_CART', productId)
    },
    updateQuantity({ commit }, payload) {
      commit('UPDATE_CART_QUANTITY', payload)
    },
    clearCart({ commit }) {
      commit('CLEAR_CART')
    }
  },
  modules: {
  }
})
