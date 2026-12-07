<script setup lang="ts">
	import { onMounted, onUnmounted } from 'vue'
	import PageHeader from '@/components/PageHeader.vue'
	import { fileOpen } from 'browser-fs-access'
	import FormTask from '@/components/FormTask.vue'
	import { set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'
	import { FILE_MIME_TYPE, IDB_KEY_FILE, IDB_KEY_TASKS, useTaskStore } from './stores/tasksStore.ts'

	const taskStore = useTaskStore()

	const selectFile = async () => {
		taskStore.selectFile(await fileOpen({ mimeTypes: [FILE_MIME_TYPE] }))
		taskStore.startWatchingFile()
	}

	const clearData = async () => {
		await set(IDB_KEY_FILE, undefined)
		await set(IDB_KEY_TASKS, undefined)
		await taskStore.removeFile()
	}

	onMounted(async () => {
		await taskStore.loadDataFromIDB()

		await taskStore.loadFileFromIDB()
		if (taskStore.file) {
			await taskStore.loadDataFromFile()
			taskStore.startWatchingFile()
		}
	})

	onUnmounted(() => {
		taskStore.stopWatchingFile()
	})
</script>

<template>
	<PageHeader />

	<main class="px-8">
		<button @click="clearData" class="text-red-500 cursor-pointer">Blow up!</button>

		<FormTask @submit="taskStore.addTask" />

		<br />

		<div class="flex flex-row gap-4">
			<button @click.prevent="selectFile">Select file</button>
			{{ taskStore.file?.name ?? '' }}
			<button @click.prevent="taskStore.removeFile">Remove File</button>
		</div>

		<TaskItem v-for="task in taskStore.tasks" :key="task.uid" :task="task" />
	</main>
</template>

<style scoped></style>
