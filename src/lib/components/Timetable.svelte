<script lang="ts">
  import { classes } from '../stores/appData';
</script>

<div class="page">
  <header class="page-header">
    <h1>Timetable</h1>
    <p>View your schedule for the day.</p>
  </header>

  <section class="schedule-card">
    {#if $classes.length === 0}
      <p>No classes yet. Add a class session to see it here.</p>
    {:else}
      {#each $classes as item}
        <div class="schedule-item">
          <div class="time">{item.startTime} - {item.endTime}</div>
          <div>
            <div class="subject">{item.course}</div>
            <div class="room">{item.location} · {item.note}</div>
          </div>
        </div>
      {/each}
    {/if}
  </section>
</div>

<style>
  .page {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .schedule-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1rem;
    display: grid;
    gap: 0.75rem;
  }

  .schedule-item {
    padding: 0.9rem 1rem;
    border-radius: var(--radius-md);
    display: flex;
    gap: 1rem;
    align-items: center;
    background: var(--surface-2);
  }

  .time {
    flex: 0 0 70px;
    color: var(--accent-blue);
    font-weight: 700;
  }

  .subject {
    font-weight: 600;
  }

  .room {
    color: var(--text-secondary);
    font-size: 0.95rem;
  }
</style>
