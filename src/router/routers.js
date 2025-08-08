import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/home/home.vue'
import SignInView from '@/views/authentication/Login.vue'
import SignUpView from '@/views/authentication/Signup.vue'
import MenuItemsListView from '@/views/menu-items/menu-itemsList.vue'
import MenuItemUpsertView from '@/views/menu-items/menu-Upsert.vue'
import ConfirmOrderView from '@/views/orders/confirm-order.vue'
import ManageOrdersView from '@/views/orders/manage-orders.vue'
import OrderHistoryView from '@/views/orders/order-history.vue'
import NotFoundView from '@/views/authentication/NotFound.vue'  
import { APP_ROUTE_NAMES } from '@/constants/routeNames'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: APP_ROUTE_NAMES.HOME,
      component: HomeView,
    },
    {
      path: '/sign-up',
      name: APP_ROUTE_NAMES.SIGN_UP,
      component: SignUpView,
    },
    {
      path: '/sign-in',
      name: APP_ROUTE_NAMES.SIGN_IN,
      component: SignInView,
    },
    {
      path: '/menu-item-list',
      name: APP_ROUTE_NAMES.MENU_ITEMS_LIST,
      component: MenuItemsListView,
    },
    {
      path: '/admin/menu-item-upsert/:id?',
      name: APP_ROUTE_NAMES.MENU_ITEM_UPSERT,
      component: MenuItemUpsertView,
    },

    {
      path: '/admin/confirm-orders',
      name: APP_ROUTE_NAMES.CONFIRM_ORDERS,
      component: ConfirmOrderView,
    },
    {
      path: '/manage-orders',
      name: APP_ROUTE_NAMES.MANAGE_ORDERS,
      component: ManageOrdersView,
    },
    {
      path: '/order-history',
      name: APP_ROUTE_NAMES.ORDER_HISTORY,
      component: OrderHistoryView,
    },
     {
      path: '/:catchAll(.*)',
      name: APP_ROUTE_NAMES.NOT_FOUND,
      component: NotFoundView,
    }
    
  ],
})

export default router
