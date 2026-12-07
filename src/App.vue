<script setup lang="ts">
	import { onMounted } from 'vue'
	import PageHeader from '@/components/PageHeader.vue'
	import FormTask from '@/components/FormTask.vue'
	import { set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'
	import { IDB_KEY_FILE, IDB_KEY_TASKS, useTaskStore } from './stores/tasksStore.ts'
	import FileManager from './components/FileManager.vue'

	const taskStore = useTaskStore()

	const clearData = async () => {
		await set(IDB_KEY_FILE, undefined)
		await set(IDB_KEY_TASKS, undefined)
		await taskStore.removeFile()
	}

	onMounted(async () => {
		await taskStore.loadDataFromIDB()
	})
</script>

<template>
	<PageHeader />

	<main class="px-8">
		<button @click="clearData" class="text-red-500 cursor-pointer">Blow up!</button>

		<FormTask @submit="taskStore.addTask" />

		<br />

		<FileManager />

		<TaskItem v-for="task in taskStore.tasks" :key="task.id" :task="task" />
	</main>
</template>

<style scoped></style>
