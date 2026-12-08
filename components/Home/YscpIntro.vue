<template>
	<article
		id="yscp-article"
		ref="section"
		class="yscp-section container relative mx-auto flex min-h-screen flex-col items-center justify-center gap-12 px-5 py-12 md:px-8 md:py-16 lg:flex-row"
		aria-labelledby="home-yscp-heading"
	>
		<div class="yscp-text relative z-10 flex min-w-0 flex-col gap-6">
			<h2 id="home-yscp-heading" class="product-title text-[24px] font-bold md:text-[36px] lg:text-[48px]">
				{{ t("home.intro.yscp.title") }}
			</h2>
			<div class="title-decoration h-[3px] w-4/5 origin-left bg-gradient-to-r from-primary to-transparent" aria-hidden="true"></div>

			<ul class="flex flex-wrap gap-2" role="list">
				<li v-for="tag in tags" :key="tag" class="feature-tag">{{ t(`home.intro.yscp.tags.${tag}`) }}</li>
			</ul>

			<p class="yscp-subtitle text-xs opacity-80 md:text-base lg:text-2xl">
				{{ t("home.intro.yscp.subtitle") }}<br />
				{{ t("home.intro.yscp.subtitle_br") }}
			</p>

			<p class="benefit-section relative pl-4 text-base md:text-2xl lg:text-4xl">
				{{ t("home.intro.yscp.benefit1") }}<br />
				{{ t("home.intro.yscp.benefit2") }}<br />
				{{ t("home.intro.yscp.benefit3") }}
			</p>
		</div>

		<ol class="feature-circles relative isolate grid shrink-0 grid-cols-2" :class="{ 'waves-playing': wavesPlaying }">
			<li
				v-for="(feature, index) in features"
				:key="feature.key"
				class="yscp-circle col-span-2 flex aspect-square w-[135px] flex-col items-center justify-center rounded-full text-center font-bold shadow-lg min-[360px]:w-[150px] sm:w-[200px] md:w-[300px]"
				:class="feature.position"
			>
				<span class="text-[18px] opacity-80 sm:text-[24px] md:text-[36px]" aria-hidden="true">0{{ index + 1 }}</span>
				<span class="max-w-[85%] text-[12px] sm:text-[16px] md:text-[24px]">{{ t(`home.intro.yscp.features.${feature.key}`) }}</span>
			</li>
		</ol>
	</article>
</template>

<script setup>
import { inject, onMounted, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const scrollAnimation = inject("scrollAnimation", null);
const tags = ["integration", "security", "performance", "usability"];
const features = [
	{ key: "central_management", position: "col-start-2 -ml-[15px] sm:-ml-[25px] md:ml-0" },
	{ key: "software_hardware_integration", position: "col-start-1 -mt-[75px] ml-[5px] sm:-mt-[100px] md:-mt-[150px] md:ml-[75px]" },
	{ key: "complete_solution", position: "col-start-2 -ml-[15px] -mt-[95px] sm:-ml-[25px] sm:-mt-[125px] md:-mt-[175px]" }
];

const section = ref(null);
const wavesPlaying = ref(false);
let animation;

onMounted(async () => {
	if (!scrollAnimation || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const { ScrollTrigger } = await scrollAnimation.initScrollPlugins();
	const element = section.value;
	if (!element || !ScrollTrigger) return;

	const { gsap } = scrollAnimation;
	const select = gsap.utils.selector(element);
	animation = gsap.context(() => {
		gsap.timeline({
			scrollTrigger: {
				trigger: element,
				start: "top 75%",
				toggleActions: "play none none none",
				onToggle: ({ isActive }) => { wavesPlaying.value = isActive; }
			}
		})
			.from(select(".yscp-text"), { opacity: 0, y: 36, duration: 0.85, ease: "power2.out" })
			.from(select(".title-decoration"), { scaleX: 0, duration: 0.65, ease: "power2.out" }, 0.15)
			.from(select(".feature-tag"), { opacity: 0, y: 14, duration: 0.5, stagger: 0.08, ease: "back.out(1.5)" }, 0.25)
			.from(select(".yscp-circle"), { opacity: 0, scale: 0.7, y: 30, duration: 0.8, stagger: 0.22, ease: "elastic.out(1, 0.75)" }, 0.25);
	}, element);
});

onBeforeUnmount(() => animation?.revert());
</script>

<style scoped>
.yscp-section {
	scroll-margin-top: 1rem;
}

.product-title {
	color: #dd1c1c;
	text-shadow: 0 0 5px #dd1c1c4d;
}

.feature-tag {
	padding: 4px 10px;
	border-radius: 20px;
	background: linear-gradient(135deg, #dd1c1c, #9e0e0e);
	box-shadow: 0 2px 4px #dd1c1c4d;
	color: #fff;
	font-weight: 600;
}

.benefit-section::before {
	position: absolute;
	inset: 0.4em auto auto -0.3rem;
	width: 5px;
	height: 80%;
	background: linear-gradient(#dd1c1c, transparent);
	content: "";
}

.yscp-circle {
	position: relative;
	z-index: 1;
	background: radial-gradient(closest-side, #d9d9d9, #fff);
	color: #212a37;
}

.feature-circles::before,
.feature-circles::after {
	position: absolute;
	inset: 3%;
	border: 1px solid #dd1c1c50;
	border-radius: 50%;
	opacity: 0;
	pointer-events: none;
	content: "";
}

.feature-circles.waves-playing::before,
.feature-circles.waves-playing::after {
	animation: yscp-wave 6s linear infinite both;
}

.feature-circles.waves-playing::after {
	animation-delay: 3s;
}

@keyframes yscp-wave {
	0% { transform: scale(0.55); opacity: 0.65; }
	66%, 100% { transform: scale(1.2); opacity: 0; }
}

@media (max-width: 639px) {
	.feature-tag {
		padding: 3px 8px;
		font-size: 0.75rem;
	}

	.benefit-section::before {
		inset-inline-start: 0;
		width: 3px;
	}
}

@media (prefers-reduced-motion: reduce) {
	.feature-circles.waves-playing::before,
	.feature-circles.waves-playing::after {
		animation: none;
	}
}
</style>
