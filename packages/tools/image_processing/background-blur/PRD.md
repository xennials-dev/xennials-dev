# PRD: Background Blur (Portrait Bokeh Engine)

## Overview
Background Blur creates DSLR-grade shallow depth of field effects by applying creamy Gaussian bokeh to the background while keeping the subject crisp and clear. Supports interactive focal point positioning, radius control, feathering, and server-side depth-mask rendering.

## Key Features
- Interactive focal positioning (click or drag to position subject focal center)
- Adjustable focal radius (size of sharp subject area)
- Adjustable bokeh blur strength (1px - 40px)
- Smooth feather gradient transition between subject and blurred background
- Client-side Canvas rendering for real-time adjustments + FastAPI server pipeline
- 1-click high-res PNG export

## Ports
- Backend: 8055
- Frontend: 3056
