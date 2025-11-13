<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="text-h4 mb-4">📦 จัดการสินค้า</h2>
        <v-btn color="success" @click="openAddDialog" class="mb-4">
          <v-icon left>mdi-plus</v-icon>
          เพิ่มสินค้าใหม่
        </v-btn>
        <v-btn color="primary" to="/shoppage" class="mb-4 ml-2">
          <v-icon left>mdi-store</v-icon>
          ดูหน้าร้าน
        </v-btn>
      </v-col>
    </v-row>

    <!-- Loading -->
    <v-row v-if="loading" class="justify-center my-5">
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        <p class="mt-3">กำลังโหลดสินค้า...</p>
      </v-col>
    </v-row>

    <!-- Error -->
    <v-row v-else-if="error" class="justify-center my-5">
      <v-col cols="12" md="6" class="text-center">
        <v-alert type="error" prominent>{{ error }}</v-alert>
        <v-btn color="primary" @click="fetchProducts">ลองอีกครั้ง</v-btn>
      </v-col>
    </v-row>

    <!-- Products List -->
    <v-row v-else>
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <span>รายการสินค้า ({{ products.length }} รายการ)</span>
            <v-spacer></v-spacer>
            <v-text-field
              v-model="search"
              append-icon="mdi-magnify"
              label="ค้นหาสินค้า"
              single-line
              hide-details
              class="mx-4"
            ></v-text-field>
          </v-card-title>

          <v-data-table
            :headers="headers"
            :items="products"
            :search="search"
            :items-per-page="10"
            class="elevation-0"
          >
            <template slot="item.image" slot-scope="{ item }">
              <v-avatar size="50" class="my-2">
                <v-img :src="item.image"></v-img>
              </v-avatar>
            </template>

            <template slot="item.price" slot-scope="{ item }">
              <span>฿{{ formatPrice(item.price) }}</span>
            </template>

            <template slot="item.stock" slot-scope="{ item }">
              <v-chip 
                :color="item.stock > 0 ? 'green' : 'red'" 
                text-color="white" 
                small
              >
                {{ item.stock }}
              </v-chip>
            </template>

            <template slot="item.actions" slot-scope="{ item }">
              <v-btn icon color="blue" @click="openEditDialog(item)" class="mr-1">
                <v-icon small>mdi-pencil</v-icon>
              </v-btn>
              <v-btn icon color="red" @click="deleteProduct(item)">
                <v-icon small>mdi-delete</v-icon>
              </v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Add/Edit Product Dialog -->
    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-title>
          <span class="text-h6">{{ isEdit ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่' }}</span>
        </v-card-title>

        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editedProduct.name"
                  label="ชื่อสินค้า *"
                  required
                  :error-messages="errors.name"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editedProduct.price"
                  label="ราคา *"
                  type="number"
                  required
                  :error-messages="errors.price"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editedProduct.stock"
                  label="จำนวนสต็อค *"
                  type="number"
                  required
                  :error-messages="errors.stock"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="editedProduct.image"
                  label="URL รูปภาพ"
                  placeholder="https://example.com/image.jpg"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="closeDialog">ยกเลิก</v-btn>
          <v-btn color="primary" @click="saveProduct" :loading="saving">
            {{ isEdit ? 'บันทึก' : 'เพิ่มสินค้า' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'ManageView',
  data() {
    return {
      products: [],
      loading: false,
      error: '',
      search: '',
      dialog: false,
      isEdit: false,
      saving: false,
      editedProduct: {
        name: '',
        price: 0,
        stock: 0,
        image: ''
      },
      defaultProduct: {
        name: '',
        price: 0,
        stock: 0,
        image: ''
      },
      errors: {},
      headers: [
        { text: 'รูปภาพ', value: 'image', sortable: false, width: '80px' },
        { text: 'ชื่อสินค้า', value: 'name' },
        { text: 'ราคา', value: 'price', align: 'right' },
        { text: 'สต็อค', value: 'stock', align: 'center' },
        { text: 'จัดการ', value: 'actions', sortable: false, align: 'center', width: '120px' }
      ]
    }
  },
  mounted() {
    this.fetchProducts()
  },
  methods: {
    async fetchProducts() {
      this.loading = true
      this.error = ''
      try {
        const response = await this.axios.get('http://localhost:3000/api/v1/products')
        this.products = response.data.map(item => ({
          _id: item._id,
          name: item.name,
          price: item.price || 0,
          stock: item.stock || 0,
          image: item.image || `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/200`
        }))
        console.log('✅ โหลดสินค้า:', this.products.length, 'รายการ')
      } catch (err) {
        console.error('❌ Error fetching products:', err)
        this.error = 'ไม่สามารถโหลดข้อมูลสินค้าได้'
        // Fallback demo data
        this.products = [
          { _id: '1', name: 'เสื้อยืดลายแมว', price: 199, stock: 15, category: 'เสื้อผ้า', description: 'เสื้อยืดผ้าคอตตอนนุ่มสบาย', image: 'https://picsum.photos/id/1025/200' },
          { _id: '2', name: 'กระเป๋าผ้าแคนวาส', price: 299, stock: 8, category: 'กระเป๋า', description: 'กระเป๋าผ้าทนทาน ใช้ได้นาน', image: 'https://picsum.photos/id/1011/200' },
          { _id: '3', name: 'หมวกแก๊ปเท่ ๆ', price: 159, stock: 0, category: 'หมวก', description: 'หมวกแก๊ปแฟชั่นกันแดด', image: 'https://picsum.photos/id/1012/200' }
        ]
      } finally {
        this.loading = false
      }
    },

    formatPrice(val) {
      if (val === undefined || val === null || val === '') return '0'
      const n = Number(val)
      return Number.isNaN(n) ? String(val) : n.toLocaleString()
    },

    openAddDialog() {
      this.isEdit = false
      this.editedProduct = { ...this.defaultProduct }
      this.errors = {}
      this.dialog = true
    },

    openEditDialog(product) {
      this.isEdit = true
      this.editedProduct = { ...product }
      this.errors = {}
      this.dialog = true
    },

    closeDialog() {
      this.dialog = false
      this.editedProduct = { ...this.defaultProduct }
      this.errors = {}
    },

    validateProduct() {
      this.errors = {}
      let isValid = true

      if (!this.editedProduct.name?.trim()) {
        this.errors.name = ['ชื่อสินค้าจำเป็น']
        isValid = false
      }

      if (!this.editedProduct.price || this.editedProduct.price <= 0) {
        this.errors.price = ['ราคาต้องมากกว่า 0']
        isValid = false
      }

      if (this.editedProduct.stock === null || this.editedProduct.stock === undefined || this.editedProduct.stock < 0) {
        this.errors.stock = ['จำนวนสต็อคต้องเป็นตัวเลขไม่ติดลบ']
        isValid = false
      }

      return isValid
    },

    async saveProduct() {
      if (!this.validateProduct()) return

      this.saving = true
      try {
        const productData = {
          name: this.editedProduct.name,
          price: Number(this.editedProduct.price),
          stock: Number(this.editedProduct.stock),
          category: this.editedProduct.category || '',
          description: this.editedProduct.description || '',
          image: this.editedProduct.image || `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/200`
        }

        if (this.isEdit) {
          // แก้ไขสินค้า
          await this.axios.put(`http://localhost:3000/api/v1/products/${this.editedProduct._id}`, productData)
          alert('แก้ไขสินค้าสำเร็จ!')
        } else {
          // เพิ่มสินค้าใหม่
          await this.axios.post('http://localhost:3000/api/v1/products', productData)
          alert('เพิ่มสินค้าสำเร็จ!')
        }

        this.closeDialog()
        this.fetchProducts() // โหลดข้อมูลใหม่
      } catch (err) {
        console.error('❌ Save error:', err)
        alert(`เกิดข้อผิดพลาด: ${err.response?.data?.message || err.message}`)
      } finally {
        this.saving = false
      }
    },

    async deleteProduct(product) {
      if (confirm(`ต้องการลบสินค้า "${product.name}" หรือไม่?\nการกระทำนี้ไม่สามารถยกเลิกได้`)) {
        try {
          await this.axios.delete(`http://localhost:3000/api/v1/products/${product._id}`)
          alert('ลบสินค้าสำเร็จ!')
          this.fetchProducts() // โหลดข้อมูลใหม่
        } catch (err) {
          console.error('❌ Delete error:', err)
          alert(`เกิดข้อผิดพลาด: ${err.response?.data?.message || err.message}`)
        }
      }
    }
  }
}
</script>

<style scoped>
.v-card {
  border-radius: 8px !important;
}

.v-data-table {
  font-size: 14px;
}

.v-chip {
  font-size: 12px !important;
  height: 24px !important;
}
</style>