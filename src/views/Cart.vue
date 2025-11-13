<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-4">🛒 ตะกร้าสินค้าของฉัน</h1>
        <v-btn color="primary" to="/shoppage">
            ย้อนกลับไปเลือกซื้อสินค้า
        </v-btn>
      </v-col>
    </v-row>

    <!-- Empty Cart -->
    <v-row v-if="cartItems.length === 0" class="justify-center">
      <v-col cols="12" md="6" class="text-center">
        <v-icon size="120" color="grey lighten-1">mdi-cart-outline</v-icon>
        <h2 class="mt-4 grey--text">ตะกร้าของคุณว่างเปล่า</h2>
        <v-btn color="primary" class="mt-4" to="/shoppage">เลือกซื้อสินค้า</v-btn>
      </v-col>
    </v-row>

    <!-- Cart Items -->
    <v-row v-else>
      <v-col cols="12" md="8">
        <v-card>
          <v-list three-line>
            <template v-for="(item, index) in cartItems">
              <v-list-item :key="item.id">
                <v-list-item-avatar size="100" tile>
                  <v-img :src="item.image"></v-img>
                </v-list-item-avatar>

                <v-list-item-content>
                  <v-list-item-title class="text-h6">{{ item.title }}</v-list-item-title>
                  <v-list-item-subtitle>{{ item.subtitle }}</v-list-item-subtitle>
                  
                  <div class="d-flex align-center mt-3">
                    <span class="text-h6 font-weight-bold primary--text mr-4">
                      ฿{{ formatPrice(item.price) }}
                    </span>
                    
                    <v-btn icon small @click="decreaseQty(item)">
                      <v-icon>mdi-minus</v-icon>
                    </v-btn>
                    
                    <v-text-field
                      :value="item.quantity"
                      @input="updateQty(item, $event)"
                      type="number"
                      min="1"
                      style="max-width: 80px"
                      class="mx-2"
                      dense
                      hide-details
                    ></v-text-field>
                    
                    <v-btn icon small @click="increaseQty(item)">
                      <v-icon>mdi-plus</v-icon>
                    </v-btn>

                    <v-spacer></v-spacer>
                    
                    <span class="text-h6 font-weight-bold">
                      ฿{{ formatPrice(item.price * item.quantity) }}
                    </span>
                  </div>
                </v-list-item-content>

                <v-list-item-action>
                  <v-btn icon color="red" @click="removeItem(item.id)">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </v-list-item-action>
              </v-list-item>
              
              <v-divider v-if="index < cartItems.length - 1" :key="`div-${item.id}`"></v-divider>
            </template>
          </v-list>
        </v-card>
      </v-col>

      <!-- Summary Card -->
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>สรุปคำสั่งซื้อ</v-card-title>
          <v-divider></v-divider>
          
          <v-card-text>
            <!-- แสดงข้อผิดพลาดตอนสั่งซื้อ ถ้ามี -->
            <v-alert v-if="submitError" type="error" dense outlined class="mb-3">
              {{ submitError }}
            </v-alert>

            <div class="d-flex justify-space-between mb-2">
              <span>จำนวนสินค้า:</span>
              <span>{{ cartCount }} ชิ้น</span>
            </div>
            
            <div class="d-flex justify-space-between mb-2">
              <span>ยอดรวม:</span>
              <span>฿{{ formatPrice(cartTotal) }}</span>
            </div>
            
            <v-divider class="my-3"></v-divider>
            
            <div class="d-flex justify-space-between text-h6 font-weight-bold">
              <span>ยอดรวมทั้งหมด:</span>
              <span class="primary--text">฿{{ formatPrice(cartTotal) }}</span>
            </div>
          </v-card-text>
          
          <v-card-actions class="flex-column pa-4">
            <v-btn color="primary" block large @click="checkout" :loading="submitting" :disabled="submitting || cartItems.length === 0">
              สั่งซื้อ
            </v-btn>
            <v-btn text block class="mt-2" @click="clearAllCart">
              ล้างตะกร้า
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'CartPage',
  data() {
    return {
      submitting: false,
      submitError: ''
    }
  },
  computed: {
    ...mapGetters(['cartItems', 'cartCount', 'cartTotal'])
  },
  methods: {
    ...mapActions(['removeFromCart', 'updateQuantity', 'clearCart']),
    
    formatPrice(val) {
      if (val === undefined || val === null || val === '') return '0'
      const n = Number(val)
      return Number.isNaN(n) ? String(val) : n.toLocaleString()
    },
    
    removeItem(id) {
      if (confirm('ต้องการลบสินค้าชิ้นนี้ออกจากตะกร้าหรือไม่?')) {
        this.removeFromCart(id)
      }
    },
    
    updateQty(item, newQty) {
      const qty = parseInt(newQty)
      if (qty > 0) {
        this.updateQuantity({ productId: item.id, quantity: qty })
      }
    },
    
    increaseQty(item) {
      this.updateQuantity({ productId: item.id, quantity: item.quantity + 1 })
    },
    
    decreaseQty(item) {
      if (item.quantity > 1) {
        this.updateQuantity({ productId: item.id, quantity: item.quantity - 1 })
      }
    },
    
    clearAllCart() {
      if (confirm('ต้องการล้างสินค้าทั้งหมดในตะกร้าหรือไม่?')) {
        this.clearCart()
      }
    },

    saveOrderHistory() {
      try {
        // สร้างข้อมูล order
        const userId = localStorage.getItem('User') || 'guest'
        const orderId = 'ORD' + Date.now() // สร้าง ID แบบง่ายๆ
        
        const newOrder = {
          id: orderId,
          userId: userId,
          status: 'pending',
          createdAt: new Date().toISOString(),
          totalAmount: this.cartTotal,
          totalItems: this.cartCount,
          items: this.cartItems.map(item => ({
            productId: item.id,
            name: item.title,
            price: item.price,
            quantity: item.quantity,
            total: item.price * item.quantity,
            image: item.image
          }))
        }
        
        // ดึงประวัติเก่า
        const existingOrders = JSON.parse(localStorage.getItem('order_history') || '[]')
        
        // เพิ่ม order ใหม่
        existingOrders.unshift(newOrder) // ใส่ด้านบนสุด
        
        // เก็บเฉพาะ 50 รายการล่าสุด
        if (existingOrders.length > 50) {
          existingOrders.splice(50)
        }
        
        // บันทึกกลับ localStorage
        localStorage.setItem('order_history', JSON.stringify(existingOrders))
        
        console.log('✅ บันทึกประวัติการสั่งซื้อแล้ว:', newOrder)
      } catch (error) {
        console.error('❌ ไม่สามารถบันทึกประวัติการสั่งซื้อได้:', error)
      }
    },
    
    async checkout() {
      if (this.cartItems.length === 0 || this.submitting) return
      this.submitError = ''
      this.submitting = true
      try {
        // เตรียมข้อมูลคำสั่งซื้อสำหรับส่งเข้า backend
        // const userId = localStorage.getItem('User') || (this.$cookies && this.$cookies.get ? this.$cookies.get('User') : null) || 'guest'
        
        // แสดงข้อมูลที่จะส่งไป backend สำหรับดีบัก
        console.log('Cart items to order:', this.cartItems)
        
        // ส่งคำสั่งซื้อแยกตามสินค้าแต่ละตัว ตาม backend API ที่รับ userId และ quantity
        const orderPromises = this.cartItems.map(item => {
          const payload = {
            quantity: item.quantity
          }
          const url = `http://localhost:3000/api/v1/products/${item.id}/orders`
          console.log(`Sending order for product ${item.id}:`, payload, 'to URL:', url)
          return this.axios.post(url, payload)
        })

        // รอให้ทุกคำสั่งซื้อส่งเสร็จ
        const results = await Promise.all(orderPromises)

        // บันทึกประวัติการสั่งซื้อใน localStorage
        this.saveOrderHistory()
        
        // สำเร็จ: แจ้งเตือน เคลียร์ตะกร้า และกลับไปหน้าร้านค้า
        const totalOrders = results.length
        alert(`สั่งซื้อสำเร็จ!\nส่งคำสั่งซื้อ ${totalOrders} รายการ\nยอดรวม: ฿${this.formatPrice(this.cartTotal)} บาท`)
        this.clearCart()
        this.$router.push('/shoppage')
      } catch (err) {
        console.error('Checkout error:', err)
        console.error('Error details:', err.response?.data || err.message)
        
        let errorMessage = 'ไม่สามารถบันทึกคำสั่งซื้อได้'
        
        if (err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
          errorMessage = 'ไม่สามารถเชื่อมต่อ API Server ได้ กรุณาเช็ค:\n• API Server ทำงานที่ http://localhost:3000\n• เครือข่ายอินเทอร์เน็ต'
        } else if (err.response?.status === 400) {
          errorMessage = `ข้อมูลไม่ถูกต้อง: ${err.response.data?.message || 'กรุณาตรวจสอบข้อมูลสินค้า'}`
        } else if (err.response?.status === 404) {
          errorMessage = 'ไม่พบ API endpoint หรือสินค้าที่ต้องการสั่งซื้อ'
        } else if (err.response?.status >= 500) {
          const serverError = err.response?.data?.error || err.response?.data?.message || 'ไม่ทราบสาเหตุ'
          errorMessage = `เซิร์ฟเวอร์มีปัญหา: ${serverError}\n\nกรุณาตรวจสอบ Backend Server และลองใหม่`
        }
        
        this.submitError = errorMessage
        alert(`เกิดข้อผิดพลาดระหว่างสั่งซื้อ\n\n${errorMessage}`)
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>

<style scoped>
.v-text-field input[type="number"] {
  text-align: center;
}
</style>
