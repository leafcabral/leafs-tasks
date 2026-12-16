<script setup lang="ts">
	import ComputerToggle from './components/ComputerToggle.vue'
	import FileManager from './components/FileManager.vue'
	import ScreenCommands from './components/ScreenCommands.vue'
	import ScreenWrapper from './components/ScreenWrapper.vue'
	import TaskView from './components/TaskView.vue'
</script>

<template>
	<ScreenWrapper>
		<template #screen>
			<main class="flex flex-col gap-4">
				<section class="font-mono">
					<h3 class="font-bold">Actions</h3>
					<ScreenCommands />
				</section>

				<section class="font-mono">
					<h3 class="font-bold">Tasks</h3>
					<TaskView />
				</section>
			</main>
		</template>

		<template #computer>
			<section class="flex flex-col gap-2 p-4">
				<label for="idb-enabled" class="select-none flex gap-2">
					<ComputerToggle id="idb-enabled" />
					<span>IDB Enabled</span>
				</label>

				<FileManager class="flex-col!" />
			</section>
		</template>
	</ScreenWrapper>
</template>
