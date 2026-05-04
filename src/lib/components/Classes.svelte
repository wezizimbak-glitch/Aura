<script lang="ts">
  import { classes } from '../stores/appData';

  const emptyClass = () => ({
    id: 0,
    startTime: '08:00',
    endTime: '09:00',
    course: '',
    location: '',
    note: '',
  });

  let classForm = emptyClass();
  let editingClassId: number | null = null;

  function resetClassForm() {
    editingClassId = null;
    classForm = emptyClass();
  }

  function saveClass() {
    if (!classForm.course.trim() || !classForm.location.trim()) return;
    if (classForm.endTime <= classForm.startTime) return;

    if (editingClassId) {
      classes.update((list) => list.map((item) =>
        item.id === editingClassId ? { ...item, ...classForm, id: editingClassId } : item
      ));
    } else {
      classes.update((list) => [
        ...list,
        { ...classForm, id: Date.now() },
      ]);
    }

    resetClassForm();
  }

  function editClass(item) {
    editingClassId = item.id;
    classForm = { ...item };
  }

  function deleteClass(id: number) {
    classes.update((list) => list.filter((item) => item.id !== id));
  }
</script>

<div class="page">
  <header class="page-header">
    <h1>Classes</h1>
    <p>Manage class times with start/end duration, location, and notes for each session.</p>
  </header>

  <section class="grid-card">
    <div class="card">
      <h2>{editingClassId ? 'Edit class' : 'Add class'}</h2>
      <div class="form-grid">
        <label>
          Course
          <input type="text" bind:value={classForm.course} placeholder="Course name" />
        </label>
        <label>
          Location
          <input type="text" bind:value={classForm.location} placeholder="Room or location" />
        </label>
        <label>
          Start time
          <input type="time" bind:value={classForm.startTime} />
        </label>
        <label>
          End time
          <input type="time" bind:value={classForm.endTime} />
        </label>
        <label class="full-width">
          Note
          <input type="text" bind:value={classForm.note} placeholder="Notes" />
        </label>
      </div>
      <div class="actions">
        <button class="primary-btn" on:click={saveClass}>{editingClassId ? 'Save class' : 'Add class'}</button>
        <button class="secondary-btn" on:click={resetClassForm} type="button">Reset</button>
      </div>
    </div>

    <div class="card">
      <h2>Class schedule</h2>
      {#if $classes.length === 0}
        <p>No classes yet. Add a class session to build your weekly schedule.</p>
      {:else}
        <div class="item-list">
          {#each $classes as item}
            <div class="item-row">
              <div>
                <div class="item-title">{item.startTime} - {item.endTime} · {item.course}</div>
                <div class="item-meta">{item.location} · {item.note}</div>
              </div>
              <div class="row-actions">
                <button class="secondary-btn small-btn" type="button" on:click={() => editClass(item)}>Edit</button>
                <button class="secondary-btn small-btn" type="button" on:click={() => deleteClass(item.id)}>Delete</button>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </section>
</div>

<style>
  .page {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .grid-card {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .form-grid .full-width {
    grid-column: span 2;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  input {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid var(--border);
    border-radius: 0.85rem;
    background: var(--surface-2);
    color: var(--text-primary);
  }

  .actions,
  .row-actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  button,
  .primary-btn,
  .secondary-btn {
    border: none;
    border-radius: 999px;
    padding: 0.9rem 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.15s ease, opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
  }

  .primary-btn,
  button.primary-btn {
    background: var(--accent-blue);
    color: white;
    box-shadow: 0 10px 24px rgba(0, 113, 227, 0.12);
  }

  .secondary-btn,
  button.secondary-btn {
    background: var(--surface-2);
    color: var(--text-primary);
    border: 1px solid var(--border);
  }

  .secondary-btn.small-btn,
  button.secondary-btn.small-btn {
    padding: 0.55rem 0.85rem;
    font-size: 0.95rem;
  }

  .row-actions button.secondary-btn:last-child {
    background: rgba(255, 59, 48, 0.1);
    color: var(--accent-red);
    border-color: rgba(255, 59, 48, 0.2);
  }

  .primary-btn:hover,
  .secondary-btn:hover,
  button:hover {
    opacity: 0.94;
    transform: translateY(-1px);
  }
</style>
