# Eric Robotics - Insight.IO Control Deck Dashboard

A production-quality web dashboard built for the Eric Robotics Insight.IO technical assignment. This dashboard provides a central operator interface to command, monitor, and teleoperate autonomous ground robots, using simulated local assets to represent high-fidelity data feeds.

## Project Overview

The Insight.IO dashboard acts as the primary telemetry console for robotic operators. Since this implementation operates without live hardware, it runs a real-time, deterministic local simulation layer:
1.  **Robot Camera Feed**: Decodes and loops a high-definition warehouse surveillance feed (`public/video/warehouse.mp4`) with fully functional custom player controls, loading skeletons, and web fullscreen APIs.
2.  **3D LiDAR Point Cloud**: Renders coordinate scanner points (`public/pcd/warehouse.pcd` or config) using WebGL, allowing operators to pan, zoom, rotate, and auto-center the scene boundaries.
3.  **Active Telemetry Simulators**: Ticks down battery levels, toggles signal latencies, logs diagnostics warning indicators, and accepts keyboard overrides (WASD) for teleoperated ground driving.

---

## Tech Stack

*   **Core**: React 19, Next.js 16 (App Router), TypeScript 5, TailwindCSS 4
*   **3D Graphics**: Three.js, React Three Fiber (R3F), Drei, three-stdlib
*   **Animations**: Framer Motion (subtle, industrial easing)
*   **Icons & Notifications**: Lucide React, Sonner Toast Alerts
*   **CSS Utilities**: clsx, tailwind-merge, class-variance-authority (cva)

---

## Installation & Launch

