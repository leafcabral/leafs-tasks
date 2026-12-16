import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { FILE_MIME_TYPE, useTaskStore } from './tasksStore'
import { fileOpen } from 'browser-fs-access'

export const useComputer = defineStore('computer', () => {
	const taskStore = useTaskStore()

	const isOn = ref(false)
	const isFilePresent = computed(() => !!taskStore.file)
	const fileNameLabel = computed(() => taskStore.file?.name || 'No file present')

	const selectFile = async () => {
		taskStore.selectFile(await fileOpen({ mimeTypes: [FILE_MIME_TYPE] }))
		taskStore.startWatchingFile()
	}

	const removeFile = async () => {
		await taskStore.removeFile()
	}

	const onMounted = async () => {
		await taskStore.loadFileFromIDB()

		if (taskStore.file) {
			await taskStore.loadDataFromFile()
			taskStore.startWatchingFile()
		}
	}

	const onUnmounted = () => {
		taskStore.stopWatchingFile()
	}

	return {
		isOn,
		isFilePresent,
		fileNameLabel,
		selectFile,
		removeFile,
		onMounted,
		onUnmounted,
	}
})
