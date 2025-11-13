<template>
  <v-container>
    <h2 class="mb-4">📦 ประวัติคำสั่งซื้อ</h2>
    <v-btn color="primary" to="/shoppage" class="mb-4">กลับไปช้อป</v-btn>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <v-progress-circular indeterminate></v-progress-circular>
      <p class="mt-2">กำลังโหลด...</p>
    </div>

    <!-- Empty -->
    <div v-else-if="flattenedItems.length === 0" class="text-center my-5">
      <p class="grey--text">ยังไม่มีคำสั่งซื้อ</p>
      <v-btn color="primary" to="/shoppage">เลือกซื้อสินค้า</v-btn>
    </div>

    <!-- Orders Table -->
    <v-card v-else>
      <v-simple-table>
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-left">ลำดับ</th>
              <th class="text-left">ชื่อสินค้า</th>
              <th class="text-center">จำนวน</th>
              <th class="text-right">ราคา/ชิ้น</th>
              <th class="text-right">ราคารวม</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in flattenedItems" :key="index">
              <td>{{ index + 1 }}</td>
              <td>{{ item.name }}</td>
              <td class="text-center">{{ item.quantity }}</td>
              <td class="text-right">฿{{ formatPrice(item.price) }}</td>
              <td class="text-right font-weight-bold">฿{{ formatPrice(item.total) }}</td>
            </tr>
            <tr>
              <td colspan="4" class="text-right font-weight-bold">ยอดรวมทั้งหมด:</td>
              <td class="text-right font-weight-bold primary--text text-h6">
                ฿{{ formatPrice(grandTotal) }}
              </td>
            </tr>
          </tbody>
        </template>
      </v-simple-table>
    </v-card>
  </v-container>
</template>

