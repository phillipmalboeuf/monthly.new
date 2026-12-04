<script lang="ts">
	import { grid } from '#lib/styles/grid.css.ts'
	import { btn } from '#lib/styles/button.css.ts'
	import simon from '#lib/assets/simon.jpeg?enhanced'
	import calum from '#lib/assets/calum.jpeg?enhanced'
	import julien from '#lib/assets/julien.jpeg?enhanced'
	import alejandro from '#lib/assets/alejandro.jpeg?enhanced'
	import team from '#lib/assets/team.jpeg?enhanced'
  import Studio from '#lib/components/Studio.svelte';

	const barbers = [
		{
			name: 'Simon Chercuitte',
			title: 'Barbier',
			insta: 'monthlybarber',
			href: 'https://online.getsquire.com/book/monthly-barber-mile-end-montreal-1/professional',
			photo: simon
		},
		{
			name: 'Calum Anderson',
			title: 'Barbier',
			href: 'https://online.getsquire.com/book/monthly-barber-mile-end-montreal-1/professional',
			photo: calum
		},
		{
			name: 'Julien Charron-Forget',
			title: 'Barbier',
			href: 'https://online.getsquire.com/book/monthly-barber-mile-end-montreal-1/professional',
			photo: julien
		},
		{
			name: 'Alejandro Arredondo',
			title: 'Barbier',
			href: 'https://alearredondo.square.site',
			photo: alejandro
		}
	]

	const map =
		'https://images.ctfassets.net/igsltvx7i8jl/6VqXMqVrHMeOd6ptrEih2d/c74219985ae574d9597d06b03cae533f/map_monthly.png'

	function click(name: string) {
		if (typeof ga === 'function') {
			ga('send', 'event', 'reservations', 'click', name)
		}
	}
</script>

<svelte:head>
	<title>Barber – Monthly Studio</title>
	<meta property="og:title" content="Barber – Monthly Studio" />
	<meta name="twitter:title" content="Barber – Monthly Studio" />

	<meta
		name="description"
		content="Plus qu'une chose revient de façon mensuelle dans la vie de l'homme d'aujourd'hui: une visite chez son barbier."
	/>
	<meta
		property="og:description"
		content="Plus qu'une chose revient de façon mensuelle dans la vie de l'homme d'aujourd'hui: une visite chez son barbier."
	/>
	<meta
		name="twitter:description"
		content="Plus qu'une chose revient de façon mensuelle dans la vie de l'homme d'aujourd'hui: une visite chez son barbier."
	/>

	<meta property="og:image" content="{map}?w=1200&h=630" />
	<meta name="twitter:image" content="{map}?w=600&h=314" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<figure class="studio">
	<div>
		<enhanced:img src={team} alt="Team Monthly Studio" sizes="(max-width: 900px) 100vw, 50vw" />
		<Studio />
	</div>
	<figcaption>Monthly Studio</figcaption>
</figure>

<section class="tagline">
	<h3>
		Plus qu'une chose revient de façon mensuelle dans la vie de l'homme d'aujourd'hui: une visite chez son barbier.
	</h3>
</section>

<section id="reservations" class={grid({ columns: 4 })}>
	{#each barbers as { name, href, insta, title, photo }}
		<article>
			<center>
				<a {href} onclick={() => click(name)} rel="external" target="_blank" aria-label={`Prendre un rendez-vous avec ${name}`}>
					<figure>
						<enhanced:img src={photo} alt={name} sizes="(max-width: 900px) 100vw, 50vw" title={name} />
					</figure>
				</a>
				<h4>{name}</h4>
				<h6>
					{title}{#if insta}&nbsp;<a
							href="https://instagram.com/{insta}"
							rel="external"
							target="_blank">@{insta}</a
						>{/if}
				</h6>
				<a class={btn()} {href} onclick={() => click(name)} rel="external" target="_blank"
					>Prendre un rendez-vous</a
				>
			</center>
		</article>
	{/each}
</section>

<section>
	<!-- <a
		class="h3"
		href="https://goo.gl/maps/USFg4ZELRBuGxSTj9"
		rel="external"
		target="_blank"
	>
		<h3>Nous avons déménagé!</h3>
		<figure>
			<Picture url={map} title="New Monthly Studio location" ar={0.42} />
		</figure>
	</a> -->
</section>

<style>
	section {
		margin-bottom: 5vh;
	}

	section.right {
		text-align: right;
	}

	section.tagline {
		text-align: center;
		margin: 6rem 0 6rem;
	}

	@media screen and (max-width: 888px) {
		section.tagline {
			/* text-align: center; */
		}
	}

	figure.studio {
		/* margin: 6rem 0 2rem; */
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 0 0 4rem;
		width: auto;
		max-width: 100vw;
		height: 100vh;
	}

	figure.studio div {
		position: relative;
	}

	figure.studio :global(img) {
		width: auto;
		max-width: 100vw;
		height: 100vh;
		object-fit: cover;
	}

	figure.studio :global(svg) {
		position: absolute;
		bottom: 0;
		right: 0;
		padding: 2rem;
		z-index: 2;
		width: 33vh;
		height: auto;
	}

	figcaption {
		font-size: 0;
	}

	article figure {
		margin: 0 0 1rem;
	}

	article figure :global(img) {
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1.5;
		object-fit: cover;
	}

	article figure {
		/* filter: saturate(0); */
		/* transition: filter 0.666s; */
	}

	article:hover figure {
		/* filter: saturate(1); */
	}

	a:hover ~ a,
	a:focus ~ a {
		color: #e72349;
	}
</style>
