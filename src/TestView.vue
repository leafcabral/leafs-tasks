<script setup lang="ts">
	import { ref } from 'vue'
	import ComputerOnOff from './components/ComputerOnOff.vue'
	import ComputerToggle from './components/ComputerToggle.vue'
	import FileManager from './components/FileManager.vue'
	import ScreenCommands from './components/ScreenCommands.vue'
	import ScreenWrapper from './components/ScreenWrapper.vue'
	import TaskView from './components/TaskView.vue'

	const computerOn = ref<boolean>()
</script>

<template>
	<ScreenWrapper :computer-on="computerOn">
		<template #screen>
			<Transition name="computerOnOff">
				<main class="flex flex-col gap-4" v-show="computerOn">
					<section class="font-mono">
						<h3 class="font-bold">Actions</h3>
						<ScreenCommands />
					</section>

					<section class="font-mono">
						<h3 class="font-bold">Tasks</h3>
						<TaskView />
					</section>
				</main>
			</Transition>
		</template>

		<template #computer>
			<section class="flex flex-col gap-2 p-4">
				<ComputerOnOff class="ml-auto" v-model="computerOn" />

				<label for="idb-enabled" class="select-none flex gap-2">
					<ComputerToggle id="idb-enabled" :enabled="computerOn" />
					<span>IDB Enabled</span>
				</label>

				<FileManager class="flex-col!" />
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