<script>
export default {
  name: 'OrderPage',
  data() {
    return {
      orders: [],
      loading: false,
      processedItems: [] // เก็บข้อมูล items ที่ประมวลผลแล้ว
    }
  },
  computed: {
    flattenedItems() {
      return this.processedItems
    },
    
    grandTotal() {
      // คำนวณยอดรวมทั้งหมด
      return this.flattenedItems.reduce((sum, item) => sum + (item.total || 0), 0)
    }
  },
  async mounted() {
    console.log('🔥 OrderPage mounted')
    console.log('🔧 this.axios:', !!this.axios)
    console.log('📊 Initial orders:', this.orders)
    await this.fetchOrders()
  },
  methods: {
    async fetchOrders() {
      console.log('🔄 fetchOrders() called')
      console.log('📊 Current orders before fetch:', this.orders)
      
      this.loading = true
      console.log('⏳ Loading set to true')
      
      // ใส่ข้อมูล Demo ก่อนเพื่อให้แน่ใจว่าจะมีข้อมูลแสดง
      this.orders = this.getDemoOrders()
      console.log('🎭 Demo Data set:', this.orders)
      console.log('📊 Orders length:', this.orders?.length)
      
      // ประมวลผลข้อมูลเป็น items
      await this.processOrders()
      
      // จบการโหลดเร็วๆ เพื่อดูว่าข้อมูล Demo แสดงหรือไม่
      setTimeout(() => {
        this.loading = false
        console.log('✅ Loading finished - should show data now')
        console.log('📊 Final orders:', this.orders)
        console.log('📊 processedItems:', this.processedItems)
      }, 1000)
      
      // ลองเรียก API (ถ้ามี)
      if (this.axios) {
        try {
          console.log('🌐 Calling API...')
          const response = await this.axios.get(`http://localhost:3000/api/v1/orders`)
          console.log('📡 API Response:', response.data)
          
          if (response.data && response.data.length > 0) {
            this.orders = response.data
            console.log('✅ Updated from API:', this.orders.length, 'orders')
            // ประมวลผลข้อมูลใหม่จาก API
            await this.processOrders()
          }
        } catch (err) {
          console.error('❌ API Error:', err.message)
        }
      } else {
        console.log('⚠️ this.axios is not available')
      }
    },

    async processOrders() {
      console.log('🔄 Processing orders to items...')
      
      if (!this.orders || !Array.isArray(this.orders)) {
        console.log('❌ orders ไม่ใช่ array หรือ undefined')
        this.processedItems = []
        return
      }
      
      const items = []
      
      for (let orderIndex = 0; orderIndex < this.orders.length; orderIndex++) {
        const order = this.orders[orderIndex]
        console.log(`📦 Order ${orderIndex}:`, order)
        
        // โครงสร้างใหม่: { _id, product, quantity, user, createdAt }
        if (order.product && order.quantity) {
          console.log(`✅ Order ${orderIndex} เป็น MongoDB order`)
          console.log(`  📝 product:`, order.product)
          console.log(`  📝 product type:`, typeof order.product)
          
          let productName = `สินค้า ${orderIndex + 1}`
          let productPrice = 0
          
          // ตรวจสอบว่า product เป็น object หรือ string ID
          if (typeof order.product === 'object' && order.product !== null) {
            // product เป็น object ที่มีข้อมูลครบ
            productName = order.product.name || order.product.title || productName
            productPrice = order.product.price || 0
            console.log(`  📋 Product Object - Name: ${productName}, Price: ${productPrice}`)
          } else if (typeof order.product === 'string') {
            // product เป็นแค่ ID - ดึงข้อมูลจาก API
            console.log(`  🔍 Product is ID: ${order.product}`)
            try {
              const productDetails = await this.fetchProductDetails(order.product)
              productName = productDetails.name
              productPrice = productDetails.price
              console.log(`  🎯 Fetched product details - Name: ${productName}, Price: ${productPrice}`)
            } catch (err) {
              console.error(`  ❌ Failed to fetch product ${order.product}:`, err.message)
              productName = `สินค้า ID: ${order.product.substring(0, 8)}...`
              productPrice = 0
            }
          }
          
          // สร้าง item จาก order
          const item = {
            productId: (typeof order.product === 'object') ? (order.product._id || order.product.id) : order.product,
            name: productName,
            price: productPrice,
            quantity: order.quantity || 1,
            total: productPrice * (order.quantity || 1),
            orderId: order._id,
            orderDate: order.createdAt,
            user: order.user
          }
          
          console.log(`  📋 Final item:`, item)
          items.push(item)
        } else if (order.quantity) {
          // กรณีไม่มี product object แต่มี quantity
          console.log(`⚠️ Order ${orderIndex} มี quantity แต่ไม่มี product`)
          const item = {
            productId: order._id,
            name: `สินค้า ${orderIndex + 1}`,
            price: 0,
            quantity: order.quantity || 1,
            total: 0,
            orderId: order._id,
            orderDate: order.createdAt,
            user: order.user
          }
          
          console.log(`  📋 Created fallback item:`, item)
          items.push(item)
        } else {
          console.log(`❌ Order ${orderIndex} ไม่รู้จักโครงสร้าง`)
        }
      }
      
      this.processedItems = items
      console.log('📋 Final processedItems:', this.processedItems)
    },

    async fetchProductDetails(productId) {
      try {
        const response = await this.axios.get(`http://localhost:3000/api/v1/products/${productId}`)
        return {
          name: response.data.name || response.data.title || 'สินค้า',
          price: response.data.price || 0
        }
      } catch (err) {
        console.error('❌ ไม่สามารถดึงข้อมูลสินค้าได้:', err.message)
        return {
          name: 'สินค้า (ไม่พบข้อมูล)',
          price: 0
        }
      }
    },

    getDemoOrders() {
      return [
        {
          id: 'DEMO001',
          userId: 'guest',
          status: 'completed',
          createdAt: new Date('2024-01-15'),
          totalAmount: 697,
          items: [
            { productId: '1', name: 'เสื้อยืดลายแมว', price: 199, quantity: 2, total: 398 },
            { productId: '2', name: 'กระเป๋าผ้าแคนวาส', price: 299, quantity: 1, total: 299 }
          ]
        },
        {
          id: 'DEMO002',
          userId: 'guest',
          status: 'pending',
          createdAt: new Date('2024-01-20'),
          totalAmount: 159,
          items: [
            { productId: '3', name: 'หมวกแก๊ปเท่ ๆ', price: 159, quantity: 1, total: 159 }
          ]
        }
      ]
    },

    formatPrice(val) {
      return Number(val).toLocaleString()
    }
  }
}
</script>
