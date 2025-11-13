import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '',
    name: 'toolbar',
    component: () => import(/* webpackChunkName: "toolbar" */ '../views/Toolbar.vue'),
    children: [
      {
    path: '/login',
    name: 'login',
    component: () => import(/* webpackChunkName: "login" */ '../views/Login.vue')
  },
    {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/grade',
    name: 'grade',
    component: () => import(/* webpackChunkName: "login" */ '../views/Grade.vue')
  },
   {
    path: '/apicon',
    name: 'apicon',
    component: () => import(/* webpackChunkName: "login" */ '../views/Apicon.vue')
  },
     {
    path: '/shoppage',
    name: 'shoppage',
    component: () => import(/* webpackChunkName: "login" */ '../views/Shoppage.vue')
  },
      {
    path: '/cart',
    name: 'cart',
    component: () => import(/* webpackChunkName: "login" */ '../views/Cart.vue')
  },  
    {
    path: '/order',
    name: 'order',
    component: () => import(/* webpackChunkName: "login" */ '../views/Order.vue')
  },
  {
    path: '/manager',
    name: 'manager',
    component: () => import(/* webpackChunkName: "login" */ '../views/Manage.vue')
  }


    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