Ensure you have [PNPM](https://pnpm.io/) installed.

```bash
# 1. Install dependencies
pnpm install

# 2. Run the development server
pnpm dev

# 3. Create production check compile
pnpm build

# 4. Start the production build
pnpm start
```

---

## Project Directory Structure

```text
├── app/
│   ├── layout.tsx             # Root layout with fonts, providers, and toaster
│   ├── page.tsx               # Main entry deck wrapping dashboard simulations
│   └── globals.css            # Base Tailwind definitions & animations
├── components/
│   ├── camera/
│   │   ├── CameraPanel.tsx    # Unified video viewport player
│   │   ├── CameraOverlay.tsx  # Top HUD overlays and gradient shadows
│   │   ├── CameraControls.tsx # Play, Pause, Mute, and Fullscreen triggers
│   │   ├── CameraSkeleton.tsx # Initial decoding spinner state
│   │   ├── camera-panel.tsx   # Switcher between HD feeds and 3D LiDAR
│   │   └── ...
│   ├── point-cloud/
│   │   ├── PointCloudViewer.tsx # Main Canvas wrapper & fit scene logic
│   │   ├── Scene.tsx          # R3F OrbitControls, lights, and helpers
│   │   ├── Loader.tsx         # Progressive download overlay percentages
│   │   ├── ErrorFallback.tsx  # PCD load catch & connection retries
│   │   └── ...
│   ├── controls/
│   │   ├── movement-controller.tsx # Directional teleoperation arrow pad
│   │   ├── mode-toggle.tsx    # AUTO/MANUAL toggle button
│   │   ├── mission-button.tsx # Autonomous initiation trigger
│   │   ├── emergency-button.tsx # Red safety E-stop toggle
│   │   └── ...
│   ├── status/
│   │   ├── status-indicators.tsx # Battery, CPU, Temp panel group
│   │   └── ...
│   ├── ui/
│   │   ├── icon-button.tsx    # Accessible tap button with CSS tooltips
│   │   ├── status-badge.tsx   # Custom status labels
│   │   └── ...
├── hooks/
│   ├── use-dashboard-state.tsx # Global state Provider context
│   ├── useBattery.ts          # Simulates battery level decay loops
│   ├── useSignalStrength.ts   # Simulates network RSSI shifts
│   ├── useSystemHealth.ts     # Simulates warning diagnostic overlays
│   ├── useKeyboardMovement.ts # Event listeners for WASD driving
│   └── ...
├── public/
│   ├── video/
│   │   └── warehouse.mp4      # Simulated robot camera stream
│   └── pcd/
│       └── warehouse.pcd      # LiDAR environment scanner coordinates
├── types/                     # Statically typed TS interfaces
├── constants/                 # Standard coordinates and configurations
└── lib/                       # Tailwind styling mergers and utilities
```

---

## Features

1.  **Industrial HUD Layout**: Clean desktop-first CSS grids with a collapsible side navigation drawer.
2.  **Autonomous Waypoints Timer**: Commencing the mission triggers a running timer, updating the header HUD and disabling multiple launches.
3.  **Active Battery Decay**: Drops level by 1% every 5 seconds, decreasing voltage outputs. Pauses automatic drops during E-Stops.
4.  **Network RSSI Latency**: Swings signals between Strong (12ms), Medium (80ms), and Weak (200ms) every 20 seconds, firing status notifications.
5.  **Diagnostic Alarms**: Periodically raises actuator temperature warnings or sensor offline notifications on the telemetry feed.
6.  **Interactive Steering (WASD / Arrows)**: Updates directional velocities in MANUAL mode, printing directional headings ("Forward", "Backward", "Left", "Right", "Idle").
7.  **Emergency Stop (E-Stop)**: Engaging the safety button applies a screen-wide pulsing red alert border, locking steering inputs, freezing timers, and forcing status indicators offline.
8.  **Smooth Cross-Fades**: Instantly slides camera panels into 3D canvases without layout flashes or canvas reconstruction.

---

## System Architecture

To ensure a production-quality technical submission, the folder structure is organized around modularity:
*   **Separation of Concerns**: State synchronization is handled by a context provider (`use-dashboard-state.tsx`), freeing view templates from hosting intervals.
*   **Tactile Animation Rules**: Taps and hover animations use consistent Framer Motion guidelines, keeping scale parameters subtle (`0.96` to `1.04`) to preserve a professional, industrial interface.
*   **Accessibility First**: Controls expose clear ARIA tags (`aria-current`, `aria-label`). Icon buttons render CSS hover tooltips on tab focus, assisting screen reader layouts.

---

## Media & Visual Assets

*   `public/video/warehouse.mp4`: Feeds the local camera stream.
*   `public/pcd/warehouse.pcd`: Decoded coordinate points for the 3D lidar canvas.

---

## Screenshots

Below are mockup placeholders of the dashboard interfaces:

### 1. Dashboard Workspace
```text
┌────────────────────────────────────────────────────────┐
│ [LOGO]  |  ESTOP ACTIVE  |  MODE: MANUAL  |  BATT: 98% │
├─────────┴──────────────────────────────────────────────┤
│ (Navigation)                                           │
│  [x] Dashboard   ┌───────────────────────────────────┐ │
│  [ ] 3D Map      │                                   │ │
│  [ ] Analytics   │         3D LiDAR Visualizer       │ │
│                  │                                   │ │
│                  └───────────────────────────────────┘ │
│                  ┌───────────────────┐ ┌─────────────┐ │
│                  │ Steering: Forward │ │ Initiate... │ │
│                  └───────────────────┘ └─────────────┘ │
└────────────────────────────────────────────────────────┘
```

### 2. Camera View & 3D Point Cloud View
*   [Camera Panel View](file:///Users/nirajkshirsagar/Projects/eric-dashboard/components/camera/CameraPanel.tsx)
*   [Point Cloud View](file:///Users/nirajkshirsagar/Projects/eric-dashboard/components/point-cloud/PointCloudViewer.tsx)

### 3. Emergency Mode engaged
*   [Emergency Stop layout warning](file:///Users/nirajkshirsagar/Projects/eric-dashboard/components/layout/dashboard-layout.tsx#L20-L24)

---

## Demonstration

A short walk-through video is included inside the submission artifacts detailing steering overrides, signal shifts, and E-Stop lockings.

---

## Future Improvements & Production Roadmap

1.  **ROS Bridge Integration**: Swap the local simulation with a WebSocket connection (`rosbridge_suite`) to map real `/cmd_vel` topics and `/sensor_msgs/LaserScan` arrays.
2.  **Live RTSP/WebRTC Streams**: Connect camera panels to WebRTC media engines to decode low-latency (sub-100ms) H.264 robot camera streams.
3.  **JWT Session Authentication**: Limit manual override controls to licensed robot operators using secure authentication.
4.  **Spatial Mapping Database**: Record previous waypoint histories and map routes inside a time-series database (InfluxDB) for playback.


## Details

1. **Full Name**: Niraj Kshirsagar
2. **Contact Number**: 9657875556
3. **Email ID**: nirajkshirsagar72@gmail.com