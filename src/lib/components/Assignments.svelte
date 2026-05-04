<script lang="ts">
  import { assignments } from '../stores/appData';

  let title = '';
  let course = '';
  let due = '';
  let priority = 'medium';

  function addAssignment() {
    if (!title.trim() || !course.trim() || !due.trim()) return;

    assignments.update((list) => [
      ...list,
      {
        id: Date.now(),
        title: title.trim(),
        course: course.trim(),
        due,
        status: 'pending',
        priority: priority as 'low' | 'medium' | 'high',
      },
    ]);

    title = '';
    course = '';
    due = '';
    priority = 'medium';
  }
</script>

<div class="page">
  <header class="page-header">
    <h1>Assignments</h1>
    <p>Track and add your upcoming coursework.</p>
  </header>

  <section class="form-card">
    <h2>Add assignment</h2>
    <div class="form-grid">
      <label>
        Title
        <input type="text" bind:value={title} placeholder="Assignment title" />
      </label>
      <label>
        Course
        <input type="text" bind:value={course} placeholder="Course name" />
      </label>
      <label>
        Due date
        <input type="date" bind:value={due} />
      </label>
      <label>
        Priority
        <select bind:value={priority}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
    </div>
    <button class="primary-btn" on:click={addAssignment}>Add assignment</button>
  </section>

  <section class="list-card">
    <h2>Active assignments</h2>
    {#if $assignments.length === 0}
      <p>No assignments yet. Add one to get started.</p>
    {:else}
      <div class="assignment-list">
        {#each $assignments as item}
          <div class="assignment-item">
            <div>
              <strong>{item.title}</strong>
              <div>{item.course}</div>
            </div>
            <div class="meta">
              <span>{item.due}</span>
              <span>{item.priority}</span>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </section>
</div>

<style>
  .page {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .page-header h1 {
    margin: 0 0 0.25rem;
  }

  .page-header p {
    color: var(--text-secondary);
    margin: 0;
  }

  .form-card,
  .list-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1rem;
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  input,
  select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    background: var(--surface-2);
    color: var(--text-primary);
  }

  .primary-btn {
    background: var(--accent-blue);
    color: #fff;
    border: none;
    padding: 0.9rem 1.1rem;
    border-radius: 999px;
    cursor: pointer;
  }

  .assignment-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .assignment-item {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-md);
    background: var(--surface-2);
  }

  .assignment-item div {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.3rem;
    color: var(--text-secondary);
    font-size: 0.85rem;
  }
</style>
