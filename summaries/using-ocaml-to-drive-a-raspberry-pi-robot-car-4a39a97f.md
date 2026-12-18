---
title: "Using OCaml to drive a Raspberry Pi robot car"
article: "using-ocaml-to-drive-a-raspberry-pi-robot-car-4a39a97f.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/using-ocaml-to-drive-a-raspberry-pi-robot-car/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:47:22+00:00"
---

# Summary: Using OCaml to drive a Raspberry Pi robot car

## Summary
This article details the use of OCaml to control two different Raspberry Pi robot car kits: the Freenove Three-wheeled Smart Car (F3W) and the Adeept AWR 4WD Smart Robot Car (A4W). The implementation involved creating custom APIs to interface with the robot's sensors (camera, ultrasonic) and actuators (motors, servos), leveraging OCaml's strengths in abstraction and concurrency. The outcome was successful navigation demonstrations, where the robots could autonomously drive and avoid obstacles using basic logic, with plans to incorporate more advanced features like computer vision and Lidar.

## Key points
- **F3W Robot:** Features three wheels (two motorized, one controlled by a servo for direction), a camera, ultrasonic sensors, RGB LED, and buzzer.
- **A4W Robot:** Features four motorized wheels (turning is done 'in-place'), a camera, and ultrasonic sensors.
- **F3W Interface:** Utilizes OCaml bindings for SMBus (I2C/dev) to create a unified `Bus` module and a high-level robot API (`Mdev.t`).
- **A4W Interface:** Wraps low-level RPi.GPIO features, using phantom types for type safety, resulting in `Ultrasonic` and `Motors` modules.
- **Concurrency:** The `Sonic_scan` module demonstrates running sensor reading concurrently using OCaml's `Async` library, simulating a rotating radar.
- **Driving Logic (F3W Example):** The robot stops if the front distance is $< 20$ cm, drives straight if $> 60$ cm, and turns left/right based on left/right sensor readings.
- **A4W Driving Example:** The robot moves forward unless an obstacle is detected closer than 60cm, in which case it turns right until clear.

## Why it matters
Software engineers and data practitioners interested in embedded systems, IoT, or robotics should care because this demonstrates how OCaml can be used effectively to manage complex, concurrent hardware interactions with strong type safety.
