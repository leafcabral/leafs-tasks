<script setup lang="ts">
	import { useTaskStore } from '@/stores/tasksStore'
	import { computed, onMounted, useTemplateRef } from 'vue'
	import TaskItem from './TaskItem.vue'
	import TaskOptions from './TaskOptions.vue'
	import type { Task } from '@/models/task.model.ts'

	const taskStore = useTaskStore()

	const taskOptions = useTemplateRef('options')

	const tasks = computed(() => {
		const ogTasks = taskStore.tasks
		const options = taskOptions.value
		if (!options) return ogTasks

		const filterFunc = options.filterFunc
		const sortFunc = options.sortFunc

		const tasks = ogTasks.filter(filterFunc).sort(sortFunc)
		if (options.sortReversed) tasks.reverse()
		return tasks
	})

	onMounted(async () => {
		await taskStore.loadDataFromIDB()
	})

	const emit = defineEmits<{
		selected: [Task]
	}>()
</script>

<template>
	<div class="ml-6">
		<TaskOptions ref="options" />
	</div>
	<ul class="flex flex-col">
		<TaskItem
			v-for="task in tasks"
			:key="task.id"
			:task="task"
			class="cursor-pointer"
			@click="emit('selected', task)"
		/>
	</ul>
</template>
