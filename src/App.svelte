<script lang="ts">
  import Sidebar from './lib/components/Sidebar.svelte';
  import Dashboard from './lib/components/Dashboard.svelte';
  import Assignments from './lib/components/Assignments.svelte';
  import Courses from './lib/components/Courses.svelte';
  import Classes from './lib/components/Classes.svelte';
  import Grades from './lib/components/Grades.svelte';
  import Notes from './lib/components/Notes.svelte';
  import Pomodoro from './lib/components/Pomodoro.svelte';

  const pages = {
    dashboard: Dashboard,
    assignments: Assignments,
    courses: Courses,
    classes: Classes,
    grades: Grades,
    notes: Notes,
    pomodoro: Pomodoro,
  };

  let activePage: keyof typeof pages = 'dashboard';
</script>

<div class="app" data-theme="light">
  <Sidebar bind:activePage />
  <main class="content">
    <svelte:component this={pages[activePage]} />
  </main>
</div>

<style>
  :global(*) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :global(:root) {
    --font: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'SF Mono', ui-monospace, monospace;

    --bg: #f5f5f7;
    --surface: #ffffff;
    --surface-2: #f0f0f2;
    --border: rgba(0, 0, 0, 0.08);
    --border-strong: rgba(0, 0, 0, 0.14);

    --text-primary: #1d1d1f;
    --text-secondary: #6e6e73;
    --text-tertiary: #aeaeb2;

    --accent-blue: #0071e3;
    --accent-blue-light: #e8f1fb;
    --accent-green: #34c759;
    --accent-green-light: #e5f8eb;
    --accent-orange: #ff9500;
    --accent-orange-light: #fff3e0;
    --accent-red: #ff3b30;
    --accent-red-light: #ffebe9;
    --accent-purple: #af52de;
    --accent-purple-light: #f5eafd;
    --accent-teal: #5ac8fa;
    --accent-teal-light: #e5f6ff;

    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 20px;

    --sidebar-width: 240px;
    --transition: 0.18s ease;
  }

  :global([data-theme="dark"]) {
    --bg: #000000;
    --surface: #1c1c1e;
    --surface-2: #2c2c2e;
    --border: rgba(255, 255, 255, 0.08);
    --border-strong: rgba(255, 255, 255, 0.14);

    --text-primary: #f5f5f7;
    --text-secondary: #aeaeb2;
    --text-tertiary: #636366;

    --accent-blue-light: #0a2540;
    --accent-green-light: #0d2e18;
    --accent-orange-light: #2d1c00;
    --accent-red-light: #2d0e0c;
    --accent-purple-light: #1f0a2e;
    --accent-teal-light: #0a2030;
  }

  :global(body) {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text-primary);
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    min-width: 100vw;
    margin: 0;
    padding: 0;
  }

  :global(html) {
    min-height: 100%;
    min-width: 100%;
  }

  :global(.page-header) {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    margin-bottom: 1rem;
  }

  :global(.page-header h1) {
    margin: 0;
    font-size: 1.75rem;
    color: var(--text-primary);
  }

  :global(.page-header p) {
    margin: 0;
    color: var(--text-secondary);
    font-size: 0.95rem;
    max-width: 62ch;
  }

  .app {
    display: flex;
    min-height: 100vh;
    width: 100vw;
    overflow: hidden;
    background: var(--bg);
  }

  .content {
    flex: 1;
    overflow-y: auto;
    background: var(--bg);
  }
</style>
