<script setup lang="ts">
	import ScreenSetup from './screen/ScreenSetup.vue'
	import ComputerSetup from './computer/ComputerSetup.vue'
</script>

<template>
	<div id="window-wrapper" class="h-screen w-screen p-8 overflow-clip bg-transparent">
		<div id="window-background" class="absolute inset-0 size-full -z-1"></div>

		<div id="setup" class="size-full flex flex-col xl:flex-row items-center gap-4 *:bg-black">
			<div id="screen-area" class="size-full">
				<ScreenSetup />
			</div>

			<div id="computer-area" class="w-full h-50 xl:w-100 xl:h-full">
				<ComputerSetup />
			</div>
		</div>
	</div>
</template>

<style lang="css" scoped>
	@reference "@/assets/style.css";

	#window-background {
		/* @apply bg-linear-[0deg,purple_5%,indianred_50%,indianred_50%,orange]; */
		@apply bg-black;
	}
</style>
