---
title: Boards
description: Compatibility and support matrix for every microcontroller board tested with OpenShock.
icon: Cpu
# TODO(fw-next-stable): move boards marked 'Needs non-stable firmware' to normal compatibility once stable firmware includes them.
# TODO(fw-per-release): the OTA and hardware crypto sentence was checked against 1.6.0 for every board. Recheck when adding boards.
---

## Compatibility legend

| Icon                | Meaning               |
| ------------------- | --------------------- |
| :white_check_mark:  | Fully compatible      |
| :warning:           | Partial compatibility |
| :x:                 | Not compatible        |
| :hammer_and_wrench: | In progress           |
| :grey_question:     | Unknown               |

All supported boards can be [updated over the air (OTA)](../guides/openshock/how-to-update) and use hardware accelerated cryptography.

## Fully maintained

These boards are tested before every release by the [OpenShock maintainers](https://github.com/orgs/OpenShock/teams/maintainer).

| Board                                                  | Variant | Labels             |
| ------------------------------------------------------ | ------- | ------------------ |
| [PiShock (2023)](boards/pishock/2023-pishock)          | All     | :white_check_mark: |
| [PiShock Lite (2021 Q3)](boards/pishock/2021q3-lite)   | All     | :white_check_mark: |
| [Seeed Studio Xiao ESP32S3](boards/seeed/xiao-esp32s3) | All     | :white_check_mark: |
| [Seeed Studio Xiao ESP32C3](boards/seeed/xiao-esp32c3) | All     | :white_check_mark: |
| [Wemos D1 Mini ESP32](boards/wemos/d1-mini-esp32)      | All     | :white_check_mark: |
| [Wemos Lolin S3](boards/wemos/lolin-s3)                | All     | :white_check_mark: |
| [Wemos Lolin S3 Mini](boards/wemos/lolin-s3-mini)      | All     | :white_check_mark: |
| [OpenShock Core V1](boards/openshock/core-v1)          | All     | :white_check_mark: |
| [OpenShock Core V2](boards/openshock/core-v2)          | All     | :white_check_mark: |

## Community maintained

These boards are supported by designated [Community maintainers](https://github.com/OpenShock/Firmware/graphs/contributors).

We do our best to give these contributors sufficient time to test new firmware during the release candidate phase(s), but we cannot guarantee that they got around to a full test cycle prior to a new release.

| Board                                                              | Variant       | Labels                                        | Original Contributor                                                                                           |
| ------------------------------------------------------------------ | ------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [DFRobot FireBeetle ESP32-E](boards/dfr-firebeetle/dfr-firebeetle) | ESP32-E (All) | :white_check_mark:                            | [LostQuasar](https://github.com/LostQuasar)                                                                    |
| [Waveshare ESP32-S3-Zero](boards/waveshare/esp32-s3-zero)          | All           | :white_check_mark:                            | [tommaier123](https://github.com/tommaier123)                                                                  |
| [NodeMCU-32S](boards/nodemcu/nodemcu-32s)                          | All           | :white_check_mark:                            | [Wilaz](https://github.com/Wilaz)                                                                              |
| [ESP32-C3 SuperMini](boards/china/esp32c3-supermini)               | All           | :hammer_and_wrench: Needs non-stable firmware | [H3wastooshort](https://github.com/H3wastooshort), [NanashiTheNameless](https://github.com/NanashiTheNameless) |
| [ESP32-S3 SuperMini](boards/china/esp32s3-supermini)               | All           | :hammer_and_wrench: Needs non-stable firmware | [FynnleyNeko](https://github.com/FynnleyNeko), [NanashiTheNameless](https://github.com/NanashiTheNameless)     |
| [Wemos Lolin C3 Mini](boards/wemos/lolin-c3-mini)                  | v2.1.0        | :hammer_and_wrench: Needs non-stable firmware | [NanashiTheNameless](https://github.com/NanashiTheNameless)                                                    |

:hammer_and_wrench: These boards are not supported by the stable firmware yet and still need testing on real hardware. To try one early, [build the `develop` firmware yourself](../dev/contributing/compile-firmware).

## Avoid :x:

These boards have been reported to have issues with OpenShock or just do not work with any provided firmware

| Board                                                 | Variant    | Reason                                 | Date Added |
| ----------------------------------------------------- | ---------- | -------------------------------------- | ---------- |
| [Wemos Lolin S2 Mini](boards/wemos/lolin-s2-mini)     | N4R2 (All) | WiFi & Internet instability            | 17.11.2024 |
| [Knockoff ESP32-S3 "Dorx"](boards/china/esp32s3-dorx) | R8N2       | Reported flashing and stability issues | 10.04.2025 |

## Incompatible :x:

Any **ESP8266 will not work!** It **must be a ESP32**.  
additionally these boards are fundamentally incompatible with OpenShock.

| Board                                                | Reason                |
| ---------------------------------------------------- | --------------------- |
| [PiShock Plus (2021 Q1)](boards/pishock/2021q1-plus) | Uses incompatible SoC |
