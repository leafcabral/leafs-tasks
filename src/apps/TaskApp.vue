<script setup lang="ts">
	import ScreenCommands from '@/components/screen/ScreenCommands.vue'
	import TaskView from '@/components/tasks/TaskView.vue'
	import { useComputer } from '@/stores/computerStore.ts'
	import BaseWindow from '@/components/bases/BaseWindow.vue'
	import { ref } from 'vue'
	import type { Task } from '@/models/TaskModel'
	import { useTaskStore } from '@/stores/tasksStore.ts'
	import FormTask from '@/components/tasks/TaskForm.vue'

	const computerStore = useComputer()
	const taskStore = useTaskStore()
	const formVisible = ref(false)
	const selectedTask = ref<Task>()

	const onFormSubmitted = (task: Task) => {
		if (selectedTask.value) {
			taskStore.updateTask(task)
		} else {
			taskStore.addTask(task)
		}
		formVisible.value = false
		selectedTask.value = undefined
	}

	const onTaskSelected = (task: Task) => {
		selectedTask.value = task
		formVisible.value = true
	}
</script>

<template>
	<main
		class="text-green accent-green px-4 py-3 selection:bg-green selection:text-black flex flex-col gap-4 overflow-clip"
		v-show="computerStore.isOn"
	>
		<section class="font-mono">
			<h3 class="font-bold">Actions</h3>
			<ScreenCommands @add-task="formVisible = true" />
		</section>

		<section class="font-mono">
			<h3 class="font-bold">Tasks</h3>
			<TaskView @selected="onTaskSelected" />
		</section>

		<BaseWindow
			:title="selectedTask ? 'Edit Task' : 'Create Task'"
			:visible="formVisible"
			@close="formVisible = false"
		>
			<FormTask @submit="onFormSubmitted" :task="selectedTask" />
		</BaseWindow>
	</main>
</template>
