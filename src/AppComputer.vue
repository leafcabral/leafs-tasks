<script setup lang="ts">
	import ComputerOnOff from './components/ComputerOnOff.vue'
	import ComputerToggle from './components/ComputerToggle.vue'
	import ScreenCommands from './components/ScreenCommands.vue'
	import ScreenWrapper from './components/ScreenWrapper.vue'
	import TaskView from './components/TaskView.vue'
	import FileManager from './components/FileManager.vue'
	import { useComputer } from './stores/computerStore.ts'
	import BaseWindow from './components/BaseWindow.vue'
	import { ref } from 'vue'
	import type { Task } from './models/task.model.ts'
	import { useTaskStore } from './stores/tasksStore.ts'
	import FormTask from './components/FormTask.vue'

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
	<ScreenWrapper>
		<template #screen>
			<Transition name="computerOnOff">
				<main class="flex flex-col gap-4 overflow-clip" v-show="computerStore.isOn">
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
			</Transition>
		</template>

		<template #computer>
			<section class="flex flex-col gap-2 p-4" style="font-family: cursive">
				<ComputerOnOff class="ml-auto" />

				<hr />

				<label for="idb-enabled" class="select-none flex gap-2">
					<ComputerToggle id="idb-enabled" />
					<span>IDB Enabled</span>
				</label>

				<hr />

				<label for="file-enabled" class="select-none flex gap-2">
					<ComputerToggle id="file-enabled" />
					<span>File Sync Enabled</span>
				</label>
				<FileManager />
			</section>
		</template>
	</ScreenWrapper>
</template>

<style lang="css" scoped>
	.computerOnOff-enter-active,
	.computerOnOff-leave-active {
		transition-duration: 500ms;
		transition-timing-function: ease;
		transition-property: opacity filter;
	}

	.computerOnOff-enter-from,
	.computerOnOff-leave-to {
		opacity: 0;
		filter: grayscale(1);
	}
</style>
