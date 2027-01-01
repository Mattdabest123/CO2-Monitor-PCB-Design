## CO2-Monitor-PCB-Design

A USB-powered monitor that measures CO2, temperature, and humidity in the air. It shows the air quality with green, yellow, and red status lights.

# Skills I'm Building

**Hardware**
- Reading datasheets and choosing parts
- Breadboard prototyping and troubleshooting
- Circuit and PCB design in Altrium
- Through-hole soldering

**Software**
- Programming an ESP32 microcontroller in Arduino C++
- Reading sensor data over I2C
- Running a web server on the ESP32
- Sending data to an online dashboard and phone alerts over Wi-Fi

**Web Design**
- Designing a clear, mobile-friendly page for live sensor data
- Building the page with HTML, CSS and JavaScript
- Showing air quality at a glance with colors and charts
- Updating readings live without refreshing the page

**Tools**
- Git and GitHub for version control
- VS Code and Claude Code for AI-assisted development
- Writing technical documentation in Markdown

# Why I built this 

I wanted to build something useful for my room. It gets stuffy when I keep the door closed, and I can't tell how bad the air is. This monitor shows me when to open a window. I also wanted to learn how to take a project from a breadboard to a finished PCB.

# Project Features
- **Real CO2 sensing:** uses an SCD41 sensor that measures CO2 directly instead of estimating it
- **Temperature and humidity:** read by the same sensor
- **Traffic light display:** green below 1000 ppm, yellow from 1000 ppm, red from 1400 ppm
- **Automatic scanning:** takes readings whenever it's plugged in
- **CHECK button:** shows the latest reading on demand
- **USB-C powered:** no battery to charge

# Planned

- **Built-in website:** hosted on the ESP32, showing live readings to any device on my home Wi-Fi (built with VS Code and Claude Code)
- **Remote access:** readings sent to an online dashboard I can check from anywhere
- **Phone notifications:** an alert when CO2 gets too high

# How it works	

1. An SCD41 sensor measures the CO2 in the air.
2. A XIAO ESP32-C3 microcontroller reads the sensor over I2C.
3. A light shows the result:
   - Green: below 1000 ppm
   - Yellow: 1000 to 1399 ppm
   - Red: 1400 ppm or higher
4. Pressing the CHECK button repeats the latest reading.

# Parts List

1. SCD41 - Measures CO2, temperature, and humidity 
2. XIAO ESP32-C3 - Reads the sensor and controls LED Diodes
3. 3 LEDS - Shows Air quality
4. Push Button - Repeats Latest Readings

# Breadboard Diagram
![Breadboard wiring diagram](images/breadboard-wiring.png)


# Design Choices

I chose the SCD41 because it measures real CO2 instead of estimating it. I used a module instead of the bare sensor because I can solder it with a regular iron. The first version of the setup is on a breadboard to test how the circuit should look like and if the connections between electronics is correct. The final version would be on a custom PCB that would be designed on Altrium. 

# Status
[X] Designed and Picked out electronics for the project
[X] Ordered parts
[ ] Fully Working Breadboard Version 
[ ] Design PCB
[ ] Fully Working PCB Version 

# Credits
Designed and built by Matthew Effendy

**AI assistance**
- **Claude** (Anthropic): helped with part research, the wiring diagram, the breadboard test code and drafting this README
- **Claude Code:** will be used in VS Code to help build the ESP32 website

**Reference design**
- The [CO2-Monitor-PCB](https://github.com/Mattdabest123/CO2-Monitor-PCB) KiCad files were generated with Claude and are used as a reference for this project

**Hardware and tools**
- Sensirion SCD41 CO2 sensor
- Seeed Studio XIAO ESP32-C3
- KiCad and Arduino IDE

