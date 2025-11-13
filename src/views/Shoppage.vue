<template>
  <v-container>
    <!-- ส่วนหัว -->
    <v-row>
      <v-col cols="12" class="d-flex justify-space-between align-center">
        <h2 class="font-weight-bold">🛍️ ร้านค้าตัวอย่าง</h2>
        <v-btn color="primary" dark @click="goToOrderPage">
          <v-icon left>mdi-format-list-bulleted</v-icon> 
          ดูคำสั่งซื้อ
          </v-btn>
          <v-btn color="primary" dark @click="goToManagerPage">
          <v-icon left>mdi-cog</v-icon> 
          จัดการสินค้า
          </v-btn>
        <v-btn color="primary" dark @click="goToCart">
          <v-icon left>mdi-cart</v-icon>
          ดูตะกร้า ({{ cartCount }})
        </v-btn>
      </v-col>
    </v-row>

    <!-- Loading State -->
    <v-row v-if="loading" class="justify-center my-5">
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        <p class="mt-3">กำลังโหลดสินค้า...</p>
      </v-col>
    </v-row>

    <!-- Error State -->
    <v-row v-else-if="error" class="justify-center my-5">
      <v-col cols="12" md="6" class="text-center">
        <v-alert type="error" prominent>
          {{ error }}
        </v-alert>
        <v-btn color="primary" @click="fetchProducts">ลองอีกครั้ง</v-btn>
      </v-col>
    </v-row>

    <!-- แสดงสินค้า -->
    <v-row v-else>
      <v-col
        v-for="item in products"
        :key="item.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card>
          <v-img :src="item.image" height="200px"></v-img>
          <v-card-title class="text-no-wrap">{{ item.title }}</v-card-title>
          <v-card-subtitle>{{ item.subtitle }}</v-card-subtitle>

          <v-card-text>
            <div class="text-h6 font-weight-bold">฿{{ formatPrice(item.price) }}</div>
            <div class="grey--text text--darken-1">คงเหลือ {{ item.stock }} ชิ้น</div>
          </v-card-text>

          <v-card-text class="pt-0">
            <div class="d-flex align-center mt-2">
              <v-btn icon x-small @click="decreaseProductQty(item)" :disabled="item.selectedQty <= 1 || item.stock === 0">
                <v-icon small>mdi-minus</v-icon>
              </v-btn>
              <v-text-field
                v-model.number="item.selectedQty"
                type="number"
                min="1"
                :max="item.stock"
                hide-details
                dense
                style="max-width:70px"
                class="mx-2"
              ></v-text-field>
              <v-btn icon x-small @click="increaseProductQty(item)" :disabled="item.selectedQty >= item.stock">
                <v-icon small>mdi-plus</v-icon>
              </v-btn>
              <v-spacer></v-spacer>
              <v-btn small color="green" dark @click="addItemToCart(item, item.selectedQty)" :disabled="item.stock === 0">เพิ่ม</v-btn>
            </div>
          </v-card-text>
          <v-card-actions class="pt-0">
            <v-btn text small color="blue" @click="openDetail(item)">รายละเอียด</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- กล่องรายละเอียดสินค้า -->
    <v-dialog v-model="showDetail" max-width="700">
      <v-card>
        <v-card-title>
          <span class="text-h6">{{ selected.title }}</span>
          <v-spacer></v-spacer>
          <v-btn icon @click="showDetail = false"><v-icon>mdi-close</v-icon></v-btn>
        </v-card-title>

        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-img :src="selected.image" height="300px" contain></v-img>
            </v-col>
            <v-col cols="12" md="6">
              <div class="text-h5 font-weight-bold mb-2">฿{{ formatPrice(selected.price) }}</div>
              <div class="grey--text mb-2" :class="{ 'red--text': selected.stock === 0 }">
                คงเหลือ {{ selected.stock }} ชิ้น
                <span v-if="selected.stock === 0" class="red--text font-weight-bold"> (สินค้าหมด)</span>
              </div>
              <p>{{ selected.description }}</p>

              <div class="mt-4" v-if="selected.stock > 0">
                <v-text-field
                  v-model.number="detailQty"
                  label="จำนวน"
                  type="number"
                  min="1"
                  :max="selected.stock"
                  class="w-50"
                ></v-text-field>
              </div>
              <div v-else class="mt-4">
                <v-alert type="warning" dense>
                  สินค้าหมดแล้ว ไม่สามารถสั่งซื้อได้
                </v-alert>
              </div>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions>
          <v-btn 
            color="green" 
            dark 
            @click="addItemToCart(selected, detailQty); showDetail = false"
            :disabled="selected.stock === 0 || detailQty <= 0 || detailQty > selected.stock"
          >
            <span v-if="selected.stock === 0">สินค้าหมด</span>
            <span v-else>ใส่ตะกร้า</span>
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn text @click="showDetail = false">ปิด</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Drawer ถูกลบออก ตามคำขอ -->
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: "ShopPage",
  data() {
    return {
      products: [],
      showDetail: false,
      selected: {},
      detailQty: 1,
  // cartDrawer ถูกลบออกแล้ว
      loading: false,
      error: ''
    };
  },
  mounted() {
    this.fetchProducts();
  },
  computed: {
    ...mapGetters(['cartItems', 'cartCount', 'cartTotal']),
    cart() {
      return this.cartItems
    }
  },
  methods: {
    ...mapActions(['addToCart', 'removeFromCart', 'updateQuantity', 'clearCart']),
    
    async fetchProducts() {
      this.loading = true;
      this.error = '';
      try {
        const response = await this.axios.get('http://localhost:3000/api/v1/products');
        // Map API response to match our product format
        this.products = response.data.map(item => ({
          id: item._id || item.id,
          title: item.name || item.title,
          price: item.price || 0,
          stock: item.stock || item.quantity || 0,
          image: item.image || `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/200/150`,
          selectedQty: 1
        }));
      } catch (err) {
        console.error('Error fetching products:', err);
        this.error = 'ไม่สามารถโหลดข้อมูลสินค้าได้ กรุณาตรวจสอบว่า API Server ทำงานอยู่';
        // Fallback to demo data if API fails
        this.products = [
          { id: 1, title: "เสื้อยืดลายแมว", subtitle: "ผ้าคอตตอน 100%", description: "นุ่มสบาย ไม่ร้อน", price: 199, stock: 5, image: "https://picsum.photos/id/1025/400/300", selectedQty: 1 },
          { id: 2, title: "กระเป๋าผ้าแคนวาส", subtitle: "ทนทาน ใช้ได้นาน", description: "กระเป๋าผ้าเท่ ๆ", price: 299, stock: 8, image: "https://picsum.photos/id/1011/400/300", selectedQty: 1 },
          { id: 3, title: "หมวกแก๊ปเท่ ๆ", subtitle: "กันแดดได้ทุกวัน", description: "หมวกแก๊ปแฟชั่น", price: 159, stock: 10, image: "https://picsum.photos/id/1012/400/300", selectedQty: 1 }
        ];
      } finally {
        this.loading = false;
      }
    },
    
    formatPrice(val) {
      // Guard against undefined/null values passed from template (e.g. selected is {} initially)
      if (val === undefined || val === null || val === '') return '0';
      const n = Number(val);
      return Number.isNaN(n) ? String(val) : n.toLocaleString();
    },
    
    openDetail(item) {
      this.selected = { ...item };
      this.detailQty = 1;
      this.showDetail = true;
    },
    
    addItemToCart(item, qty) {
      if (qty <= 0) return;
      this.addToCart({ product: item, quantity: qty });
      // Update local stock (optional - depends on your stock management strategy)
      item.stock -= qty;
    },
    increaseProductQty(item) {
      if (item.selectedQty < item.stock) item.selectedQty++
    },
    decreaseProductQty(item) {
      if (item.selectedQty > 1) item.selectedQty--
    },
    
    removeItem(id) {
      this.removeFromCart(id);
      // Restore stock
      const p = this.products.find(pr => pr.id === id);
      const cartItem = this.cart.find(c => c.id === id);
      if (p && cartItem) p.stock += cartItem.quantity;
    },
    
    updateQty(item, newQty) {
      if (newQty < 1) return;
      const p = this.products.find(pr => pr.id === item.id);
      const diff = newQty - item.quantity;
      if (diff > 0 && p.stock < diff) return;
      p.stock -= diff;
      this.updateQuantity({ productId: item.id, quantity: newQty });
    },
    
    getStock(id) {
      const p = this.products.find(pr => pr.id === id);
      return p ? p.stock : 0;
    },
    
    checkout() {
      alert(`ชำระเงินเรียบร้อย ยอดรวม ${this.formatPrice(this.cartTotal)} บาท`);
      this.clearCart();
    },
    
    goToCart() {
      this.$router.push('/cart')
    },
    goToOrderPage() {
      this.$router.push('/order')
    },
    goToManagerPage() {
      this.$router.push('/manager')
    }
  }
};
</script>
