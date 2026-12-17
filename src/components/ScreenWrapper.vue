<script setup lang="ts">
	import { useComputer } from '@/stores/computerStore'

	const computerStore = useComputer()
</script>

<template>
	<div id="window-wrapper" class="h-screen w-screen p-8 overflow-clip bg-transparent">
		<div id="window-background" class="absolute inset-0 size-full -z-1"></div>

		<div id="setup" class="size-full flex flex-col xl:flex-row items-center gap-4 *:*:size-full">
			<div id="screen-border-out" class="border-8 border-outset border-computer bg-computer p-2">
				<div class="absolute h-12! w-100! bg-computer/60 top-full center-x -z-1"></div>

				<div
					id="screen-border-in"
					class="border-8 border-inset border-computer"
					style="box-shadow: inset 0 0 10px black"
				>
					<div
						id="screen"
						class="overflow-clip text-green accent-green px-4 py-3 selection:bg-green selection:text-black"
						:class="!computerStore.isOn ? 'bg-black' : 'bg-screenmix'"
						style="transition: background 500ms ease"
					>
						<slot name="screen"></slot>
					</div>
				</div>
			</div>

			<div
				id="computer-wrapper"
				class="w-full h-50 xl:w-100 xl:h-full border-12 border-outset border-computer bg-computer/80"
			>
				<div id="computer">
					<slot name="computer"></slot>
				</div>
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

	#screen-border-out,
	#screen-border-in,
	#screen {
		@apply size-full relative;
	}

	#screen-border-in::after {
		content: '';
		@apply absolute inset-0 pointer-events-none;
		box-shadow: inset 0 0 15px black;
	}
</style>
