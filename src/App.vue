<script setup lang="ts">
	import { onMounted, onUnmounted, ref } from 'vue'
	import PageHeader from '@/components/PageHeader.vue'
	import { fileOpen, fileSave } from 'browser-fs-access'
	import FormTask, { type Task } from '@/components/FormTask.vue'
	import { get, set } from 'idb-keyval'

	const data = ref<Task[]>([{ uid: '1', name: 'das' }])

	const fileHandler = ref<FileSystemFileHandle | null>(null)
	const file = ref<File | null>(null)

	const selectFile = async () => {
		fileHandler.value = (await fileOpen({ mimeTypes: ['application/json'] })).handle ?? null

		await set('file-handler', fileHandler.value)
		loadData()
	}

	const loadData = async () => {
		if (fileHandler.value) {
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
	}

	const createTask = async (task: Task) => {
		const newData = data.value.concat([task])
		const blob = new Blob([JSON.stringify(newData)], { type: 'application/json' })

		await fileSave(blob, {}, fileHandler.value)
		await loadData()
	}

	const removeFileHandle = async () => {
		fileHandler.value = null
		set('file-handler', null)
	}

	const fileWatcher = setInterval(async () => {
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

		<article v-for="item in data" :key="item.uid">
			{{ item.name }}
		</article>
	</main>
</template>

<style scoped></style>
