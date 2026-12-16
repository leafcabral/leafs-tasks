<script setup lang="ts">
	import { FILE_MIME_TYPE, useTaskStore } from '@/stores/tasksStore'
	import { fileOpen } from 'browser-fs-access'
	import { computed, onMounted, onUnmounted } from 'vue'

	const taskStore = useTaskStore()
	const isFilePresent = computed(() => !!taskStore.file)

	const style = {
		diskOffset: '0.75rem',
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
	<div class="w-full border-2 border-black/70 p-2 flex flex-col gap-1 justify-between font-mono">
		<div
			style="box-shadow: inset 1px 1px 3px rgb(0 0 0 / 0.6)"
			class="h-fit w-full px-3 py-1 bg-blue-200 overflow-clip border-2 border-black"
			:class="!taskStore.file ? 'brightness-70' : ''"
			id="sign"
		>
			<p id="textsign">
				{{ taskStore.file?.name ?? 'No file inserted' }}
				<!-- Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae enim quibusdam rem, sapiente repellendus deleniti saepe, adipisci ipsa odio quisquam incidunt ullam in quis natus quo praesentium, architecto dolorum doloremque. -->
			</p>
		</div>

		<div class="w-full px-3 py-1 bg-black/10 flex items-center justify-between">
			<div class="flex flex-row gap-4 select-none">
				<button
					v-for="(v, idx) in [
						{ onclick: selectFile, label: '&#9206;' },
						{ onclick: taskStore.removeFile, label: '&#9207;' },
					]"
					:key="idx"
					@click="v.onclick"
					class="cursor-pointer rounded p-1 underline active:bg-black/10 size-6 leading-none"
				>
					{{ v.label }}
				</button>
			</div>

			<div style="box-shadow: inset 2px 2px 3px" class="w-16 h-2 bg-black/20 relative">
				<div
					class="absolute flex flex-col items-center h-fit w-full overflow-clip select-none"
					:class="!isFilePresent ? 'pointer-events-none' : ''"
				>
					<Transition name="disk">
						<img
							v-if="isFilePresent"
							src="@/assets/floppy-disk.png"
							class="absolute w-15 cursor-pointer"
							:style="{ top: `-${style.diskOffset}` }"
							@click.prevent="taskStore.removeFile"
						/>
					</Transition>

					<div class="h-20"></div>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="css" scoped>
	@reference "@/assets/style.css";

	#textsign {
		height: 1lh;
		white-space: nowrap;
		animation: textsign 5s linear infinite;
	}
	#sign:hover #textsign {
		animation-play-state: paused;
	}
	@keyframes textsign {
		/* from {
			margin-right: 0;
		} */
		/* to {
			transform: translateX(-100%);
		} */
	}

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

	.disk-enter-from,
	.disk-leave-to {
		top: v-bind('style.diskOffset') !important;
		opacity: 0;
	}

	.disk-leave-from,
	.disk-enter-to {
		top: -v-bind('style.diskOffset') !important;
	}
</style>
