/**
 * Enhanced Console - Complete Examples
 * ====================================
 * 
 * Comprehensive examples demonstrating all features:
 * - Basic usage
 * - Logging
 * - Charts
 * - Animations
 * - Diagrams
 * - Flow diagrams
 * - And more!
 * 
 * @version 2.0.0
 */

import zConsole from '../src/zconsole';

// ============================================================================
// BASIC SETUP
// ============================================================================

console.log('='.repeat(80));
console.log('ENHANCED CONSOLE - COMPLETE EXAMPLES');
console.log('='.repeat(80));

// Create instance with dark theme
const ec = new zConsole('dark');

// Welcome banner
ec.welcome('DEMO APP');

// ============================================================================
// LOGGING EXAMPLES
// ============================================================================

ec.log.info('📋 LOGGING EXAMPLES');
ec.line.separator(80);

// Different log levels
ec.log.trace('This is a trace message');
ec.log.debug('This is a debug message');
ec.log.info('This is an info message');
ec.log.success('This is a success message');
ec.log.warn('This is a warning message');
ec.log.error('This is an error message');

// Grouping
ec.log.group('User Actions');
ec.log.info('User logged in');
ec.log.info('User updated profile');
ec.log.group('Database Operations');
ec.log.debug('Query executed');
ec.log.success('Data saved');
ec.log.groupEnd();
ec.log.groupEnd();

// Performance timing
ec.log.time('Data Processing');
// Simulate work
for (let i = 0; i < 1000000; i++) { /* work */ }
ec.log.timeEnd('Data Processing');

// Counting
ec.log.count('API Call');
ec.log.count('API Call');
ec.log.count('API Call');

console.log('\n');

// ============================================================================
// BOX EXAMPLES
// ============================================================================

ec.log.info('📦 BOX EXAMPLES');
ec.line.separator(80);

ec.box.simple('This is a simple box', 60);

ec.box.withTitle('Important Notice', 'This is a box with a title', 60);

ec.box.generate(['Multi-line content', 'Line 2', 'Line 3'], {
    title: 'Multi-line Box',
    width: 50,
    padding: 2,
    borderStyle: 'rounded',
    align: 'center'
});

console.log('\n');

// ============================================================================
// TABLE EXAMPLES
// ============================================================================

ec.log.info('📊 TABLE EXAMPLES');
ec.line.separator(80);

// Simple table
const users = [
    ['Alice', 25, 'Paris'],
    ['Bob', 30, 'Lyon'],
    ['Charlie', 35, 'Marseille']
];

ec.table.generate(users, {
    headers: ['Name', 'Age', 'City'],
    zebra: true
});

// Table from object
const config = {
    version: '2.0.0',
    environment: 'production',
    debug: false,
    maxConnections: 100
};

ec.table.fromObject(config);

console.log('\n');

// ============================================================================
// TREE EXAMPLES
// ============================================================================

ec.log.info('🌳 TREE EXAMPLES');
ec.line.separator(80);

const projectStructure = [
    {
        label: 'src',
        children: [
            {
                label: 'components',
                children: [
                    { label: 'Button.tsx' },
                    { label: 'Input.tsx' }
                ]
            },
            {
                label: 'utils',
                children: [
                    { label: 'helpers.ts' },
                    { label: 'validators.ts' }
                ]
            },
            { label: 'index.ts' }
        ]
    },
    {
        label: 'tests',
        children: [
            { label: 'unit' },
            { label: 'integration' }
        ]
    }
];

ec.tree.generate(projectStructure);

// Tree from object
const appState = {
    user: {
        name: 'John Doe',
        role: 'admin',
        settings: {
            theme: 'dark',
            notifications: true
        }
    },
    stats: {
        visits: 1234,
        revenue: 5678.90
    }
};

ec.tree.fromObject(appState, 'Application State');

console.log('\n');

// ============================================================================
// CHART EXAMPLES
// ============================================================================

ec.log.info('📈 CHART EXAMPLES');
ec.line.separator(80);

// Bar chart
const quarterlyRevenue = [45, 67, 52, 89];
ec.chart.bar(quarterlyRevenue, ['Q1', 'Q2', 'Q3', 'Q4'], {
    title: 'Quarterly Revenue (in thousands)',
    height: 10,
    showValues: true
});

// Horizontal bar chart
const teamPerformance = [85, 92, 78, 95, 88];
ec.chart.horizontalBar(teamPerformance, ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'], {
    title: 'Team Performance Scores',
    showValues: true
});

// Line chart
const temperatureData = [15, 18, 22, 25, 28, 26, 23, 20, 17];
ec.chart.line(temperatureData, {
    title: 'Temperature Over Time',
    height: 8,
    showGrid: true
});

