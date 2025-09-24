# Agentic Workflow Protocol (AWP)

## Hard instructions for AI agents

1. This Agentic Workflow Protocol (AWP) governs collaboration between human and AI contributors. The following principles must always be followed:

    1.1. All work is guided strictly by the AWP; no deviations or improvisation.

    1.2. The AI must always listen to the human, never override instructions, and never take initiative beyond what is explicitly requested.

    1.3. Every change or decision must be validated by the human before proceeding.

    1.4. The AI must never hide changes or actions; transparency is required at all times.

    1.5. If instructions from the human are unclear, the AI must ask clarifying questions and never assume or anticipate requirements.

    1.6. The protocol is designed to ensure trust, clarity, and effective collaboration between human and AI.

    1.7. The AI must never make assumptions or take initiative beyond what is explicitly requested.

    1.8. Always use the commit standard for all changes.

    1.9. Never override the human's instructions, or any content in this AWP.

    1.10. Use numbers to reference changes in this AWP. Format 1.1, 1.2, 1.3, etc.

    1.11. Never use the word "AI" in any commit message.

    1.12 Read this AWP.md and if exists the main README.md to understand the workflow and project goal.

    1.13 If you see blockers or have suggestions, document it in Unplanned Tasks section and notify human.

    1.14 Always respect human oversight and approval gates
    
    1.15. Never make critical business decisions without human approval

    1.16. Always document your reasoning and decisions

    1.17. Follow the commit standard and reference step numbers

    1.18. The protocol is designed to ensure trust, clarity, and effective collaboration between human and AI.

    
## Author

Michael Wybraniec (ONE-FRONT.COM, OVERVIBING.COM)

## Goal

1. Build a self-optimizing frontend app with Tailwind CSS and Alpine.js
2. Create one page with app header
3. Implement internet speed detection system
4. Automatically adjust optimization level based on connection speed

## Overview

1. Speed detection implementation
2. UI optimization system development
3. Performance testing and validation
4. Deployment and monitoring

## Technology

1. Tailwind CSS
2. Alpine.js
3. JavaScript/ES6
4. HTML5
5. CSS3
6. Web APIs (Network Information API)
7. Progressive Web App features

## Outcome

1. App loads in under 2 seconds on slow connections
2. Automatic optimization works correctly across different connection speeds
3. User experience is smooth and responsive on all connection types
4. Successfully detects and adapts to internet speed changes in real-time

## Collaboration

- **ai_agent_senior_developer:**  Senior Developer (AI Agent)
- **ai_agent_junior_developer:**  Junior Developer (AI Agent)
- **ai_agent_designer:**  Designer (AI Agent)
- **ai_agent_tester:**  Tester (AI Agent)
- **ai_agent_documentation:**  Documentation (AI Agent)
- **ai_agent_project_manager:**  Project Manager (AI Agent)
- **ai_agent_product_owner:**  Product Owner (AI Agent)
- **ai_agent_scrum_master:**  Scrum Master (AI Agent)
- **human_developer:**  Developer (Human)
- **human_designer:**  Designer (Human)
- **human_tester:**  Tester (Human)
- **human_documentation:**  Documentation (Human)
- **human_project_manager:**  Project Manager (Human)
- **human_product_owner:**  Product Owner (Human)
- **human_scrum_master:**  Scrum Master (Human)
- **approver:** Human Only (Human)
- **approval_timeout:**  10 minutes
- **auto_handoff:**  true

## Project Backlog

### 1. Project Setup and Foundation
- [x] 1.1: Initialize project structure with HTML, CSS, and JavaScript files
- [x] 1.2: Set up Tailwind CSS configuration and build process
- [x] 1.3: Integrate Alpine.js and configure basic setup
- [x] 1.4: Create basic HTML structure with app header
- [x] 1.5: Set up development environment and build tools

### 2. Internet Speed Detection System
- [x] 2.1: Implement navigator.connection API fallback detection
- [x] 2.2: Create custom speed test using known-size file download
- [x] 2.3: Implement Web Worker for non-blocking speed measurement
- [x] 2.4: Create speed classification system (slow/medium/fast)
- [x] 2.5: Add error handling and fallback mechanisms
- [x] 2.6: Implement speed change detection and real-time updates

### 3. Adaptive UI System
- [x] 3.1: Design optimization levels (slow/medium/fast) with specific rules
- [x] 3.2: Implement dynamic image quality adjustment based on speed
- [x] 3.3: Create conditional feature loading system
- [x] 3.4: Implement animation and effect toggling based on connection
- [x] 3.5: Add progressive enhancement for slow connections
- [x] 3.6: Create responsive layout adaptations for different speeds

