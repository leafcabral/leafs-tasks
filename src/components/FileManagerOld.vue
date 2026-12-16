<script setup lang="ts">
	import { FILE_MIME_TYPE, useTaskStore } from '@/stores/tasksStore'
	import { fileOpen } from 'browser-fs-access'
	import { computed, onMounted, onUnmounted } from 'vue'

	const taskStore = useTaskStore()

	const isFilePresent = computed(() => !!taskStore.file)
	const isSyncing = computed(() => isFilePresent.value)

	const style = {
		diskOffset: '1rem',
		insert: '0.5s',
		fade: '0.2s',
	}

	const selectFile = async () => {
		taskStore.selectFile(await fileOpen({ mimeTypes: [FILE_MIME_TYPE] }))
		taskStore.startWatchingFile()
	}

	onMounted(async () => {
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
	<div class="w-fit flex flex-row items-center gap-4">
		<div class="h-30 relative select-none">
			<img src="@/assets/computer.png" class="h-full cursor-pointer" @click="selectFile" />
			<div
				class="absolute h-full w-[25%] top-[47%] right-[20%] overflow-clip"
				:class="!isFilePresent ? 'pointer-events-none' : ''"
			>
				<Transition name="disk">
					<img
						v-if="isFilePresent"
						src="@/assets/floppy-disk.png"
						class="w-full absolute right-0 -top-4 cursor-pointer"
						@click.prevent="taskStore.removeFile"
					/>
				</Transition>
			</div>
		</div>

		<section class="flex flex-row gap-4" v-if="isFilePresent">
			<div>{{ isSyncing ? '🟢' : '🔴' }}</div>
			<p class="font-mono">{{ taskStore.file?.name ?? '' }}</p>
		</section>
	</div>
</template>

<style scoped>
	.disk-enter-active {
		transition:
			opacity v-bind('style.fade') ease,
			top v-bind('style.insert') ease v-bind('style.fade');
	}
	.disk-leave-active {
		transition:
			top v-bind('style.insert') ease,
			opacity v-bind('style.fade') ease v-bind('style.insert');
	}

	/* TODO: use translate */

	.disk-enter-from,
	.disk-leave-to {
		top: v-bind('style.diskOffset');
		opacity: 0;
	}

	.disk-leave-from,
	.disk-enter-to {
		top: -v-bind('style.diskOffset');
	}
</style>
