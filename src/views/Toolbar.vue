<template>
  <div >
     <v-app-bar
      app
      color="primary"
      dark
    >
      <div class="d-flex align-center">
        <v-img
          alt="Vuetify Logo"
          class="shrink mr-2"
          contain
          src="https://cdn.vuetifyjs.com/images/logos/vuetify-logo-dark.png"
          transition="scale-transition"
          width="40"
        />

        <v-img
          alt="Vuetify Name"
          class="shrink mt-1 hidden-sm-and-down"
          contain
          min-width="100"
          src="https://cdn.vuetifyjs.com/images/logos/vuetify-name-dark.png"
          width="100"
        />
      </div>

      <v-spacer></v-spacer>

      <!-- Navigation Menu -->
      <v-btn text to="/grade">
        <v-icon left>mdi-account</v-icon>
        คำนวณเกรด
      </v-btn>
      <v-btn text to="/about">
        <v-icon left>mdi-account</v-icon>
        เกี่ยวกับ
      </v-btn>
      
      <v-btn text to="/shoppage">
        <v-icon left>mdi-store</v-icon>
        ร้านค้า
      </v-btn>
      
      <v-btn text to="/cart">
        <v-icon left>mdi-cart</v-icon>
        ตะกร้า
      </v-btn>
      
      <v-btn text to="/order">
        <v-icon left>mdi-receipt</v-icon>
        คำสั่งซื้อ
      </v-btn>
      
      <v-btn text to="/manager">
        <v-icon left>mdi-cog</v-icon>
        จัดการสินค้า
      </v-btn>

      <v-divider vertical class="mx-2"></v-divider>

      <v-btn text>
        <span class="mr-2">{{User}}{{User2}}</span>
        <v-icon>mdi-account-circle</v-icon>
      </v-btn>
    </v-app-bar>

    <v-main>
      <router-view/>
    </v-main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      User: "",
      User2: ""
    }
  },
  created() {
    this.User = localStorage.getItem("User")
    this.User2 = this.$cookies.get("User")
  },
}
</script>

<style>

</style>