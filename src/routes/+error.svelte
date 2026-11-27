<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ErrorScreen from '$lib/components/ErrorScreen.svelte';
	import { t } from '$lib/i18n';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<ErrorScreen
	code={page.status}
	title={$t(missing ? 'error.notFound.title' : 'error.generic.title')}
	body={$t(missing ? 'error.notFound.body' : 'error.generic.body')}
>
	{#snippet actions()}
		{#if !missing}
			<button type="button" class="btn btn-outline" onclick={() => location.reload()}>
				{$t('error.retry')}
			</button>
		{/if}
		<a class="btn btn-primary" href={resolve('/')}>{$t('error.home')}</a>
	{/snippet}
</ErrorScreen>
