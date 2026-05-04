<script lang="ts">
  import { courses } from '../stores/appData';

  let name = '';
  let lecturer = '';
  let location = '';
  let color = '#0071e3';
  let overall = 0;

  function addCourse() {
    if (!name.trim() || !lecturer.trim() || !location.trim()) return;

    courses.update((list) => [
      ...list,
      {
        id: Date.now(),
        name: name.trim(),
        lecturer: lecturer.trim(),
        location: location.trim(),
        color,
        overall,
        grades: [],
      },
    ]);

    name = '';
    lecturer = '';
    location = '';
    color = '#0071e3';
    overall = 0;
  }
</script>

<div class="page">
  <header class="page-header">
    <h1>Grades</h1>
    <p>Manage courses and see your overall performance.</p>
  </header>

  <section class="form-card">
    <h2>Add course</h2>
    <div class="form-grid">
      <label>
        Course name
        <input type="text" bind:value={name} placeholder="Course name" />
      </label>
      <label>
        Lecturer
        <input type="text" bind:value={lecturer} placeholder="Lecturer" />
      </label>
      <label>
        Location
        <input type="text" bind:value={location} placeholder="Room or location" />
      </label>
      <label>
        Color
        <input type="color" bind:value={color} />
      </label>
      <label>
        Overall score
        <input type="number" bind:value={overall} min="0" max="100" />
      </label>
    </div>
    <button class="primary-btn" on:click={addCourse}>Add course</button>
  </section>

  <section class="list-card">
    <h2>Course summary</h2>
    {#if $courses.length === 0}
      <p>No courses yet. Add one to begin tracking grades.</p>
    {:else}
      <div class="course-list">
        {#each $courses as course}
          <div class="course-item">
            <div class="course-name"
                 style="color:{course.color}">{course.name}</div>
            <div class="course-meta">{course.lecturer} · {course.location}</div>
            <div class="course-score">{course.overall}%</div>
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

  input {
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

  .course-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .course-item {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-md);
    background: var(--surface-2);
    align-items: center;
  }

  .course-name {
    font-weight: 600;
    font-size: 0.95rem;
  }

  .course-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  .course-score {
    font-weight: 700;
    color: var(--text-primary);
  }
</style>
