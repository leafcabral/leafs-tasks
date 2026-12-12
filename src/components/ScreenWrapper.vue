<template>
	<div class="h-screen w-screen p-8 overflow-clip" id="window-wrapper">
		<div class="absolute inset-0 size-full -z-1" id="window-background"></div>
		<div class="size-full flex flex-col xl:flex-row items-center gap-4 *:bg-black *:*:size-full">
			<div class="w-full h-full">
				<div id="screen">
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
		@apply border-8 [border-style:outset] border-yellow-100;
	}

	#screen {
		@apply bg-cyan-950/50 text-green-400 accent-green-400 px-4 py-3 ring-3 ring-inset ring-yellow-100/50 selection:bg-green-400 selection:text-black;
	}

	#computer {
		@apply bg-yellow-100/80;
	}
</style>
