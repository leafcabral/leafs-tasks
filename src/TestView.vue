<script setup lang="ts">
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
			<p>computer</p>
		</template>
	</ScreenWrapper>
</template>
