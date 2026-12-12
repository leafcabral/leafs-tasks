<script setup lang="ts">
	import { useTaskStore } from '@/stores/tasksStore'
	import { computed, onMounted } from 'vue'
	import TaskItem from './TaskItem.vue'
	import TaskOptions from './TaskOptions.vue'

	const taskStore = useTaskStore()
	const tasks = computed(() => taskStore.tasks)

	onMounted(async () => {
		await taskStore.loadDataFromIDB()
	})
</script>

<template>
	<div class="ml-6">
		<TaskOptions />
	</div>
	<ul class="flex flex-col">
		<TaskItem v-for="task in tasks" :key="task.id" :task="task" class="cursor-pointer" />
		<!-- @click="openTask(task)" -->
	</ul>
</template>
