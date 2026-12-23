# IDA - Intelligent Drive Assist v1.2
IDA is an InSim and OutGauge application that adds driver assistance, safety features, realistic automatic transmission and better H-shifter and sequential transmission to Live for Speed.  

Compatible for both Windows and Linux.


## FEATURES 
**1. Heads-Up Display (HUD)**
   - Displays Speed _(km/h or mph)_, Fuel/Battery percentage, Gear, and RPM.
   - Speed text changes color depending on the status of the vehicle _(Green for Standard Cruise Control/Auto Hold, light blue for Adaptive Cruise Control, yellow for Cruise canceled)_.

**2. Multi-Information Display (MID)**
- Display with 5 pages that can be navigated by left/right `[<]` `[>]` buttons:
  1. **Trip:** Displays current trip and elapsed time _(click a line twice while stopped to reset)_.
  2. **Fuel/Battery:** Displays average fuel economy _(km/L or MPG)_ or battery economy _(km/% or mi/%)_ and estimated range _(km or mi)_ _(click a line twice while stopped to reset)_.
  3. **Sensor:** Displays a visualization of parking sensor distance in the front, back, and all corners of the vehicle.
  4. **Cruise:** Displays current cruise mode, following distance `>/> >/> > >`, and shows a status of the vehicle ahead.
  5. **Messages:** Notifies you when low fuel/battery, severe/minor engine damage, intake restriction, added mass, uncalibrated sensors, and virtual controller not being selected.

**3. Smart Shift**
- Automatically detects vehicle gearbox _(H-pattern, Sequential, Paddle, EV)_:
  1. **Smart Auto:**
    - For paddle shift gearbox vehicles, EV, or any vehicle with `Force Auto` enabled.
    - Realistic automatic transmission layout: **Park _(P)_, Reverse _(R)_, Neutral _(N)_, Drive _(D)_, and Sequential _(S)_**.
    - Includes shift lock, which prevents accidental gear change.
    - Moves slowly when releasing the brake in R, D, S.
    - Automatic upshift to save fuel when accelerator is not fully pressed, automatic downshift for speed when accelerator is fully pressed, and rev-matched downshifts.
    - **Sequential Mode (S):** Manual shifting with high-RPM downshift prevention.
  2. **Smart Manual:**
    - For H-pattern and sequential gearbox
    - Suggests the best gear based on RPM and throttle _(ex: 1 > 3)_.
    - Throttle cut on upshifts and rev-matching on downshifts.

**4. Cruise Control (Standard and Adaptive)**
   - **Standard Cruise Control:** Holds your set vehicle speed _(Max: 250 km/h)_.
   - **Adaptive Cruise Control:** Detects the speed of the car in front to match its speed even when cruise speed is set higher with 3 levels of following distance.
   - Automatically slows down the vehicle when a vehicle in front is slow down/stopped and accelerates when vehicle in front starts moving.
   - Allowed brake input _(0%, 25%, 50%, 75%, 100%)_ before cruise gets canceled automatically.

**5. Parking Sensors**
   - 6 sensors _(front, back, and corners of any vehicles)_ measures distances between vehicles and layout objects.
   - Audio beeps to indicate the distance with customizable tone pitch and volume.
   - Calibration screen to calibrate every vehicle mods **(REQUIRED)**.
   - Duration at stop timer option _(3s, 5s, 10s, 15s, NONE)_.

**6. Safety and Driver Assists**
   - **Auto Hold:** Holds 50% brakes after a stop and hold the brake pedal for 3 seconds. Automatically releases when pressing accelerator.
   - **Blind-Spot Monitoring:** HUD indicators `<< BSM`/`BSM >>`, yellow when vehicles are in the blind spots, turns red with chime if you turn indicators at the lane of the oncoming car.
   - **Forward Collision Warning:** 2 warning alerts `FORWARD COLLISION` and `! BRAKE !` when coming a stopped or slower car.
   - **Cross Traffic Alert:** Warns you when there is a vehicle coming from either of the side while reversing or moving forward.
   - **Emergency Braking:** Automatic and Indicators only with low /med/high sensitivity. In automatic, fully brakes brakes the vehicle to a full stop and flashes hazard lights when your vehicle will collide to another vehicle.
   - **Automatic Indicator Cancel:** Automatically cancels turn signals after turning the steering wheel. With 4 indicator sound options.

**7. Virtual Controller**
   - To control pedals smoothly for cruise control and for smooth input on mouse/keyboard.
   - **Controller Mode:** Allows you to use your controller/wheel/pedals.
   - **Keyboard/Mouse -> Analog:** Converts keyboard/mouse inputs to smooth analog steering and pedals with sensitivity and response speed controls.

