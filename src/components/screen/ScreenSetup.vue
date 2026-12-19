<script setup lang="ts">
	import { useComputer } from '@/stores/computerStore'

	const computerStore = useComputer()
</script>

<template>
	<div id="screen-border-out" class="border-8 border-outset border-computer bg-computer p-2">
		<div class="absolute h-12! w-100! bg-computer/60 top-full center-x -z-1"></div>

		<div
			id="screen-border-in"
			class="border-8 border-inset border-computer"
			style="box-shadow: inset 0 0 10px black"
		>
			<div
				id="screen"
				class="overflow-clip relative"
				:class="!computerStore.isOn ? 'bg-black' : 'bg-screenmix'"
				style="transition: background 500ms ease"
			>
				<RouterView v-slot="{ Component }">
					<Transition name="power">
						<component :is="Component" />
					</Transition>
				</RouterView>
			</div>
		</div>
	</div>
</template>

<style lang="css" scoped>
	@reference "@/assets/style.css";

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

	.power-enter-active,
	.power-leave-active {
		transition-duration: 500ms;
		transition-timing-function: ease;
		transition-property: opacity filter;
	}

	.power-enter-from,
	.power-leave-to {
		opacity: 0;
		filter: grayscale(1);
	}
</style>
