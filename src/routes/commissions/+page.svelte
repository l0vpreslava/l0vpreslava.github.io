<script lang="ts">
  import { tick } from 'svelte';

  const framings = [
    { name: 'Headshot', description: 'Shoulders-up portrait', price: 1500, image: 'dark-maid', crop: '25%' },
    { name: 'Half body', description: 'Waist-up illustration', price: 3000, image: 'crimson-slacks', crop: '18%' },
    { name: 'Full body', description: 'Head-to-toe illustration', price: 4000, image: 'daylight', crop: '30%' }
  ];
  const backgrounds = [
    { name: 'Simple', description: 'Solid color, pattern, or image', min: 0, max: 0 },
    { name: 'Complex', description: 'A setting drawn for your piece', min: 800, max: 8000 }
  ];

  const paymentMethods = ['PayPal', 'Boosty', 'Freedom', 'OTP', 'Sber / SBP'];
  const excludedSubjects = ['Gore', 'Mecha', 'Elderly characters', 'Masculine characters', 'Anthro', 'Male characters', 'Pornography'];

  const usd = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger'
  });
  const rub = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

  let framing = $state(0);
  let background = $state(0);
  let characters = $state(1);
  let versions = $state(0);
  let privateOrder = $state(false);
  let returning = $state(false);
  let payment = $state('');
  let details = $state('');
  let briefField: HTMLTextAreaElement;
  let feedback = $state('');
  let copiedBrief = $state('');
  let selectedFraming = $derived(framings[framing]);
  let selectedBackground = $derived(backgrounds[background]);
  let artPrice = $derived(selectedFraming.price * characters);
  let discount = $derived(returning ? 0.9 : 1);
  let min = $derived((artPrice + selectedBackground.min + versions * 500) * discount);
  let max = $derived((artPrice + selectedBackground.max + versions * 2500) * discount);
  let estimate = $derived(priceRange(min, max));
  let baseRate = $derived(priceRange(min, max, true));
  let brief = $derived([
    "Hi l0vpre! I'd like to request an illustration.",
    '',
    `Framing: ${selectedFraming.name}`,
    `Characters: ${characters}`,
    `Background: ${selectedBackground.name}`,
    `Alternative versions: ${versions}`,
    `Keep the artwork private: ${privateOrder ? 'Yes, please' : 'No request'}`,
    `Frequent client discount: ${returning ? 'Requested' : 'No'}`,
    ...(payment ? [`Preferred payment: ${payment}`] : []),
    `Estimate: ${estimate} USD (indicative, based on ${baseRate}). Please confirm the final quote.`,
    '',
    `Idea and references: ${details.trim() || "I'll send details in chat."}`
  ].join('\n'));

  function priceRange(from: number, to = from, rubles = false) {
    const format = (value: number) => rubles ? `₽${rub.format(value)}` : usd.format(value / 100);
    return from === to ? format(from) : `${format(from)}–${format(to)}`;
  }

  async function copyBrief() {
    const message = brief;
    copiedBrief = message;
    feedback = '';
    try {
      await navigator.clipboard.writeText(message);
      feedback = 'Copied. Paste your request into a message to @l0vpre.';
    } catch {
      feedback = 'Clipboard unavailable. The message is selected for manual copying.';
      await tick();
      briefField.focus();
      briefField.select();
    }
  }
</script>

<svelte:head>
  <title>Commissions · l0vpre</title>
  <meta name="description" content="See illustration rates, build a commission estimate, and copy a message to send to l0vpre." />
</svelte:head>

