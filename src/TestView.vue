<script setup lang="ts">
	import ComputerOnOff from './components/ComputerOnOff.vue'
	import ComputerToggle from './components/ComputerToggle.vue'
	import ScreenCommands from './components/ScreenCommands.vue'
	import ScreenWrapper from './components/ScreenWrapper.vue'
	import TaskView from './components/TaskView.vue'
	import FileManager from './components/FileManager.vue'
	import { useComputer } from './stores/computerStore.ts'
	import BaseWindow from './components/BaseWindow.vue'

	const computerStore = useComputer()
</script>

<template>
	<ScreenWrapper>
		<template #screen>
			<Transition name="computerOnOff">
				<main class="flex flex-col gap-4 overflow-clip" v-show="computerStore.isOn">
					<section class="font-mono">
						<h3 class="font-bold">Actions</h3>
						<ScreenCommands />
					</section>

					<section class="font-mono">
						<h3 class="font-bold">Tasks</h3>
						<TaskView />
					</section>

					<BaseWindow visible title="Test">
						<p class="w-100 p-2">
							Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit perferendis praesentium
							amet aliquid, quia deleniti, dolore ducimus perspiciatis quae, quasi quidem! Eius aut
							tenetur aspernatur? Obcaecati possimus dicta commodi maxime!
						</p>
					</BaseWindow>
				</main>
			</Transition>
		</template>

		<template #computer>
			<section class="flex flex-col gap-2 p-4" style="font-family: cursive">
				<ComputerOnOff class="ml-auto" />

				<hr />

				<label for="idb-enabled" class="select-none flex gap-2">
					<ComputerToggle id="idb-enabled" />
					<span>IDB Enabled</span>
				</label>

				<hr />

				<label for="file-enabled" class="select-none flex gap-2">
					<ComputerToggle id="file-enabled" />
					<span>File Sync Enabled</span>
				</label>
				<FileManager />
			</section>
		</template>
	</ScreenWrapper>
</template>

<style lang="css" scoped>
	.computerOnOff-enter-active,
	.computerOnOff-leave-active {
		transition-duration: 500ms;
		transition-timing-function: ease;
		transition-property: opacity filter;
	}

	.computerOnOff-enter-from,
	.computerOnOff-leave-to {
		opacity: 0;
		filter: grayscale(1);
	}
</style>
