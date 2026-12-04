<script setup lang="ts">
	import { ref } from 'vue'
	import PageHeader from './components/PageHeader.vue'

	const data = ref(['d1', 'd2'])
	const onInputChange = async (event: Event) => {
		// @ts-expect-error("das")
		const file = (event.target as HTMLInputElement).files[0]
		if (!file) return

		try {
			data.value = JSON.parse(await file.text())
		} catch (e) {
			console.error('balls', e)
		}
	}
</script>

<template>
	<PageHeader />

	<main class="px-8">
		<input type="file" id="fileInput" @change="onInputChange" />

		<article v-for="item in data" :key="item">
			{{ item }}
		</article>
	</main>
</template>

<style scoped></style>