// Pie chart
const marketShare = [35, 28, 20, 12, 5];
ec.chart.pie(marketShare, ['Product A', 'Product B', 'Product C', 'Product D', 'Others'], {
    title: 'Market Share Distribution'
});

console.log('\n');

// ============================================================================
// FLOW DIAGRAM EXAMPLES
// ============================================================================

ec.log.info('🔄 FLOW DIAGRAM EXAMPLES');
ec.line.separator(80);

// Simple linear flow
ec.flow.linear(['Start', 'Process Data', 'Validate', 'Save', 'End']);

// Complex flow with different node types
const processFlow = [
    { id: '1', label: 'Start', type: 'start' as const },
    { id: '2', label: 'Receive Request', type: 'input' as const },
    { id: '3', label: 'Validate Input', type: 'decision' as const },
    { id: '4', label: 'Process Data', type: 'process' as const },
    { id: '5', label: 'Return Response', type: 'output' as const },
    { id: '6', label: 'End', type: 'end' as const }
];

ec.flow.generate(processFlow, {
    width: 35,
    borderStyle: 'rounded',
    spacing: 1
});

console.log('\n');

// ============================================================================
// DIAGRAM EXAMPLES
// ============================================================================

ec.log.info('🎨 DIAGRAM EXAMPLES');
ec.line.separator(80);

// Sequence diagram
const actors = ['Client', 'Server', 'Database'];
const messages = [
    { from: 'Client', to: 'Server', message: 'HTTP Request' },
    { from: 'Server', to: 'Database', message: 'Query Data' },
    { from: 'Database', to: 'Server', message: 'Return Results', type: 'return' as const },
    { from: 'Server', to: 'Client', message: 'HTTP Response', type: 'return' as const }
];

ec.diagram.sequence(actors, messages, {
    width: 80
});

// State diagram
const states = [
    { name: 'Idle', type: 'initial' as const },
    { name: 'Processing', type: 'normal' as const },
    { name: 'Complete', type: 'final' as const }
];

const transitions = [
    { from: 'Idle', to: 'Processing', label: 'start()' },
    { from: 'Processing', to: 'Complete', label: 'finish()' },
    { from: 'Complete', to: 'Idle', label: 'reset()' }
];

ec.diagram.state(states, transitions);

// Gantt chart
const projectTasks = [
    { name: 'Planning', start: 0, duration: 5, progress: 100 },
    { name: 'Development', start: 5, duration: 15, progress: 60 },
    { name: 'Testing', start: 18, duration: 7, progress: 30 },
    { name: 'Deployment', start: 24, duration: 3, progress: 0 }
];

ec.diagram.gantt(projectTasks, {
    maxWidth: 50
});

console.log('\n');

// ============================================================================
// ANIMATION EXAMPLES (Comment out for static display)
// ============================================================================

ec.log.info('🎬 ANIMATION EXAMPLES');
ec.line.separator(80);

ec.log.warn('Animation examples require interactive execution');
ec.log.info('Uncomment the code below to see animations in action');

/*
// Spinner example
(async () => {
    const spinner = ec.animation.spinner('dots', 'Loading data...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    spinner.stop();
    ec.log.success('Data loaded!');
})();

// Progress bar example
(async () => {
    const progress = ec.animation.progress(100, { width: 40 });
    for (let i = 0; i <= 100; i += 10) {
        progress.update(i, `Processing: ${i}%`);
        await new Promise(resolve => setTimeout(resolve, 200));
    }
    progress.complete('Processing complete!');
})();

// Typing animation
(async () => {
    await ec.animation.typing('Hello, World! This is a typing animation.', 50);
})();
*/

console.log('\n');

// ============================================================================
// LINE & ARROW EXAMPLES
// ============================================================================

ec.log.info('📏 LINE & ARROW EXAMPLES');
ec.line.separator(80);

// Different line types
ec.line.generate({ type: 'solid', length: 60, label: 'Solid Line' });
ec.line.generate({ type: 'dashed', length: 60, label: 'Dashed Line' });
ec.line.generate({ type: 'dotted', length: 60, label: 'Dotted Line' });
ec.line.generate({ type: 'double', length: 60, label: 'Double Line' });
ec.line.generate({ type: 'wave', length: 60, label: 'Wave Line' });

// Arrows
ec.arrow.connection('right', 20, 'Process Flow');
ec.arrow.connection('down', 5, 'Vertical Flow');
ec.arrow.connection('up-right', 1, 'Diagonal Flow');

console.log('\n');

// ============================================================================
// ASCII ART EXAMPLES
// ============================================================================

ec.log.info('🎨 ASCII ART EXAMPLES');
ec.line.separator(80);

ec.ascii.banner('HELLO');
ec.ascii.title('WORLD');
ec.ascii.generate('2024');

