import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			component: () => import('@/AppComputer.vue'),
			children: [
				{
					path: '',
					redirect: 'tasks',
				},
				{
					path: 'tasks',
					component: () => import('@/apps/TaskApp.vue'),
				},
			],
		},
	],
})

export default router
