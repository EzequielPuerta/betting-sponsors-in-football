<script lang="ts">
	import { t } from '$lib/i18n';
</script>

<footer class="border-t border-base-300 bg-base-200 py-10 font-sans text-sm text-base-content/70">
	<div class="column flex flex-col gap-3">
		<p>
			<strong class="text-base-content">{$t('footer.sources.title')}</strong>
			{$t('footer.sources.body')}
		</p>
		<p>
			<strong class="text-base-content">{$t('footer.index.title')}</strong>
			{$t('footer.index.body')}
		</p>
		<p>{$t('footer.note')}</p>
		<p>{$t('footer.intro')}</p>
	</div>
</footer>
