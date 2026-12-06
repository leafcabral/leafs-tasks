<script setup lang="ts">
	import { onUnmounted, ref } from 'vue'
	import PageHeader from './components/PageHeader.vue'
	import { fileOpen, type FileWithHandle } from 'browser-fs-access'

	const data = ref(['d1', 'd2'])
	const message = ref('')

	const fileHandler = ref<FileWithHandle | null>(null)
	const file = ref<File | null>(null)

	const selectFile = async () => {
		fileHandler.value = await fileOpen({ mimeTypes: ['application/json'] })

		message.value = 'Loading File'
		loadData()
	}

	const loadData = async () => {
		if (fileHandler.value) {
			file.value = (await fileHandler.value.handle?.getFile()) ?? null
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

	const fileWatcher = setInterval(async () => {
		await loadData()
	}, 3000)

	onUnmounted(() => {
		clearInterval(fileWatcher)
	})
</script>

<template>
	<PageHeader />

	<main class="px-8">
		<!-- <form @submit.prevent=""></form> -->
		<div class="flex flex-row gap-4">
			<button @click.prevent="selectFile">Select file</button>
			{{ file?.name ?? '' }}
		</div>

		<article v-for="item in data" :key="item">
			{{ item }}
		</article>
	</main>
</template>

<style scoped></style>
