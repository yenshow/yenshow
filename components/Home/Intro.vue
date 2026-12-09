<template>
	<section id="intro-section" class="home-intro" aria-labelledby="home-yscp-heading">
		<YscpIntro />
		<HomePlatformCards />
		<HomeInteractivePreview />
	</section>
</template>

<script setup>
import HomeInteractivePreview from "~/components/Home/InteractivePreview.vue";
import HomePlatformCards from "~/components/Home/PlatformCards.vue";
import YscpIntro from "~/components/Home/YscpIntro.vue";
</script>

<style scoped>
.home-intro {
	--intro-ink: #182e2b;
	--intro-muted: #435e59;
	--intro-width: 76rem;
	display: flex;
	flex-direction: column;
	gap: clamp(2.5rem, 5vw, 4.5rem);
	margin-block: clamp(4rem, 9vw, 10rem);
	padding-block: clamp(2.5rem, 5vw, 5rem);
	background: linear-gradient(180deg, #f1f7f1ee, #f8fbf8f0 56%, #f1f7f1db);
	color: var(--intro-ink);
}
</style>
