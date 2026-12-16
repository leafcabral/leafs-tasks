<script setup lang="ts">
	import { useComputer } from '@/stores/computerStore'

	const computerStore = useComputer()
</script>

<template>
	<div class="h-screen w-screen p-8 overflow-clip" id="window-wrapper">
		<div class="absolute inset-0 size-full -z-1" id="window-background"></div>
		<div class="size-full flex flex-col xl:flex-row items-center gap-4 *:bg-black *:*:size-full">
			<div class="w-full h-full relative">
				<div class="absolute h-12! w-100! bg-computer/60 top-full center-x -z-1"></div>

				<div id="screen" :class="!computerStore.isOn ? 'bg-black!' : ''">
					<slot name="screen"></slot>
				</div>
			</div>
			<div class="w-full h-50 xl:w-100 xl:h-full">
				<div id="computer">
					<slot name="computer"></slot>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="css" scoped>
	@reference "@/assets/style.css";

	#window-wrapper {
		@apply bg-transparent;
	}

	#window-background {
		/* @apply bg-linear-[0deg,purple_5%,indianred_50%,indianred_50%,orange]; */
		@apply bg-black;
	}

	#screen,
	#computer {
		@apply border-12 border-outset border-computer;
	}

	/* 05334580 */
	#screen {
		@apply bg-screenmix text-green accent-green px-4 py-3 ring-3 ring-inset ring-computer/50 selection:bg-green selection:text-black;
		transition: background 500ms ease;
	}

	#computer {
		@apply bg-computer/80;
	}
</style>