**8. Drive Modes**
- Changes the responsiveness of the throttle, gearbox, and steering.
   1. **Eco:** less responsive throttle, shifts at lower RPM, slower steering
   2. **Normal:** balanced throttle responsiveness, shifts at balanced RPM, balanced steering
   3. **Sport:** very responsive throttle, shifts at higher RPM, faster steering
   4. **Custom:** individual customization of the responsiveness for throttle, gearbox, steering _(Eco, Normal, Sport)_


## CONTROLS AND KEYBINDS
**1. Cruise Control (Customizable in the configuration)**
   - **Up Arrow:** Tap for +5 speed/Resume previous speed, hold for +1 speed
   - **Down Arrow:** Tap for -5 speed/Set current speed, hold for -1 speed
   - **Left Arrow:** Cancel/pause cruise
   - **Right Arrow:** Tap to turn cruise on/off, hold to switch between standard and adaptive cruise
   - **End:** Adjusts the following distance
   _(Supports InSim chat commands that can be used to bind in other keys: /i acc, /i acc set, /i acc res, /i acc off, /i acc+, /i acc-, /i acc gap, /i acc mode)_

**2. Smart Shift**
   - **Shift Lock:** Hold your real brake pedal when shifting P, R, N, D.
   - **Enter Sequential (D to S):** Double-tap Shift Up or hold Shift keys while in Drive (D).
   - **Exit Sequential (S to D):** Double-tap Shift Down while in S1, or Hold Shift keys in any gear.

**3. Multi-Information Display (MID)**
   - Click `[<]` and `[>]` on the screen to change page.
   - Click twice at the line on trip page or fuel/battery page that you want to reset while stopped.

**4. Others (Customizable)**
   - **Drive Mode Switcher:** Page Down

**5. In-Game Configuration Menu**
   - Stop the vehicle.
   - Click the `[ IDA CFG ]` button at the bottom of the screen.
   - Click the `[ IDA CONFIGURATION v1.0 ]` 5 times if you want to re-open the setup screen.


## INSTALLATION AND SETUP
**A. Requirements**
- Windows:
  1. Install vJoy _(for virtual controller)_: https://github.com/BrunnerInnovation/vJoy.
  2. Make sure vJoy Device is enabled.
- Linux:
  1. Follow these instructions to have write permissions in ``/dev/uinput`` _(Used to detect keyboard and mouse inputs)_:
  - Open terminal and paste this command: ``sudo usermod -aG input "$USER"``
  - Paste these next commands:  
      ```
      echo 'KERNEL=="uinput", SUBSYSTEM=="misc", GROUP="input", MODE="0660", OPTIONS+="static_node=uinput"' | sudo tee /etc/udev/rules.d/99-uinput.rules  
      sudo udevadm control --reload-rules
      sudo udevadm trigger /dev/uinput[/i]
      ```
  2. Install `pw-play/paplay/aplay` _(for audio)_ and `xdotool` _(for virtual controller)_.
  3. Restart your computer

**B. Configure LFS OutGauge and InSim**
1. Make sure Live for Speed is closed.
2. Open cfg.txt in your LFS folder and set:
   ```
   OutGauge Mode 2
   OutGauge Delay 1
   OutGauge IP 127.0.0.1
   OutGauge Port 30000
   OutGauge ID 0
   ```
3. Start LFS, enter any track, and type: `/insim 29999`

**C. Launching IDA**
- Windows: Run `ida.exe`
- Linux: Run `./ida` in terminal _(directory should be set inside IDA folder)_

**D. Configure Virtual Controller in LFS (IMPORTANT)**
- To allow IDA safety features/driver assistance _(Cruise Control, AEB, Auto Hold, and Smart Auto)_ control the pedals:
  1. In LFS, go to `Options -> Controls -> Axes / FF`.
  2. Under Controller, select:
     - Windows: `vJoy Device`
     - Linux: `IDA Virtual Controller`
  3. Assign Steer, Throttle, and Brake to the virtual axes.
  4. If using Smart Shift, unbind shift up and shift down keys.

**E. Setup and Mod Calibration**
1. Follow the setup on the first open of IDA to configure the units, volume, and input devices.
2. All LFS default vehicles are already calibrated. Every vehicle mod you use needs to do this to make the sensor work properly and accurately:
   - MID will show a message about the parking sensor not calibrated
   - Stop the car, click `[ IDA CFG ] -> SENSOR -> [ Calibrate ]`.
   - Place a cone _(Shift+U)_ on the front, back, and side of your vehicle to calibrate the proper dimension of the vehicle, then click capture and save.
