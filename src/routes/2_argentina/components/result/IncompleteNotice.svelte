<script lang="ts">
	import { t } from '../../text';
	import { MAX_PICKS } from '$lib/constants/picks';
	import { fillRandomPicks } from '$lib/stores/picks';

	let { picked }: { picked: number } = $props();
</script>

<div class="mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
	<span class="kicker">{$t('results.kicker')}</span>
	<h2 class="text-3xl md:text-4xl">{$t('results.incomplete.title')}</h2>
	<p class="prose-story text-base-content/80">
		{$t('results.incomplete.text', { picked, max: MAX_PICKS })}
	</p>
	<button type="button" class="btn btn-primary" onclick={fillRandomPicks}>
		{$t('results.incomplete.button')}
	</button>
</div>
