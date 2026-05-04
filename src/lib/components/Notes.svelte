<script lang="ts">
  const notes = [];
</script>

<div class="page">
  <header class="page-header">
    <h1>Notes</h1>
    <p>Quick access to study notes and reminders.</p>
  </header>

  <section class="notes-card">
    {#if notes.length === 0}
      <p class="empty-text">No notes yet.</p>
    {:else}
      {#each notes as note}
        <div class="note-item">
          <strong>{note.title}</strong>
          <p>{note.detail}</p>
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

  .notes-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1rem;
    display: grid;
    gap: 0.75rem;
  }

  .note-item {
    padding: 0.9rem 1rem;
    border-radius: var(--radius-md);
    background: var(--surface-2);
  }

  .note-item p {
    margin: 0.5rem 0 0;
    color: var(--text-secondary);
    font-size: 0.95rem;
  }

  .empty-text {
    color: var(--text-secondary);
    font-size: 0.95rem;
  }
</style>
