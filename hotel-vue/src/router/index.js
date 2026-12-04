import { createRouter, createWebHistory } from 'vue-router';

const HomeView = () => import('../views/HomeView.vue');
const CatalogView = () => import('../views/CatalogView.vue');
const DetailView = () => import('../views/DetailView.vue');
const CollectionView = () => import('../views/CollectionView.vue');
const CheckoutView = () => import('../views/CheckoutView.vue');
const NotFoundView = () => import('../views/NotFoundView.vue');

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog', name: 'catalog', component: CatalogView },
    { path: '/hotel/:id', name: 'detail', component: DetailView },
    { path: '/collection', name: 'collection', component: CollectionView },
    { path: '/checkout', name: 'checkout', component: CheckoutView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;