console.log('\n');

// ============================================================================
// THEME EXAMPLES
// ============================================================================

ec.log.info('🎨 THEME EXAMPLES');
ec.line.separator(80);

// List available themes
ec.log.info('Available themes:', ec.listThemes().join(', '));

// Switch themes
ec.setTheme('matrix');
ec.log.success('Switched to Matrix theme');
ec.box.simple('This box uses Matrix theme', 50);

ec.setTheme('ocean');
ec.log.success('Switched to Ocean theme');
ec.box.simple('This box uses Ocean theme', 50);

ec.setTheme('dark');
ec.log.success('Back to Dark theme');

console.log('\n');

// ============================================================================
// PERFORMANCE & CACHE
// ============================================================================

ec.log.info('⚡ PERFORMANCE & CACHE EXAMPLES');
ec.line.separator(80);

// Get cache statistics
const cacheStats = ec.getCacheStats();
ec.log.info('Cache Statistics:');
ec.table.fromObject({
    'Style Cache Size': cacheStats.style.size,
    'Style Hit Rate': cacheStats.style.hitRate,
    'Color Cache Size': cacheStats.color.size,
    'Color Hit Rate': cacheStats.color.hitRate
});

// Clear caches
ec.clearCaches();

console.log('\n');

// ============================================================================
// LOG HISTORY
// ============================================================================

ec.log.info('📜 LOG HISTORY EXAMPLE');
ec.line.separator(80);

// Show recent log history
ec.log.showHistory(10);

console.log('\n');

// ============================================================================
// COMBINED EXAMPLE: DASHBOARD
// ============================================================================

ec.log.info('🎯 COMPLETE DASHBOARD EXAMPLE');
ec.line.separator(80);

ec.welcome('SYSTEM DASHBOARD');

// System stats
const systemStats = {
    uptime: '24h 15m',
    cpuUsage: '45%',
    memoryUsage: '2.3GB / 8GB',
    activeUsers: 127,
    requestsPerSec: 342
};

ec.box.withTitle('System Statistics', Object.entries(systemStats).map(([k, v]) => `${k}: ${v}`).join('\n'), 60);

// Performance metrics
const responseTime = [120, 135, 118, 142, 128, 115, 139];
ec.chart.line(responseTime, {
    title: 'Response Time (last 7 days)',
    height: 8
});

// Active services
const services = [
    ['API Server', 'Running', 'Port 3000'],
    ['Database', 'Running', 'Port 5432'],
    ['Cache', 'Running', 'Port 6379'],
    ['Queue', 'Stopped', 'Port 5672']
];

ec.table.generate(services, {
    headers: ['Service', 'Status', 'Info'],
    zebra: true
});

// Recent events
ec.log.group('Recent Events');
ec.log.success('API request completed (200ms)');
ec.log.info('Cache hit ratio: 89%');
ec.log.warn('Memory usage above 80%');
ec.log.error('Failed to connect to external service');
ec.log.groupEnd();

ec.line.separator(80);
ec.log.success('✓ Dashboard rendered successfully');

/**
 * ============================================================================
 * EXAMPLE EXECUTION NOTES
 * ============================================================================
 * 
 * TO RUN THESE EXAMPLES:
 * 
 * 1. In Browser Console:
 *    - Copy all three .ts files to your project
 *    - Transpile to JavaScript if needed
 *    - Load in browser
 *    - Open console to see output
 * 
 * 2. With TypeScript:
 *    npx ts-node examples.ts
 * 
 * 3. With Build:
 *    npm run build
 *    node dist/examples.js
 * 
 * FEATURES DEMONSTRATED:
 * ✅ All log levels
 * ✅ Grouping and nesting
 * ✅ Performance timing
 * ✅ Counting
 * ✅ Boxes with various styles
 * ✅ Tables with headers and zebra
 * ✅ Hierarchical trees
 * ✅ Bar, line, and pie charts
 * ✅ Flow diagrams
 * ✅ Sequence diagrams
 * ✅ State diagrams
 * ✅ Gantt charts
 * ✅ Lines and arrows
 * ✅ ASCII art
 * ✅ Theme switching
 * ✅ Cache statistics
 * ✅ Log history
 * ✅ Complete dashboard example
 * 
 * INTERACTIVE FEATURES:
 * - Animations (spinner, progress, typing)
 * - Real-time updates
 * - Dynamic theme switching
 * 
 * TIPS:
 * - Use appropriate themes for your context
 * - Leverage caching for performance
 * - Check log history for debugging
 * - Use grouping for complex workflows
 * - Combine generators for rich dashboards
 * - Monitor cache hit rates
 * - Clear caches periodically
 * 
 * ============================================================================
 */
