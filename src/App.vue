<script setup lang="ts">
	import { onMounted, onUnmounted, ref } from 'vue'
	import PageHeader from '@/components/PageHeader.vue'
	import { fileOpen, fileSave } from 'browser-fs-access'
	import FormTask, { type Task } from '@/components/FormTask.vue'
	import { get, set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'

	const data = ref<Task[]>([])

	const fileHandler = ref<FileSystemFileHandle | null>(null)
	const file = ref<File | null>(null)

	const selectFile = async () => {
		fileHandler.value = (await fileOpen({ mimeTypes: ['application/json'] })).handle ?? null

		await set('file-handler', fileHandler.value)
		loadData()
	}

	const loadData = async () => {
		if (!fileHandler.value) {
			console.warn('There is no file to load data from')
			return
		}

		file.value = (await fileHandler.value?.getFile()) ?? null
		if (!file.value) {
			console.error('Error loading file')
			return
		}

		try {
			data.value = JSON.parse(await file.value?.text())
		} catch (e) {
			console.error('Error getting data from file: ', e)
		}
	}

	const createTask = async (task: Task) => {
		data.value.push(task)
		await saveToFile()
	}

	const removeFileHandle = async () => {
		fileHandler.value = null
		set('file-handler', null)
	}

	const deleteTask = async (id: string) => {
		const index = data.value.findIndex((task) => task.uid === id)
		if (index === -1) {
			console.error(`Failed to find task of id ${id}`)
			return
		}

		data.value.splice(index, 1)
		await saveToFile()
	}

	const saveToFile = async () => {
		if (!fileHandler.value) return

		const blob = new Blob([JSON.stringify(data.value)], { type: 'application/json' })
		await fileSave(blob, {}, fileHandler.value)
	}

	const fileWatcher = setInterval(async () => {
		if (!fileHandler.value) return

		await loadData()
	}, 3000)

	onMounted(async () => {
		fileHandler.value = ((await get('file-handler')) as FileSystemFileHandle) ?? null
		if (fileHandler.value) {
			loadData()
		}
	})
	onUnmounted(() => {
		clearInterval(fileWatcher)
	})
</script>

<template>
	<PageHeader />

	<main class="px-8">
		<FormTask @submit="createTask" />

		<br />

		<div class="flex flex-row gap-4">
			<button @click.prevent="selectFile">Select file</button>
			{{ file?.name ?? '' }}
			<button @click.prevent="removeFileHandle">Remove File</button>
		</div>

		<TaskItem v-for="task in data" :key="task.uid" :task="task" @delete="deleteTask" />
	</main>
</template>

<style scoped></style>
