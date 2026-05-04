<script lang="ts">
  import { onDestroy } from 'svelte';

  export let compact = false;

  const durations = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
  let interval: ReturnType<typeof setInterval>;

  let mode = 'focus';
  let timeLeft = durations.focus;
  let running = false;
  let sessions = 0;

  $: minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  $: seconds = (timeLeft % 60).toString().padStart(2, '0');
  $: progress = 1 - timeLeft / durations[mode];
  $: circumference = 2 * Math.PI * 54;
  $: dashOffset = circumference * (1 - progress);

  function setMode(m: 'focus' | 'short' | 'long') {
    mode = m;
    timeLeft = durations[m];
    running = false;
    clearInterval(interval);
  }

  function toggle() {
    if (running) {
      clearInterval(interval);
      running = false;
      return;
    }

    running = true;
    interval = setInterval(() => {
      if (timeLeft <= 0) {
        clearInterval(interval);
        running = false;
        if (mode === 'focus') sessions += 1;
        return;
      }
      timeLeft -= 1;
    }, 1000);
  }

  function reset() {
    clearInterval(interval);
    running = false;
    timeLeft = durations[mode];
  }

  onDestroy(() => {
    clearInterval(interval);
  });
</script>

<div class="pomodoro" class:compact>
  {#if !compact}
    <div class="mode-tabs">
      {#each [['focus','Focus'],['short','Short break'],['long','Long break']] as [id, label]}
        <button class="mode-tab" class:active={mode === id} on:click={() => setMode(id)}>{label}</button>
      {/each}
    </div>
  {/if}

  <div class="timer-wrap">
    <svg class="ring" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="54" fill="none" stroke="var(--surface-2)" stroke-width="4"/>
      <circle
        cx="60" cy="60" r="54"
        fill="none"
        stroke="var(--accent-blue)"
        stroke-width="4"
        stroke-linecap="round"
        stroke-dasharray={circumference}
        stroke-dashoffset={dashOffset}
        transform="rotate(-90 60 60)"
        style="transition: stroke-dashoffset 0.9s linear"
      />
    </svg>
    <div class="timer-inner">
      <div class="time-display">{minutes}:{seconds}</div>
      <div class="mode-label">{mode === 'focus' ? 'Focus' : mode === 'short' ? 'Short break' : 'Long break'}</div>
    </div>
  </div>

  <div class="controls">
    <button class="ctrl-btn secondary" on:click={reset}>Reset</button>
    <button class="ctrl-btn primary" on:click={toggle}>
      {running ? 'Pause' : 'Start'}
    </button>
  </div>

  <div class="sessions-info">
    {sessions} session{sessions !== 1 ? 's' : ''} completed today
  </div>
</div>

<style>
  .pomodoro {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.25rem;
    padding: 1rem 0;
  }

  .pomodoro.compact {
    gap: 0.75rem;
    padding: 0.5rem 0;
  }

  .mode-tabs {
    display: flex;
    gap: 4px;
    background: var(--surface-2);
    border-radius: var(--radius-sm);
    padding: 3px;
  }

  .mode-tab {
    font-size: 12px;
    font-family: var(--font);
    padding: 5px 12px;
    border-radius: 6px;
    border: none;
    background: none;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background var(--transition), color var(--transition);
  }

  .mode-tab.active {
    background: var(--surface);
    color: var(--text-primary);
    font-weight: 500;
  }

  .timer-wrap {
    position: relative;
    width: 130px;
    height: 130px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .pomodoro.compact .timer-wrap {
    width: 100px;
    height: 100px;
  }

  .ring {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
  }

  .timer-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 1;
  }

  .time-display {
    font-size: 26px;
    font-weight: 600;
    color: var(--text-primary);
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }

  .pomodoro.compact .time-display { font-size: 20px; }

  .mode-label {
    font-size: 10px;
    color: var(--text-tertiary);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-top: 2px;
  }

  .controls {
    display: flex;
    gap: 8px;
  }

  .ctrl-btn {
    font-size: 13px;
    font-family: var(--font);
    padding: 8px 20px;
    border-radius: 20px;
    cursor: pointer;
    transition: opacity var(--transition);
    font-weight: 500;
  }

  .ctrl-btn:hover { opacity: 0.75; }

  .ctrl-btn.primary {
    background: var(--accent-blue);
    color: #fff;
    border: none;
  }

  .ctrl-btn.secondary {
    background: none;
    color: var(--text-secondary);
    border: 1px solid var(--border-strong);
  }

  .sessions-info {
    font-size: 12px;
    color: var(--text-tertiary);
  }
</style>
