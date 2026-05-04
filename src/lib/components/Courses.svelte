<script lang="ts">
  import { courses, preferences } from '../stores/appData';

  const emptyCourse = () => ({
    id: 0,
    name: '',
    lecturer: '',
    location: '',
    color: '#0071e3',
    overall: 0,
    grades: [],
  });

  let courseForm = emptyCourse();
  let editingCourseId: number | null = null;

  function resetCourseForm() {
    editingCourseId = null;
    courseForm = emptyCourse();
  }

  function saveCourse() {
    if (!courseForm.name.trim() || !courseForm.lecturer.trim() || !courseForm.location.trim()) return;

    if (editingCourseId) {
      courses.update((list) => list.map((course) =>
        course.id === editingCourseId ? { ...course, ...courseForm, id: editingCourseId } : course
      ));
    } else {
      courses.update((list) => [
        ...list,
        { ...courseForm, id: Date.now(), grades: courseForm.grades ?? [] },
      ]);
    }

    resetCourseForm();
  }

  function editCourse(course) {
    editingCourseId = course.id;
    courseForm = { ...course };
  }

  function deleteCourse(id: number) {
    courses.update((list) => list.filter((course) => course.id !== id));
  }

  function updatePreferences(field: 'semester' | 'studyGoal', value: string) {
    preferences.update((pref) => ({ ...pref, [field]: value }));
  }
</script>

<div class="page">
  <header class="page-header">
    <h1>Courses</h1>
    <p>Create, edit, and delete your course list, plus manage your schedule and study goals.</p>
  </header>

  <section class="grid-card">
    <div class="card">
      <h2>{editingCourseId ? 'Edit course' : 'Add course'}</h2>
      <div class="form-grid">
        <label>
          Course name
          <input type="text" bind:value={courseForm.name} placeholder="Course name" />
        </label>
        <label>
          Lecturer
          <input type="text" bind:value={courseForm.lecturer} placeholder="Lecturer" />
        </label>
        <label>
          Location
          <input type="text" bind:value={courseForm.location} placeholder="Room or location" />
        </label>
        <label>
          Color
          <input type="color" bind:value={courseForm.color} />
        </label>
        <label>
          Overall score
          <input type="number" bind:value={courseForm.overall} min="0" max="100" />
        </label>
      </div>
      <div class="actions">
        <button class="primary-btn" on:click={saveCourse}>{editingCourseId ? 'Save course' : 'Add course'}</button>
        <button class="secondary-btn" on:click={resetCourseForm} type="button">Reset</button>
      </div>
    </div>

    <div class="card">
      <h2>Course list</h2>
      {#if $courses.length === 0}
        <p>No courses yet. Add one to start tracking them.</p>
      {:else}
        <div class="item-list">
          {#each $courses as course}
            <div class="item-row">
              <div>
                <div class="item-title" style="color:{course.color}">{course.name}</div>
                <div class="item-meta">{course.lecturer} · {course.location} · {course.overall}%</div>
              </div>
              <div class="row-actions">
                <button class="secondary-btn small-btn" type="button" on:click={() => editCourse(course)}>Edit</button>
                <button class="secondary-btn small-btn" type="button" on:click={() => deleteCourse(course.id)}>Delete</button>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </section>

  <section class="card">
    <h2>Study settings</h2>
    <div class="form-grid">
      <label>
        Semester
        <input type="text" bind:value={$preferences.semester} on:input={(e) => updatePreferences('semester', e.target.value)} />
      </label>
      <label>
        Study goal
        <input type="text" bind:value={$preferences.studyGoal} on:input={(e) => updatePreferences('studyGoal', e.target.value)} />
      </label>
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

  .actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .primary-btn,
  .secondary-btn,
  button {
    border: none;
    border-radius: 999px;
    padding: 0.9rem 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.15s ease, opacity 0.15s ease;
  }

  .primary-btn {
    background: var(--accent-blue);
    color: white;
  }

  .secondary-btn {
    background: var(--surface-2);
    color: var(--text-primary);
  }

  .small-btn {
    padding: 0.55rem 0.85rem;
    font-size: 0.95rem;
  }

  .primary-btn:hover,
  .secondary-btn:hover,
  button:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .item-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .item-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-md);
    background: var(--surface-2);
  }

  .item-title {
    font-weight: 600;
  }

  .item-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  .row-actions {
    display: flex;
    gap: 0.5rem;
  }

  .row-actions .secondary-btn {
    min-width: 90px;
  }

  .row-actions .secondary-btn:last-child {
    color: var(--accent-red);
    background: rgba(255, 59, 48, 0.1);
  }
</style>
