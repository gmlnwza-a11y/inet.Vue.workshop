<template>
  <div>
    <h1>API CONNECT</h1>
    <v-btn color="success" @click="newItem()">newItem</v-btn>
            <v-row>
            <v-col cols="3" v-for="(item, index) in apidata" :key="index">
        <div>
                <v-card width="350" class="relative">
                
                <v-img
                src="../assets/30.jpg">
                <div
                  class="price-tag"
                  style="position: absolute; bottom: 8px; right: 8px; 
                        background-color: rgba(0,0,0,0.6);
                        color: white; padding: 4px 8px;
                        border-radius: 8px; font-size: 14px;">
                    {{ item.price }} บาท
                </div>
              </v-img> 
                <v-card-title primary-title>
                    {{ item.name }} 
                </v-card-title>
                <v-card-actions>
        <v-btn color="success" @click="editItem(item)">Edit</v-btn>
        <v-btn color="error" @click="deleteItem(item)">Delete</v-btn>
                </v-card-actions>
            </v-card>
        </div>
        </v-col>
        </v-row>
        <v-dialog
          v-model="dialogedit"
          max-width="500px"
        >
          <v-card>
            <v-card-title primary-title>
                {{savemode}}
            </v-card-title>
              <v-card-text>
                <v-row>
                  <v-col cols="6">
                <v-text-field
                  name="name"
                  label="name"
                  id="name"
                  v-model="postdata.name"
                ></v-text-field>
                  </v-col>  
                </v-row>
                 <v-col cols="6">
                <v-text-field
                  name="price"
                  label="price"
                  id="price"
                  v-model="postdata.price"
                ></v-text-field>
                  </v-col>
                <v-row>

                  <v-col cols="6">
                <v-text-field
                  name="stock"
                  label="stock"
                  id="stock"
                  v-model="postdata.stock"
                ></v-text-field>
                  </v-col>
                </v-row>
              </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="error" text @click="closeItem">cancel</v-btn>
              <v-btn color="info" text @click="saveSelect">save</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      apidata:[],
      id:'',
      postdata:{ //ชุดที่เอาไว้ส่งข้อมูล
        name:'',
        price:'',
        stock:'',
      },
       postdefault:{ //ชุดที่เอาไว้เคลียข้อมูล
        name:'',
        price:'',
        stock:''
       },
       dialogedit: false
    }
  },
  computed :{
    savemode (){
      return this.id === '' ? 'Newitem' : 'Edititem'
    }
  },
  created(){
    this.getData()
  },
  methods: {
    newItem(){
      this.id = ''
      this.postdata = {...this.postdefault}
      this.dialogedit = true
    },
    editItem(item) {
      this.id = item._id
      this.postdata = { ...item }
      this.dialogedit = true
    },
    closeItem() {
     this.dialogedit = false
    },
    async saveSelect(){
        if(this.id != ''){
          await this.savePutdata()
        }else await this.savePostdata()
    },
    getData() {
      this.axios.get('http://localhost:3000/api/v1/products').then((respone) =>{
        console.log(respone.data)
        this.apidata = respone.data})
      },
      async savePostdata(){
        try {
          const {data} = await this.axios.post('http://localhost:3000/api/v1/products', this.postdata)
          console.log(data);
          alert('save complete')
          this.getData()
          this.closeItem()
        } catch (error) {
          console.log(error)
          alert('error')
        }
      },
      async savePutdata(){
        try {
          const {data} = await this.axios.put(`http://localhost:3000/api/v1/products/${this.id}`, this.postdata)
          console.log(data);
          alert('save complete')
          this.getData()
          this.closeItem()
        } catch (error) {
          console.log(error)
          alert('error')
        }
      },
        async deleteItem(item) {
        if (confirm(`คุณต้องการลบสินค้า "${item.name}" หรือไม่?`)) {
        try {
        const { data } = await this.axios.delete(`http://localhost:3000/api/v1/products/${item._id}`)
        console.log(data)
        alert('ลบข้อมูลเรียบร้อยแล้ว')
        this.getData()
        } catch (error) {
          console.error(error)
          alert('error')
        }
    }
  }
}}
</script>

<style scoped>
.price-tag {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background-color: #1976d2;
  color: white;
  padding: 4px 8px;
  border-radius: 8px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
}
</style>
