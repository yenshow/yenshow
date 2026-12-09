<template>
	<NuxtLink
		:to="to"
		:class="[
			'group relative flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
			variant === 'dark'
				? 'rounded-xl border border-sky-600/30 bg-sky-800/30 hover:border-sky-400/50 hover:bg-sky-800/50 hover:shadow-xl focus-visible:outline-sky-300'
				: 'rounded-2xl border border-slate-200 bg-white shadow-md hover:shadow-xl focus-visible:outline-slate-400'
		]"
		:aria-label="cta"
	>
		<div :class="['h-2 w-full shrink-0 bg-gradient-to-r', accent]" aria-hidden="true" />

		<div
			:class="[
				'relative aspect-[16/10] w-full shrink-0 overflow-hidden',
				variant === 'dark' ? 'border-b border-sky-600/20 bg-slate-900/40' : 'border-b border-slate-100 bg-slate-50'
			]"
		>
			<img
				:src="image"
				:alt="title"
				class="h-full w-full object-contain object-center p-3 transition-transform duration-300 group-hover:scale-[1.02] md:p-4"
				loading="lazy"
			/>
		</div>

		<div :class="['flex flex-1 flex-col', variant === 'dark' ? 'p-5' : 'p-6 md:p-8']">
			<p
				:class="[
					'mb-1.5 text-sm font-semibold md:mb-2 md:text-base',
					variant === 'dark' ? 'text-sky-300' : linkClass
				]"
			>
				{{ field }}
			</p>
			<h4
				:class="[
					'mb-2 font-bold leading-snug md:mb-3',
					variant === 'dark' ? 'text-lg text-white' : 'text-2xl text-slate-800 md:text-3xl'
				]"
			>
				{{ title }}
			</h4>
			<p
				:class="[
					'flex-1 text-sm leading-relaxed md:text-base',
					variant === 'dark' ? 'text-sky-100/80' : 'text-slate-600'
				]"
			>
				{{ description }}
			</p>
			<span
				:class="[
					'mt-4 inline-flex items-center gap-2 text-sm font-medium transition-all group-hover:gap-3 md:mt-6 md:text-base',
					variant === 'dark' ? 'text-sky-300 group-hover:text-white' : linkClass
				]"
			>
				{{ cta }}
				<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H7" />
				</svg>
			</span>
		</div>
	</NuxtLink>
</template>

<script setup>
defineProps({
	to: { type: String, required: true },
	field: { type: String, required: true },
	title: { type: String, required: true },
	description: { type: String, required: true },
	cta: { type: String, required: true },
	image: { type: String, required: true },
	accent: { type: String, required: true },
	linkClass: { type: String, default: "text-blue-600" },
	variant: { type: String, default: "light" }
});
</script>
