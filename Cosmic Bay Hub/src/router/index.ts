import { createWebHistory, createRouter } from 'vue-router'

import IndexView from '../views/IndexView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/overview', //默认定位到总览
    component: IndexView,
    children: [
      {
        path: 'overview',
        component: () => import('../views/OverView.vue'),
      },
      {
        path: 'localfile',
        component: () => import('../views/FileView.vue'),
      },
      {
        path: 'article',
        component: () => import('../views/ArticleView.vue'),
      },
      {
        path: 'gallery',
        component: () => import('../views/GalleryView.vue'),
      },
      {
        path: 'diary',
        component: () => import('../views/DiaryView.vue'),
      },
      {
        path: '/settings',
        component: () => import('../views/SettingView.vue'),
      },
    ],
  },
  {
    path: '/editgallery',
    component: () => import('../views/EditGalleryView.vue'),
  },
  {
    path: '/editarticle',
    component: () => import('../views/EditArticleView.vue'),
  },
  {
    path: '/login',
    component: () => import('../responsive-login-and-registration/LoginRegistration.vue'),
  },
  {
    path: '/register',
    component: () => import('../responsive-login-and-registration/LoginRegistration.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

//在路由请求之前
router.beforeEach((to, from, next) => {
  if (to.matched.length === 0) {
    //地址错误发生跳转
    from.name ? next({
      name: from.name
    }) : next('/')
  } else {
    next();
  }
})

//导出路由
export default router;