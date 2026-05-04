<script lang="ts">
  import { clearAllData } from '../stores/appData';
  export let activePage = 'dashboard';

  let darkMode = false;

  const nav = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'courses', label: 'Courses' },
    { id: 'classes', label: 'Classes' },
    { id: 'grades', label: 'Grades' },
    { id: 'notes', label: 'Notes' },
    { id: 'pomodoro', label: 'Pomodoro' },
  ];

  function toggleTheme() {
    darkMode = !darkMode;
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }
</script>

<aside class="sidebar">
  <div class="brand">
    <span>StudySpace</span>
  </div>

  <nav class="nav">
    {#each nav as item}
      <button
        class="nav-item"
        class:active={activePage === item.id}
        on:click={() => (activePage = item.id)}
      >
        {item.label}
      </button>
    {/each}
  </nav>

  <div class="sidebar-footer">
    <button class="sidebar-button" on:click={toggleTheme}>
      {darkMode ? 'Light theme' : 'Dark theme'}
    </button>
    <button class="sidebar-button" on:click={() => { if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) clearAllData(); }}>
      Clear data
    </button>
  </div>
</aside>

<style>
  .sidebar {
    width: 240px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 1rem;
    min-height: 100vh;
  }

  .brand {
    font-size: 1.15rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
  }

  .nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
  }

  .nav-item {
    padding: 0.85rem 1rem;
    border: none;
    background: transparent;
    text-align: left;
    font-size: 0.95rem;
    color: var(--text-secondary);
    border-radius: 10px;
    cursor: pointer;
    transition: background var(--transition), color var(--transition);
  }

  .nav-item.active,
  .nav-item:hover {
    background: var(--surface-2);
    color: var(--text-primary);
  }

  .sidebar-footer {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .sidebar-button {
    border: none;
    background: var(--surface-2);
    color: var(--text-secondary);
    padding: 0.75rem 1rem;
    border-radius: 10px;
    cursor: pointer;
    transition: background var(--transition), color var(--transition);
  }

  .sidebar-button:hover {
    background: var(--bg);
    color: var(--text-primary);
  }
</style>