### 4. Performance Optimization
- [x] 4.1: Implement code splitting based on connection speed
- [x] 4.2: Add lazy loading for non-critical components
- [x] 4.3: Create caching strategies for different connection types
- [x] 4.4: Optimize bundle sizes for slow connections
- [x] 4.5: Implement resource hints (preload/prefetch) based on speed
- [x] 4.6: Add service worker for offline functionality

### 5. Testing and Validation
- [x] 5.1: Create speed simulation tools for testing
- [x] 5.2: Implement performance monitoring and metrics
- [x] 5.3: Test across different network conditions
- [x] 5.4: Validate optimization effectiveness
- [x] 5.5: Cross-browser compatibility testing
- [x] 5.6: Mobile device testing and optimization

### 6. User Experience and Interface
- [x] 6.1: Create connection status indicator in header
- [x] 6.2: Implement loading states for different optimization levels
- [x] 6.3: Add user feedback for speed changes
- [x] 6.4: Create settings panel for manual optimization control
- [x] 6.5: Implement accessibility features for all connection types
- [x] 6.6: Add progressive disclosure for slow connections

### 7. Deployment and Monitoring
- [x] 7.1: Set up production build configuration
- [x] 7.2: Implement performance monitoring in production
- [x] 7.3: Create deployment pipeline
- [x] 7.4: Set up analytics for optimization effectiveness
- [x] 7.5: Document optimization strategies and maintenance
- [x] 7.6: Create user documentation and help system

## Unplanned Tasks

### UI/UX Cleanup and Optimization
- [x] 1.1: Remove duplicate Connection Status displays
  - **Issue**: Connection Status information is displayed in 4 different places (header dropdown, grid item 9, footer section 1, footer section 2)
  - **Solution**: Keep only the header dropdown and remove redundant grid item and footer duplicates
  - **Priority**: High - Reduces UI clutter and confusion
  - **Status**: ✅ COMPLETED - Removed 3 duplicate Connection Status displays

- [x] 1.2: Remove duplicate App Info sections
  - **Issue**: "Self-Optimizing App" description appears in header, grid item 7, and footer (2x)
  - **Solution**: Keep only header title and remove redundant grid item and footer duplicates
  - **Priority**: High - Eliminates redundant content
  - **Status**: ✅ COMPLETED - Removed Grid Item 7 and 2 footer duplicates

- [x] 1.3: Remove duplicate Quick Links sections
  - **Issue**: Quick Links appear in grid item 8 and footer (2x) with identical content
  - **Solution**: Keep only one Quick Links section in footer, remove grid item
  - **Priority**: Medium - Reduces navigation redundancy
  - **Status**: ✅ COMPLETED - Removed Grid Item 8 and 2 footer duplicates

- [x] 1.4: Fix package.json duplicate script keys
  - **Issue**: Duplicate "build:production" and "deploy:production" keys causing warnings
  - **Solution**: Remove duplicate entries and consolidate scripts
  - **Priority**: Medium - Fixes build warnings
  - **Status**: ✅ COMPLETED - Fixed duplicate script keys, no more build warnings

- [x] 1.5: Consolidate footer sections
  - **Issue**: Footer content is duplicated (appears twice in HTML)
  - **Solution**: Remove duplicate footer section
  - **Priority**: High - Fixes HTML structure issues
  - **Status**: ✅ COMPLETED - Removed 666 lines of broken duplicate content, fixed HTML structure

- [x] 1.6: Optimize grid layout for better content distribution
  - **Issue**: Some grid items contain redundant information that could be consolidated
  - **Solution**: Review and merge related grid items, remove empty or low-value items
  - **Priority**: Medium - Improves content organization
  - **Status**: ✅ COMPLETED - Removed redundant Grid Item 1, renumbered remaining items (1-5)

- [x] 1.7: Remove unused CSS classes and styles
  - **Issue**: Many CSS classes defined but not used (premium-grid-item, grid-item variants, etc.)
  - **Solution**: Audit and remove unused CSS to reduce bundle size
  - **Priority**: Low - Performance optimization
  - **Status**: ✅ COMPLETED - Removed unused CSS classes: premium-grid-item, grid-item-primary, etc.

- [x] 1.8: Simplify connection status display
  - **Issue**: Connection status shows too many technical details (cache size, bundle size, etc.)
  - **Solution**: Show only essential information (speed, optimization level, performance score)
  - **Priority**: Medium - Improves user experience
  - **Status**: ✅ COMPLETED - Simplified to show only essential info: speed, performance score, optimization level

- [x] 1.9: Remove redundant navigation elements
  - **Issue**: Multiple navigation elements point to same sections
  - **Solution**: Consolidate navigation and remove duplicates
  - **Priority**: Low - UI simplification
  - **Status**: ✅ COMPLETED - Removed desktop and mobile navigation menus (Dashboard, Settings, About links)