<div class="container">
  <header class="page-hero">
    <span class="kicker"><span aria-hidden="true">✦</span> Interactive Order Constructor · USD</span>
    <h1 class="page-title">Commissions</h1>
    <p class="page-subtitle">Choose your options to calculate an estimate and generate a copy-ready message for Telegram.</p>
  </header>

  <div class="comm-layout">
    <div class="comm-column">
      <section class="builder-card" aria-labelledby="framing-heading">
        <div class="builder-step-head">
          <h2 class="builder-step-title" id="framing-heading"><span class="step-num" aria-hidden="true">01</span> Framing &amp; Base Price</h2>
          <span class="step-hint">Estimates in USD</span>
        </div>
        <fieldset class="tier-grid" aria-labelledby="framing-heading">
          {#each framings as option, i (option.name)}
            <label class="tier-option" class:is-selected={framing === i}>
              <input class="choice-input" type="radio" name="framing" value={i} bind:group={framing} />
              <span class="tier-preview">
                <img src={'/art/' + option.image + '-thumb.webp'} alt="" style:object-position={'50% ' + option.crop} />
                <span class="tier-check" aria-hidden="true">{framing === i ? '✓' : ''}</span>
              </span>
              <span class="tier-info">
                <strong class="tier-name">{option.name}</strong>
                <span class="tier-desc">{option.description}</span>
                <span class="tier-price">{priceRange(option.price)}</span>
              </span>
            </label>
          {/each}
        </fieldset>
      </section>

      <section class="builder-card" aria-labelledby="characters-label">
        <div class="control-row">
          <div>
            <h2 class="builder-step-title" id="characters-label"><span class="step-num" aria-hidden="true">02</span> Number of Characters</h2>
            <p class="step-description">Each additional character adds <strong>+100%</strong> of the base framing price.</p>
          </div>
          <div class="stepper" role="group" aria-labelledby="characters-label">
            <button class="stepper-btn" type="button" aria-label="Remove a character" disabled={characters === 1} onclick={() => characters--}>−</button>
            <output class="stepper-val" aria-label="Number of characters">{characters}</output>
            <button class="stepper-btn" type="button" aria-label="Add a character" onclick={() => characters++}>+</button>
          </div>
        </div>
      </section>

      <section class="builder-card" aria-labelledby="background-heading">
        <div class="builder-step-head">
          <h2 class="builder-step-title" id="background-heading"><span class="step-num" aria-hidden="true">03</span> Background</h2>
          <span class="step-hint">Simple $0 · Complex $8–$80</span>
        </div>
        <fieldset class="choice-grid" aria-labelledby="background-heading">
          {#each backgrounds as option, i (option.name)}
            <label class="choice-card" class:is-selected={background === i}>
              <input class="choice-input" type="radio" name="background" value={i} bind:group={background} />
              <span class="choice-card-top">
                <strong>{option.name} background</strong>
                <span class="price-tag">{option.max ? `+${priceRange(option.min, option.max)}` : 'Free'}</span>
              </span>
              <small>{option.description}</small>
            </label>
          {/each}
        </fieldset>
      </section>

      <section class="builder-card" aria-labelledby="extras-heading">
        <div class="builder-step-head">
          <h2 class="builder-step-title" id="extras-heading"><span class="step-num" aria-hidden="true">04</span> Extras &amp; Preferences</h2>
          <span class="step-hint">Alt versions $5–$25 each</span>
        </div>
        <div class="choice-card control-row version-row">
          <div>
            <strong id="versions-label">Alternative versions</strong>
            <small>Alternate clothing or unclothed versions</small>
          </div>
          <div class="stepper" role="group" aria-labelledby="versions-label">
            <button class="stepper-btn" type="button" aria-label="Remove an alternative version" disabled={versions === 0} onclick={() => versions--}>−</button>
            <output class="stepper-val" aria-label="Number of alternative versions">{versions}</output>
            <button class="stepper-btn" type="button" aria-label="Add an alternative version" onclick={() => versions++}>+</button>
          </div>
        </div>

        <div class="toggle-list">
          <label class="toggle-row">
            <span><strong>Keep Commission Private</strong><small>Ask me to keep your artwork private at no extra charge.</small></span>
            <input type="checkbox" bind:checked={privateOrder} />
            <span class="toggle-switch" aria-hidden="true"></span>
          </label>
          <label class="toggle-row">
            <span><strong>Frequent Client Discount (−10%)</strong><small>For regular clients who have commissioned me before.</small></span>
            <input type="checkbox" bind:checked={returning} />
            <span class="toggle-switch" aria-hidden="true"></span>
          </label>
        </div>
      </section>

      <section class="builder-card" aria-labelledby="payment-heading">
        <div class="builder-step-head">
          <h2 class="builder-step-title" id="payment-heading"><span class="step-num" aria-hidden="true">05</span> Payment &amp; Brief</h2>
          <span class="step-hint">Included in copied message</span>
        </div>
        <fieldset class="choice-grid payment-grid" aria-label="Preferred payment method">
          {#each paymentMethods as method (method)}
            <label class="choice-card" class:is-selected={payment === method}>
              <input class="choice-input" type="radio" name="payment" value={method} bind:group={payment} />
              <strong>{method}</strong>
            </label>
          {/each}
        </fieldset>
        <textarea class="notes-input" id="commission-details" aria-label="Idea and references (optional)" bind:value={details} rows="4" placeholder="Optional: Describe your character, pose, outfit, or mood. You can also send references in chat."></textarea>
      </section>

      <section class="builder-card" aria-label="Commission terms">
        <div class="diamond-divider terms-divider" aria-hidden="true">✦</div>
        <div class="rules-grid">
          <div class="rules-box">
            <h2>Subjects I Don’t Draw</h2>
            <ul class="wont-draw-chips">
              {#each excludedSubjects as subject (subject)}
                <li class="wont-chip">{subject}</li>
              {/each}
            </ul>
          </div>
          <div class="rules-box">
            <h2>Terms &amp; Conditions</h2>
            <ul class="tos-list">
              <li>Turnaround is 1–3 months.</li>
              <li>Pay 50% upfront and 50% after sketch approval.</li>
              <li>Payments are non-refundable if you change your mind.</li>
              <li>I keep work private upon request.</li>
              <li>Frequent clients receive a 10% discount.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>

    <aside class="summary-sticky" aria-labelledby="receipt-heading">
      <div class="summary-header">
        <h2 id="receipt-heading">Your Order</h2>
        <span class="kicker">USD Estimate</span>
      </div>
      <dl class="summary-lines">
        <div class="summary-line"><dt>Framing</dt><dd>{selectedFraming.name}</dd></div>
        <div class="summary-line"><dt>Characters</dt><dd>{characters} × {priceRange(selectedFraming.price)}</dd></div>
        <div class="summary-line"><dt>Background</dt><dd>{selectedBackground.max ? priceRange(selectedBackground.min, selectedBackground.max) : 'Simple · Free'}</dd></div>
        <div class="summary-line"><dt>Alternative versions</dt><dd>{versions ? priceRange(versions * 500, versions * 2500) : 'None'}</dd></div>
        <div class="summary-line"><dt>Payment</dt><dd>{payment || 'Decide in chat'}</dd></div>
        {#if privateOrder}
          <div class="summary-line"><dt>Private commission</dt><dd>Yes</dd></div>
        {/if}
        {#if returning}
          <div class="summary-line"><dt>Frequent-client discount</dt><dd>−10%</dd></div>
        {/if}
      </dl>
      <div class="summary-total-box" aria-live="polite">
        <span class="summary-total-label">Estimated Total</span>
        <strong class="summary-total-price">{estimate}</strong>
      </div>
      <p class="summary-deposit">50% upfront ({priceRange(min / 2, max / 2)}) · 50% after sketch approval</p>
      <p class="estimate-note">Base rates total {baseRate}. USD is illustrative at $1 = ₽100. I’ll confirm the final price in chat.</p>

      <textarea class="message-preview-box" id="commission-message" aria-label="Generated commission message" bind:this={briefField} value={brief} readonly rows="8"></textarea>
      <div class="summary-actions">
        <button class="btn btn-primary" type="button" onclick={copyBrief}>Copy Order Message <span aria-hidden="true">✦</span></button>
        <a class="btn btn-outline" href="https://t.me/l0vpre">Open Telegram DM (@l0vpre) <span aria-hidden="true">↗</span></a>
      </div>
      <p class="copy-feedback" role="status">{copiedBrief === brief ? feedback : ''}</p>
    </aside>
  </div>
</div>

<style>
  .page-hero {
    padding: clamp(32px, 4.5vw, 52px) 0 24px;
  }

  .page-title {
    margin: 8px 0 0;
    font-family: var(--font-display);
    font-size: clamp(34px, 4.8vw, 56px);
    line-height: 1.02;
    letter-spacing: -0.03em;
  }

  .page-subtitle {
    margin: 10px 0 0;
    max-width: 560px;
    color: var(--ink-soft);
    font-size: 15.5px;
  }

  .comm-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.38fr) minmax(330px, 0.88fr);
    gap: 28px;
    align-items: start;
    min-width: 0;
    padding: 20px 0 72px;
  }

  .comm-column {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .builder-card {
    padding: clamp(20px, 3vw, 28px);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    background: var(--bg-card);
    box-shadow: var(--shadow-card);
  }

  .builder-step-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }

  .builder-step-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    font-family: var(--font-display);
    font-size: 19px;
    font-weight: 700;
  }

  .step-num {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    background: var(--accent-soft);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 12px;
    display: grid;
    place-items: center;
    font-weight: 700;
  }

  .step-hint {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--ink-muted);
  }

  /* Tier Cards (Headshot / Half-body / Full-body) */
  .tier-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }

  .tier-option {
    position: relative;
    text-align: left;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background: var(--bg-elevated);
    overflow: hidden;
    transition: transform 0.28s var(--ease-out-expo), border-color 0.25s ease, box-shadow 0.28s ease;
  }

  .tier-option:hover {
    transform: translateY(-3px);
    border-color: var(--accent);
  }

  .tier-option.is-selected {
    border-color: var(--accent);
    box-shadow: 0 0 0 1px var(--accent), var(--shadow-glow);
  }

  .tier-preview {
    position: relative;
    height: 150px;
    overflow: hidden;
    background: var(--bg-card-2);
  }

  .tier-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s var(--ease-out-expo);
  }

  .tier-option:hover .tier-preview img { transform: scale(1.06); }

  .tier-check {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.65);
    background: rgba(15, 12, 20, 0.55);
    display: grid;
    place-items: center;
    color: #fff;
    font-size: 12px;
    opacity: 0.7;
    transition: all 0.25s ease;
  }

  .tier-option.is-selected .tier-check {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--btn-ink);
    opacity: 1;
  }

  .tier-info {
    padding: 14px;
  }

  .tier-name {
    display: block;
    font-weight: 700;
    font-size: 15px;
    color: var(--ink);
  }

  .tier-desc {
    display: block;
    font-size: 12px;
    color: var(--ink-muted);
    margin: 2px 0 8px;
  }

  .tier-price {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 17px;
    color: var(--accent);
  }

  /* Character Stepper + Background & Add-ons */
  .control-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }

  .stepper {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--border-strong);
    background: var(--bg-elevated);
  }

  .stepper-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--bg-pill);
    color: var(--ink);
    font-size: 18px;
    font-weight: 600;
    display: grid;
    place-items: center;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .stepper-btn:hover:not(:disabled) {
    background: var(--accent);
    color: var(--btn-ink);
  }

  .stepper-btn:disabled { opacity: 0.35; cursor: not-allowed; }

  .stepper-val {
    min-width: 36px;
    text-align: center;
    font-family: var(--font-mono);
    font-size: 16px;
    font-weight: 700;
  }

  .choice-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .choice-card {
    text-align: left;
    padding: 14px 16px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background: var(--bg-elevated);
    display: flex;
    flex-direction: column;
    gap: 4px;
    transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;
  }

  .choice-card:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
  }

  .choice-card.is-selected {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .choice-card-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }

  .choice-card strong {
    font-size: 14px;
    color: var(--ink);
  }

  .choice-card .price-tag {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 700;
    color: var(--accent);
  }

  .choice-card small {
    font-size: 12px;
    color: var(--ink-muted);
    line-height: 1.45;
  }

  /* Toggle Switch Rows */
  .toggle-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }

  .toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 13px 16px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg-elevated);
    cursor: pointer;
    transition: border-color 0.25s ease;
  }

  .toggle-row:hover { border-color: var(--accent); }

  .toggle-row input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .toggle-switch {
    flex-shrink: 0;
    width: 44px;
    height: 24px;
    border-radius: var(--radius-pill);
    background: var(--bg-pill);
    border: 1px solid var(--border-strong);
    position: relative;
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .toggle-switch::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--ink-soft);
    transition: transform 0.28s var(--ease-spring), background-color 0.25s ease;
  }

  .toggle-row input:checked + .toggle-switch {
    background: var(--accent);
    border-color: var(--accent);
  }

  .toggle-row input:checked + .toggle-switch::after {
    transform: translateX(20px);
    background: var(--btn-ink);
  }

  .notes-input {
    width: 100%;
    min-height: 86px;
    margin-top: 14px;
    padding: 13px 15px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg-elevated);
    resize: vertical;
    font-size: 14px;
    transition: border-color 0.25s ease;
  }

  .notes-input:focus {
    outline: none;
    border-color: var(--accent);
  }

  /* Terms & Won't Draw Card */
  .rules-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }

  .rules-box {
    padding: 18px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
  }

  .rules-box h2 {
    margin: 0 0 12px;
    font-size: 14px;
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent);
  }

  .wont-draw-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .wont-chip {
    padding: 5px 11px;
    border-radius: var(--radius-pill);
    background: rgba(235, 68, 102, 0.12);
    border: 1px solid rgba(235, 68, 102, 0.28);
    color: var(--ink);
    font-size: 12.5px;
    font-weight: 600;
  }

  .tos-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13.5px;
    color: var(--ink-soft);
  }

  .tos-list li {
    display: flex;
    gap: 8px;
    align-items: flex-start;
  }

  .tos-list li::before {
    content: '✦';
    color: var(--accent);
    font-size: 11px;
    margin-top: 3px;
  }

  /* Sticky Summary Receipt Column */
  .summary-sticky {
    position: sticky;
    top: calc(var(--nav-h) + 20px);
    padding: 24px;
    border-radius: var(--radius-lg);
    border: 1.5px solid var(--border-strong);
    background: var(--bg-card);
    box-shadow: var(--shadow-card);
  }

  .summary-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .summary-header h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 20px;
  }

  .summary-lines {
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 0;
    border-top: 1px dashed var(--border-strong);
    border-bottom: 1px dashed var(--border-strong);
    font-size: 13.5px;
  }

  .summary-line {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--ink-soft);
  }

  .summary-line dd {
    font-family: var(--font-mono);
    color: var(--ink);
  }

  .summary-total-box {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 8px;
    flex-wrap: wrap;
    padding: 18px 0 6px;
  }

  .summary-total-label {
    font-size: 13px;
    color: var(--ink-muted);
  }

  .summary-total-price {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: clamp(26px, 3vw, 38px);
    line-height: 1;
    color: var(--accent);
    transition: transform 0.25s var(--ease-spring);
  }

  .summary-deposit {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--ink-muted);
    margin: 0 0 7px;
  }

  .message-preview-box {
    padding: 14px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg-elevated);
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.55;
    color: var(--ink-soft);
    white-space: pre-wrap;
    max-height: 220px;
    overflow-y: auto;
    margin-bottom: 16px;
  }

  .summary-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .summary-actions .btn { width: 100%; }


  fieldset {
    border: 0;
    padding: 0;
    margin: 0;
    min-width: 0;
  }

  .tier-option, label.choice-card {
    position: relative;
    cursor: pointer;
  }

  .choice-input, .toggle-row input {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: 0;
    opacity: 0;
  }

  .tier-option:has(:focus-visible), .choice-card:has(:focus-visible), .toggle-row:has(:focus-visible) {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  .tier-preview, .tier-info {
    display: block;
  }

  .step-description, .estimate-note, .copy-feedback {
    margin: 6px 0 0;
    color: var(--ink-muted);
    font-size: 13px;
  }

  .step-num {
    flex-shrink: 0;
  }

  .choice-card-top {
    flex-wrap: wrap;
  }

  .choice-card.version-row {
    flex-direction: row;
  }

  .version-row small, .toggle-row small {
    display: block;
    color: var(--ink-muted);
    font-size: 12.5px;
    margin-top: 2px;
  }

  .payment-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .terms-divider {
    margin-bottom: 18px;
  }

  .wont-draw-chips {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .summary-lines, .summary-line dd {
    margin: 0;
  }

  .summary-line dd {
    font-weight: 700;
    text-align: right;
  }

  .estimate-note {
    margin: 0 0 14px;
  }

  .message-preview-box {
    display: block;
    width: 100%;
    resize: vertical;
  }

  .copy-feedback:empty {
    margin: 0;
  }

  @media (max-width: 1080px), (max-height: 740px) {
    .summary-sticky {
      position: static;
    }
  }

  @media (max-width: 1080px) {
    .comm-layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 820px) {
    .tier-grid, .choice-grid, .rules-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .payment-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tier-option, .tier-preview img, .choice-card, .toggle-row, .toggle-switch,
    .toggle-switch::after, .stepper-btn, .notes-input, .summary-total-price {
      transition: none;
    }
  }
</style>
