<script setup lang="ts">
	import { computed, onMounted, ref } from 'vue'
	import FormTask from '@/components/FormTask.vue'
	import { set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'
	import { IDB_KEY_FILE, IDB_KEY_TASKS, useTaskStore } from './stores/tasksStore.ts'
	import FileManager from './components/FileManager.vue'
	import type { Task } from './models/task.model.ts'
	import BaseWindow from './components/BaseWindow.vue'

	const taskStore = useTaskStore()
	const filteredTasks = computed(() =>
		taskStore.tasks.toSorted((a, b) => {
			const abCompare = (a: string, b: string) => (a === b ? 0 : a < b ? -1 : 1)

			if (!a.date || !b.date) return -1
			const byDate = abCompare(a.date, b.date) * (reverseSort.value ? -1 : 1)

			if (!a.time || !b.time) return byDate
			const byTime = abCompare(a.time, b.time) * (reverseSort.value ? -1 : 1)

			return byDate || byTime
		}),
	)
	const reverseSort = ref(false)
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
				<button @click="formVisible = true">&gt; Create new task</button>
			</div>
		</section>

		<FileManager />

		<label for="reverseSort">
			<input type="checkbox" v-model="reverseSort" name="reverseSort" />
			Reverse sort
		</label>

		<ul class="flex flex-col">
			<TaskItem v-for="task in filteredTasks" :key="task.id" :task="task" />
		</ul>

		<BaseWindow title="Create Task" :visible="formVisible" @close="formVisible = false">
			<FormTask @submit="onFormSubmitted"> </FormTask>
		</BaseWindow>
	</main>
</template>

<style scoped></style>
