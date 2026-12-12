import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			component: () => import('@/OldView.vue'),
		},
		{
			path: '/test',
			component: () => import('@/TestView.vue'),
		},
	],
})

export default router
