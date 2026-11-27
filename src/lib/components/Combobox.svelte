<script lang="ts" module>
	export type ComboOption = {
		value: string;
		label: string;
		/** Aclaracion al lado, ej. cuantos hay */
		detail?: string;
		/** Texto extra por el que tambien se lo encuentra */
		search?: string;
	};
	export type ComboGroup = { label?: string; options: ComboOption[] };
</script>

<script lang="ts">
	/**
	 * Desplegable con buscador: lo que se escribe se ve y filtra las opciones. La cruz borra la seleccion.
	 * `value` vacio = nada elegido (se muestra `placeholder`).
	 */
	let {
		groups,
		value = $bindable(''),
		label,
		placeholder,
		clearLabel,
		emptyLabel,
		class: width = 'w-64'
	}: {
		groups: ComboGroup[];
		value: string;
		label: string;
		placeholder: string;
		clearLabel: string;
		/** Que decir si nada coincide con lo escrito */
		emptyLabel: string;
		class?: string;
	} = $props();

	const id = $props.id();

	let input = $state<HTMLInputElement>();
	let list = $state<HTMLDivElement>();
	let open = $state(false);
	let query = $state('');
	let cursor = $state(0);

	// sin mayusculas ni tildes
	const plain = (text: string) =>
		text
			.normalize('NFD')
			.replace(/\p{Diacritic}/gu, '')
			.toLowerCase();

	const selected = $derived(groups.flatMap((g) => g.options).find((o) => o.value === value));

	/** Los grupos con lo que coincide, y la posicion de cada opcion en la lista entera */
	const matches = $derived.by(() => {
		const wanted = plain(query.trim());
		let position = 0;
		return groups
			.map((group) => ({
				label: group.label,
				options: group.options
					.filter((o) => !wanted || plain(`${o.label} ${o.search ?? ''}`).includes(wanted))
					.map((o) => ({ ...o, position: position++ }))
			}))
			.filter((group) => group.options.length);
	});
	const flat = $derived(matches.flatMap((g) => g.options));

	function show() {
		if (open) return;
		query = '';
		cursor = Math.max(
			0,
			flat.findIndex((o) => o.value === value)
		);
		open = true;
		requestAnimationFrame(reveal);
	}

	function close() {
		open = false;
		query = '';
	}

	function pick(option: ComboOption) {
		value = option.value;
		close();
		input?.blur();
	}

	// se mueve solo la lista: scrollIntoView tambien correria la pagina
	function reveal() {
		const current = list?.querySelector<HTMLElement>(`[data-position="${cursor}"]`);
		if (!list || !current) return;
		if (current.offsetTop < list.scrollTop) list.scrollTop = current.offsetTop;
		else if (current.offsetTop + current.offsetHeight > list.scrollTop + list.clientHeight)
			list.scrollTop = current.offsetTop + current.offsetHeight - list.clientHeight;
	}

	function keys(event: KeyboardEvent) {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			if (!open) return show();
			const step = event.key === 'ArrowDown' ? 1 : -1;
			cursor = (cursor + step + flat.length) % (flat.length || 1);
			requestAnimationFrame(reveal);
		} else if (event.key === 'Enter' && open) {
			event.preventDefault();
			if (flat[cursor]) pick(flat[cursor]);
		} else if (event.key === 'Escape') {
			close();
			input?.blur();
		}
	}
</script>

<div class="flex items-center gap-2 text-sm">
	<label for={id} class="font-semibold">{label}</label>
	<div class="relative max-w-full {width}">
		<input
			bind:this={input}
			{id}
			type="text"
			role="combobox"
			aria-expanded={open}
			aria-controls="{id}-list"
			aria-activedescendant={open && flat[cursor] ? `${id}-${cursor}` : undefined}
			aria-autocomplete="list"
			autocomplete="off"
			spellcheck="false"
			class="input w-full cursor-pointer truncate input-sm focus:cursor-text {value
				? 'pr-14'
				: 'pr-8'} {selected && open ? '' : 'placeholder:text-base-content'}"
			value={open ? query : (selected?.label ?? '')}
			placeholder={open ? (selected?.label ?? placeholder) : placeholder}
			oninput={(e) => {
				show();
				query = e.currentTarget.value;
				cursor = 0;
				if (list) list.scrollTop = 0;
			}}
			onfocus={show}
			onclick={show}
			onblur={close}
			onkeydown={keys}
		/>

		{#if value}
			<button
				type="button"
				class="absolute top-1/2 right-7 z-10 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center text-base text-base-content/60 hover:text-base-content"
				aria-label={clearLabel}
				title={clearLabel}
				onmousedown={(e) => e.preventDefault()}
				onclick={() => {
					value = '';
					close();
				}}
			>
				×
			</button>
		{/if}
		<!-- la flechita: solo decora, el click llega al campo -->
		<svg
			class="pointer-events-none absolute top-1/2 right-2.5 z-10 size-3 -translate-y-1/2 {open
				? 'rotate-180'
				: ''}"
			viewBox="0 0 12 12"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			aria-hidden="true"
		>
			<path d="m2 4 4 4 4-4" />
		</svg>

		{#if open}
			<div
				bind:this={list}
				id="{id}-list"
				role="listbox"
				tabindex="-1"
				class="absolute z-50 mt-1 max-h-72 w-full min-w-56 overflow-y-auto overscroll-contain border border-base-300 bg-base-200 py-1 shadow-lg"
				onmousedown={(e) => e.preventDefault()}
			>
				{#each matches as group (group.label)}
					{#if group.label}
						<p class="px-3 pt-2 pb-1 text-xs font-bold text-base-content/50">{group.label}</p>
					{/if}
					{#each group.options as option (option.value)}
						<button
							type="button"
							id="{id}-{option.position}"
							data-position={option.position}
							role="option"
							tabindex="-1"
							aria-selected={option.value === value}
							class="flex w-full cursor-pointer justify-between gap-2 px-3 py-1 text-left {option.position ===
							cursor
								? 'bg-base-300'
								: ''} {option.value === value ? 'font-bold' : ''}"
							onpointermove={() => (cursor = option.position)}
							onclick={() => pick(option)}
						>
							<span>{option.label}</span>
							{#if option.detail}<span class="text-base-content/50">{option.detail}</span>{/if}
						</button>
					{/each}
				{:else}
					<p class="px-3 py-1 text-base-content/60">{emptyLabel}</p>
				{/each}
			</div>
		{/if}
	</div>
</div>
