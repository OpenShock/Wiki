---
title: Visual Status LED Patterns
description: Blink patterns used by the firmware's status LED to communicate device state.
icon: Lightbulb
# TODO(fw-per-release): LED patterns and timings were checked against 1.6.0.
# TODO(fw-next-stable): remove the notes about Critical Error and Wi-Fi Scanning once stable firmware uses them.
---

The firmware uses prioritized repeating patterns to convey device state via:

- Built‑in single‑color GPIO LED
- RGB WS2812B LED

Time values are in milliseconds. Patterns loop continuously. Priority means only the first matching state (highest severity) shows.

## Priority Order (highest → lowest)

1. Critical Error (non-stable firmware only)
2. Emergency Stop Awaiting Release
3. Emergency Stop Clearing
4. Emergency Stopped
5. WebSocket Connected
6. Has IP (Wi‑Fi connected, no WebSocket)
7. Wi‑Fi Scanning (non-stable firmware only)
8. Wi‑Fi Disconnected (fallback)

Firmware 1.6.0 contains the Critical Error and Wi‑Fi Scanning patterns but never shows them. They only work on non-stable firmware (`develop` branch).

(An extra “WebSocket Can’t Connect” pattern exists in code but is not selected anywhere.)

## Pattern Reference

| State                           | Built‑in LED Pattern                            | RGB Pattern (Color)                       | Meaning                                                         |
| ------------------------------- | ----------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| Critical Error                  | 100 on / 100 off                                | 100 on / 100 off (Red 255,0,0)            | Fatal condition – requires attention (non-stable firmware only) |
| Emergency Stop Awaiting Release | 100 on / 100 off                                | 150 on / 150 off (Green 0,255,0)          | Held long enough, release the button to reset                   |
| Emergency Stop Clearing         | 200 on / 200 off                                | 400 fade in and out (Orange 255,165,0)    | Button held, keep holding (5 seconds total)                     |
| Emergency Stopped               | 500 on / 500 off                                | 500 on / 500 off (Red 255,0,0)            | E‑Stop engaged                                                  |
| WebSocket Connected             | 100 on / 10,000 off                             | 100 on / 10,000 off (Green 0,255,0)       | Fully online (gateway session active)                           |
| Has IP (no WebSocket)           | 100 on /100 off /100 on /700 off (double blink) | Same timing (Orange 255,165,0)            | Network OK, backend not connected                               |
| Wi‑Fi Scanning                  | 4× (100 on /100 off) then 700 off               | Same timing (Light Blue 0,50,255)         | Actively scanning for networks (non-stable firmware only)       |
| Wi‑Fi Disconnected              | 3× (100 on /100 off) then 700 off               | Same timing (Blue 0,0,255)                | Not associated to Wi‑Fi                                         |
| Status OK (dual LED mode only)  | Solid ON                                        | (RGB still shows its prioritized pattern) | Exact healthy flag set                                          |
| Not pure OK (dual LED mode)     | Solid OFF                                       | (RGB shows prioritized pattern)           | Any deviation from healthy mask                                 |

### Flag to Pattern Mapping

- kCriticalErrorFlag → Critical Error
- kEmergencyStopAwaitingReleaseFlag → Emergency Stop Awaiting Release
- kEmergencyStopActiveClearingFlag → Emergency Stop Clearing
- kEmergencyStoppedFlag → Emergency Stopped
- kWebSocketConnectedFlag → WebSocket Connected
- kHasIpAddressFlag → Has IP (no WS)
- kWiFiScanningFlag → Wi‑Fi Scanning
- (Else) → Wi‑Fi **Disconnected**

## Dual‑LED Mode (Both GPIO + RGB Present)

- The built‑in LED becomes a binary health indicator, overriding the normal blink patterns. (Some basic ESP's only have a Power LED which cannot be controlled)
- It is Solid ON only if the state flag mask equals exactly:  
  WebSocketConnected + HasIpAddress + WiFiConnected
- Any additional or missing flag → Solid OFF (RGB continues to show detailed status).
