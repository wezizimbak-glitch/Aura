<script lang="ts">
  import Pomodoro from './Pomodoro.svelte';
  import { assignments, courses, classes, preferences } from '../stores/appData';

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  $: pendingCount = $assignments.filter(a => a.status === 'pending').length;
  $: courseCount = $courses.length;
  $: gpa = $courses.length > 0
    ? (Math.round($courses.reduce((sum, c) => sum + c.overall, 0) / $courses.length * 100) / 100 / 25).toFixed(2)
    : '0.00';

  $: metrics = [
    { label: 'GPA', value: gpa, sub: $preferences.semester || 'Semester' },
    { label: 'Due this week', value: pendingCount.toString(), sub: 'assignments' },
    { label: 'Courses', value: courseCount.toString(), sub: 'active' },
    { label: 'Study streak', value: '0', sub: 'days' },
  ];

  $: assignmentsList = $assignments
    .filter(a => a.status === 'pending')
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())
    .slice(0, 4);

  $: gradeSummaries = $courses.map(c => ({ course: c.name, score: c.overall, color: c.color }));

  $: classSchedule = $classes
    .slice()
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .map((item) => ({
      ...item,
      color: $courses.find((course) => course.name === item.course)?.color || 'var(--accent-blue)',
    }));

  const notes = [];
</script>

<div class="page">
  <div class="topbar">
    <div>
      <h1 class="greeting">Good morning</h1>
      <p class="date">{today}</p>
    </div>
  </div>

  <div class="metrics">
    {#each metrics as m}
      <div class="metric-card">
        <div class="metric-label">{m.label}</div>
        <div class="metric-value">{m.value}</div>
        <div class="metric-sub">{m.sub}</div>
      </div>
    {/each}
  </div>

  <div class="row-2">
    <div class="card">
      <div class="card-header">
        <span class="card-title">Upcoming assignments</span>
        <span class="card-link">View all</span>
      </div>
      {#if assignmentsList.length === 0}
        <p class="empty-text">No upcoming assignments.</p>
      {:else}
        {#each assignmentsList as a}
          <div class="a-row">
            <div>
              <div class="a-title">{a.title}</div>
              <div class="a-course">{a.course}</div>
            </div>
            <span class="badge badge-{a.status === 'done' ? 'done' : 'warn'}">
              {a.status === 'done' ? 'Completed' : new Date(a.due).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        {/each}
      {/if}
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Today's timetable</span>
        <span class="card-link">Full schedule</span>
      </div>
      {#if classSchedule.length === 0}
        <p class="empty-text">No classes scheduled for today.</p>
      {:else}
        {#each classSchedule as t}
          <div class="t-row">
            <span class="t-time">{t.startTime} - {t.endTime}</span>
            <div class="t-bar" style="background:{t.color}"></div>
            <div>
              <div class="t-course">{t.course}</div>
              <div class="t-meta">{t.location} · {t.note}</div>
            </div>
          </div>
        {/each}
      {/if}
    </div>
  </div>

  <div class="row-3">
    <div class="card pom-card">
      <div class="card-header"><span class="card-title">Pomodoro</span></div>
      <Pomodoro compact />
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Grades</span></div>
      {#if gradeSummaries.length === 0}
        <p class="empty-text">No grades recorded.</p>
      {:else}
        <div class="grades-list">
          {#each gradeSummaries as g}
            <div class="grade-row">
              <span class="grade-name">{g.course}</span>
              <div class="grade-track">
                <div class="grade-fill" style="width:{g.score}%; background:{g.color}"></div>
              </div>
              <span class="grade-score">{g.score}</span>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Recent notes</span></div>
      {#if notes.length === 0}
        <p class="empty-text">No recent notes.</p>
      {:else}
        <div class="notes-list">
          {#each notes as n}
            <div class="note-item">
              <div class="note-title">{n.title}</div>
              <div class="note-sub">{n.sub}</div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
  .page {
    padding: 2rem 2.25rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    max-width: 1200px;
  }

  .topbar { display: flex; align-items: flex-start; justify-content: space-between; }

  .greeting {
    font-size: 26px;
    font-weight: 600;
    color: var(--text-primary);
    letter-spacing: -0.03em;
  }

  .date {
    font-size: 13px;
    color: var(--text-secondary);
    margin-top: 3px;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }

  .metric-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 1rem 1.1rem;
  }

  .metric-label {
    font-size: 11px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 6px;
  }

  .metric-value {
    font-size: 28px;
    font-weight: 600;
    color: var(--text-primary);
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .metric-sub {
    font-size: 12px;
    color: var(--text-tertiary);
    margin-top: 4px;
  }

  .row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .row-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1.2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
  .card-link { font-size: 12px; color: var(--accent-blue); cursor: pointer; }

  .empty-text {
    font-size: 13px;
    color: var(--text-secondary);
    margin: 0;
  }

  .a-row,
  .t-row,
  .grade-row,
  .note-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0.9rem 0;
    border-top: 1px solid var(--surface-2);
  }

  .a-row:first-child,
  .grade-row:first-child,
  .note-item:first-child,
  .t-row:first-child { border-top: none; }

  .a-title,
  .t-course,
  .grade-name,
  .note-title { font-weight: 500; color: var(--text-primary); }

  .a-course,
  .t-meta,
  .note-sub { font-size: 12px; color: var(--text-secondary); }

  .badge { font-size: 11px; padding: 4px 10px; border-radius: 999px; }
  .badge-warn { background: var(--accent-orange-light); color: var(--accent-orange); }
  .badge-done { background: var(--surface-2); color: var(--text-tertiary); }

  .grade-track { flex: 1; height: 8px; background: var(--surface-2); border-radius: 999px; overflow: hidden; margin: 0 10px; }
  .grade-fill { height: 100%; }
  .grades-list { display: flex; flex-direction: column; gap: 10px; }

  .grade-row {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
  }

  .grade-name { min-width: 82px; color: var(--text-secondary); font-size: 12px; }

  .grade-track {
    flex: 1;
    height: 5px;
    background: var(--surface-2);
    border-radius: 4px;
    overflow: hidden;
  }

  .grade-fill { height: 100%; border-radius: 4px; transition: width 0.6s ease; }
  .grade-score { min-width: 26px; text-align: right; color: var(--text-primary); font-weight: 500; font-size: 12px; }

  .notes-list { display: flex; flex-direction: column; gap: 8px; }

  .note-item {
    background: var(--surface-2);
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    cursor: pointer;
    transition: opacity var(--transition);
  }

  .note-item:hover { opacity: 0.75; }

  .note-title { font-size: 13px; color: var(--text-primary); font-weight: 500; }
  .note-sub { font-size: 11px; color: var(--text-secondary); margin-top: 3px; }

  .pom-card { display: flex; flex-direction: column; }
</style>
