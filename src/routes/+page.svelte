<script lang="ts">
	import Contact from '$lib/components/Contact.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import History from '$lib/components/History.svelte';
	import Method from '$lib/components/Method.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo description="Ingénieur DevOps & IA à Lyon : CI/CD, Kubernetes, infra self-host." />

<SiteHeader />
<main id="top">
	<Hero />
	<Projects />
	<Method />
	<History />
	<Contact />
</main>
