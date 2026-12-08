<script setup lang="ts">
	import { onMounted, ref } from 'vue'
	import FormTask from '@/components/FormTask.vue'
	import { set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'
	import { IDB_KEY_FILE, IDB_KEY_TASKS, useTaskStore } from './stores/tasksStore.ts'
	import FileManager from './components/FileManager.vue'
	import type { Task } from './models/task.model.ts'

	const taskStore = useTaskStore()
	const formVisible = ref(false)

	const clearData = async () => {
		await set(IDB_KEY_FILE, undefined)
		await set(IDB_KEY_TASKS, undefined)
		await taskStore.removeFile()
	}

	const onFormSubmitted = (task: Task) => {
		taskStore.addTask(task)
		formVisible.value = false
	}

	onMounted(async () => {
		await taskStore.loadDataFromIDB()
	})
</script>

<template>
	<main class="px-8 py-6 flex flex-col gap-8">
		<section>
			<h3 class="font-medium">Actions</h3>

			<div class="*:cursor-pointer *:hover:border-b *:h-6 flex flex-col items-start font-mono">
				<button @click="clearData" class="text-red-500">&gt; Blow up!</button>
				<button @click="formVisible = !formVisible">&gt; Create new task</button>
			</div>
		</section>

		<FileManager />

		<ul class="flex flex-col">
			<TaskItem v-for="task in taskStore.tasks" :key="task.id" :task="task" />
		</ul>

		<FormTask
			v-show="formVisible"
			@submit="onFormSubmitted"
			class="absolute inset-0 size-fit m-auto"
		>
			<template #before>
				<button
					class="font-mono w-full text-start cursor-pointer"
					@click="formVisible = !formVisible"
				>
					X Close
				</button>
			</template>
		</FormTask>
	</main>
</template>

<style scoped></style>