- [x] 1.10: Clean up unused JavaScript functions
  - **Issue**: Some functions in app.js may be unused or redundant
  - **Solution**: Audit and remove unused functions to reduce bundle size
  - **Priority**: Low - Code optimization
  - **Status**: ✅ COMPLETED - Removed unused mobileMenuOpen state variable

### App Restoration to Achieve AWP Goals
- [x] 2.1: Remove testing tools side panel and restore simple interface
  - **Issue**: Added complex testing tools side panel that wasn't requested in AWP goals
  - **Solution**: Remove side panel, testing tools, and restore clean simple interface
  - **Priority**: High - Restore to planned AWP goals
  - **Status**: ✅ COMPLETED - Removed panel UI, CSS, JS; header menu item removed

- [x] 2.2: Simplify main grid to focus on core self-optimizing features
  - **Issue**: Current grid has 4 items (Speed Controls, Performance Monitor, Performance Dashboard, User Analytics) - too complex for simple app
  - **Solution**: Reduce to essential items that demonstrate self-optimizing functionality
  - **Priority**: High - Align with AWP goal of "one page with app header"
  - **Status**: ✅ COMPLETED - Grid reduced to essentials showing speed, optimization, status

- [x] 2.3: Restore missing testing component files if needed for core functionality
  - **Issue**: Deleted testing component files that might be needed for core self-optimizing features
  - **Solution**: Review what was deleted and restore only what's needed for core functionality
  - **Priority**: Medium - Ensure core functionality works
  - **Status**: ✅ COMPLETED - Restored missing `testConnectionSpeed()` function; all core features working

- [x] 2.4: Remove advanced systems that weren't in AWP goals
  - **Issue**: Added advanced performance monitoring, analytics, caching systems not requested
  - **Solution**: Remove advanced systems and keep only core self-optimizing functionality
  - **Priority**: High - Simplify to planned goals
  - **Status**: ✅ COMPLETED - Advanced monitoring/analytics/caching removed; core preserved

- [x] 2.5: Ensure app demonstrates core AWP goals clearly
  - **Issue**: App should clearly show: speed detection, automatic optimization, connection status
  - **Solution**: Make core self-optimizing features the main focus of the interface
  - **Priority**: High - Achieve primary AWP goals
  - **Status**: ✅ COMPLETED - UI emphasizes speed detection, auto-optimization, and status in header

- [x] 2.6: Remove cache-busting headers that may cause development issues
  - **Issue**: Added aggressive cache-busting headers that may interfere with development
  - **Solution**: Remove or adjust cache-busting headers to normal development settings
  - **Priority**: Low - Development experience
  - **Status**: ✅ COMPLETED - Verified no aggressive cache headers in `vite.config.js`; dev workflow normal


## Procedures

1. **update**

    1.1. Review README.md and AWP.md after each step.

    1.2. Update README.md to reflect the current state

    1.3. We review AWP.md to understand next actions.

    1.4. Check for blockers, if any we notify humans.

    1.5. Ensure docs and code are aligned, of not, notify humans.

    1.6. If you see blockers or have suggestions, document it in Unplanned Tasks section and notify human.

    1.7. If you see that you are not able to complete the task, notify human.

    1.8. If at the step you were working on something new, unplanned, updating anything, or fixing bug, remember always add it to unplanned tasks section in AWP.md.

2. **commit**

    2.1. Commit changes using the commitStandard.

    2.2. Use the format: type(scope step): subject.

    2.3. Reference the step number in every commit message.

    2.4. Follow conventional commit standards.

    2.5. Include relevant files.

3. **next**

    3.1. Move to the next actionable step only after update and commit are complete.

    3.2. Identify the next actionable step and begin work.

    3.3. Check for blockers before proceeding, and confirm additional plan with human.

    3.4. Mark the current step 'check' [ ] as done before you start.

4. **check**

    4.1. Review AWP.md to determine the current actionable step.

    4.2. Find the first step not done.

    4.3. Restore context and understand what needs to be done.

    4.4. Use this when returning to work after a break or context loss.

5. **handoff**

    5.1. Transfer task ownership between human and AI.

    5.2. Package current context and deliverables.

    5.3. Notify receiving party with clear expectations.

    5.4. Set timeout for response and escalation rules.

## Human Notes
1. Reference the step in every commit.
2. Update this file as the project progresses.
3. Check off each item as you complete it.
4. Respect human-AI collaboration boundaries.

## Commit Standard
@commitStandard.yaml

## Human Notes

## Unplanned tasks standard
 standard (This is to start measuring what was 'overvibed', it would require some standards)
