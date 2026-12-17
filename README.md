# RobotScool v2

[Open RobotScool v2](https://jivishov.github.io/robotscool/) · [Python Skills mission map](https://jivishov.github.io/robotscool/?series=skills#map) · [Reef Rescue](https://jivishov.github.io/robotscool/?series=reef#map)

RobotScool is a browser-local robotics workshop with 53 missions in six series. It opens on the **Mission map**. For your first lesson, select **Home pose** in **Python Skills**. Tap the Home block under **Add a block**, find `home()` in the Python panel and select **Run blocks** to straighten the OpenArm. Select **Python** to edit the same program as text.

Each series unlocks its own missions in order. Use the series menu to go straight to an expedition.

## Choose a language

Select **EN** or **AZ** in the header, or open the [Azerbaijani mission map](https://jivishov.github.io/robotscool/?lang=az&series=skills#map). A link with `?lang=az` or `?lang=en` sets the preference for this browser. Without an explicit link, RobotScool uses the saved value, then the browser language, then English. The printable Reef Rescue notebook uses the same setting.

Use **Tab** to focus the language toggle, then use the arrow keys to switch. The same keys select **½×**, **1×** or **2×** where a lesson offers playback speed controls.

Switching languages reopens the current map or lesson. Completed missions, robot choices, saved blocks and Python drafts use the same storage keys in both languages. The live simulation starts over. The notebook switches in place to keep typed observations. Command names such as `home()`, sensor identifiers and learner code stay unchanged.

## Choose your robot

Open **Robot** in the upper left of the simulator. All 53 missions offer **SO-101** and **Single OpenArm**. A switch starts a fresh attempt with the same code, blocks and completed missions. Select **Use this choice for new missions in this series** to set a default. An explicit choice for a mission takes precedence. When a rig is unavailable, that mission uses its original default.

| Series | Missions | Default robot | Bimanual OpenArm available |
| --- | ---: | --- | ---: |
| Python Skills | 10 | Single OpenArm | 0 |
| Field Crew | 8 | SO-101 | 0 |
| Mars Relay | 10 | SO-101 rover, then Bimanual OpenArm | 2 |
| Bayou Shift | 8 | Twin SO-101 | 8 |
| Suturing Lab | 9 | Twin SO-101, then Bimanual OpenArm | 9 |
| Reef Rescue | 8 | Bimanual OpenArm | 8 |

The **SO-101** rests on its own printed base, directly on the work surface or the LeKiwi rover deck. The upright factory stand belongs to **OpenArm**. Use the overhead camera to compare distances on the same surface. The angled view shows lift height and clearance.

On the 27 two-grip missions, a single arm operates **Right** and a powered rail clamp operates **Left**. The clamp moves and grips on command. In **Bimanual OpenArm**, each command controls its own articulated arm. The 15 original paired SO-101 exercises retain **Twin SO-101** as an option.

For a complete view of the [OpenArm 2.0 assembly](design/openarm/README.md), choose **Bimanual OpenArm**, then **Full robot** in the camera controls. Look for a shared column, a stereo camera above the shoulders and a small camera on each gripper. Follow the colored rings to identify the arms when you change viewpoints. **Overview** returns to the starting camera.

The bimanual model uses full-size geometry on all 27 paired missions. The compact **Single OpenArm** adapter uses 74% scale to follow the reference tool positions on the smaller benches. Both robots use the same classroom command conventions. Field Crew, the Mars rover and Bayou Shift use the original SO-101 MuJoCo measurement and contact model for both choices. Guided workcells use prescribed paths and contact checks. These simulations teach sequencing and coordination. They do not validate hardware programs.

## Workbench controls

- **Camera** — Select a labeled preset to frame the task. Its highlight clears when you orbit or zoom manually. Drag to orbit and scroll or pinch to zoom. With the canvas focused, use the arrow keys to orbit, + or − to zoom and Home to return to Overview. The expand button gives the simulator the full window.
- **Blocks and Python** — Select a block or drag it onto the dotted board. The Python panel shows what it does. Once the Python draft differs, **Use block code** copies the current block program into it. **Restore work** immediately reverses that copy.
- **Editor** — Expand the editor for longer programs and open the command guide for examples. Wrapped lines keep their original numbers. Enter keeps indentation and adds a level after a block header. Ctrl+Enter or Command+Enter runs the program and returns to the simulation. Escape closes an expanded editor.
- **Feedback** — Run evaluates the program. Manual exercises have a separate Check mission button. If an error includes a line number, **Go to line** selects the affected statement. After Reset mission, **Restore work** recovers the previous draft while the reset message is visible. It does not restore robot positions or completed actions.
- **Navigation** — The map distinguishes a new mission from one with saved work. A direct map link waits to load the simulator, model and block editor until a lesson opens. Progress is local to the current browser and site address.

On a portrait tablet the instruments sit above the lesson and editor. Rotate the tablet to use a side-by-side workbench. Wider desktop monitors have more space for code and larger controls.

## Run

Use Node.js 22 or later and npm. From the RobotScool folder:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The base URL shows the mission map for the last series used in this browser. New learners see Python Skills. Add `#workbench` to resume the current lesson directly. A series link such as `?series=reef` opens its saved lesson, and `?series=reef#map` opens its map. Valid series are `skills`, `field`, `mars`, `medical`, `suturing` and `reef`. All runtime assets, including fonts, arm meshes and physics, are served from this app's origin.

```sh
npm test
npm run build
npm run preview
```

For GitHub Pages, publish the contents of `dist/` to `v2/` on the `main` branch. The Pages workflow builds the root entry from `v2/index.html`. The [v1 archive](https://jivishov.github.io/robotscool/legacy/v1/) and its assets live separately under `legacy/v1/`.

Serve a prebuilt copy locally without npm or internet access.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory dist
```

Then open <http://127.0.0.1:3000/>. Python Skills, Reef Rescue, Suturing Lab and the two guided Mars chapters load independently of MuJoCo. Field Crew, the Mars rover chapters and Bayou Shift use MuJoCo for physics. WebGL 2 provides the full-detail view. A software renderer is available when WebGL 2 is unavailable. Use an HTTP server so the browser can load the model files.

To start the nine-lesson Suturing Lab, open <http://127.0.0.1:3000/?series=suturing#map> on the computer running the server. The editable Blender scene is in `design/suturing/practice-fixture.blend`.

## Python Skills

The ten lessons start with a single OpenArm on a toy factory bench. Select SO-101 to try the same task with a hinged jaw. The first six let learners tap or drag Blockly blocks, see the equivalent Python and switch to the editor. Once learners type a change, their Python draft and blocks are saved separately. Reset restores both starters. From lesson 7 the program is text only. Blockly is confined to the opening lessons.

| Mission | What the learner practices |
| --- | --- |
| Home pose | Call `home()` and see the arm return to its reference pose. |
| Shoulder lift | Change the number inside a function call. |
| Bend the elbow | Choose a joint and set an absolute angle. |
| Gripper motion | Put opening and closing in the right order. |
| Timed moves | Insert a one-second pause between moves. |
| Repeat a wave | Match a Repeat block to a counted loop with an indented body. |
| Inspect the line | Correct a sign so the robot pauses at three stations. |
| Pick and place | Store the destination in a variable and use it while carrying a crate. |
| Two-crate relay | Move two crates with one loop and return home outside it. |
| Mini factory | Debug an inspection and delivery and pause before releasing a fragile crate. |

The [original Skills units](PROVENANCE.md#python-skills) inspired this shorter sequence. Python Skills uses the classroom Python subset and articulated robot models. The simulator checks the actual sequence of poses, gripper state and station alignment. The toy crates use guided pickup and release rules.

## Field Crew

| Mission | What the learner practices |
| --- | --- |
| First contact | Use two independent sliders, read degrees and see corresponding Python commands. |
| Speak Python | Replace a slider movement with a signed angle in a Python command. |
| Sweep the bench | Visit three joint angles in order. |
| Size the gap | Call the same gripper command with two different opening angles. |
| Mirror moves | Reuse one variable to make opposite turns. |
| Signal in threes | Put a two-move signal inside a counted loop. |
| Repair the route | Locate a spelling error, then diagnose a direction error by observing the movement. |
| Special delivery | Grip, lift and place a parcel using a saved docking angle and an ordered sequence. |

The Field guide contains keyboard shortcuts. Use Tab and the arrow keys for the sliders, Ctrl/Command+Enter to run a program, and Escape to close the guide or expanded viewport. Each Field run starts from the mission's home state. Reset mission also restores its starter program and clears its saved draft. Completed missions can be replayed from their series map.

## Mars Relay

A storm interrupted the sample run at Ember Station. Houston calls you Kite. You pilot a LeKiwi survey rover carrying an SO-101 arm along a 5.4-metre course. Pip, the pickup rover, has one stop left at Return Gate. To get its rock core aboard, drive to science sites, park beside their equipment and work from the rover’s deck.

Start at Ember Base. Drive forward or reverse in centimetres, turn left or right in degrees, and line up at the marked stop. Park before using the arm. The same controls work with Python. For the first leg, `rover.drive(20)` followed by `rover.park()` takes the rover toward Whisper Dish. The check reads the measured stopping position, heading and speed. A new chapter starts at the previous site. An arm-only program keeps the rover where you parked it. A program that includes driving starts that leg again. **Reset mission** also restores the starter program.

| Chapter | Science site | Arm task after parking |
| --- | --- | --- |
| Find the carrier | Whisper Dish | Aim the arm base at the relay ring and roll the wrist to line up an antenna. |
| Level the lens | Horizon Rim | Use a named reference angle and subtraction to aim the wrist. |
| Size the sample | Basalt Flats | Turn to the packing station, then rehearse a narrow and a wide jaw opening in order. |
| Map the drift | Dune Fan | Use a loop counter to calculate three scan bearings. |
| Cross the ridge | Red Saddle | Lift the shoulder before turning the arm, then lower it on the other side. |
| Free the capsule | Glass Hollow | Close the jaws on the site's free-moving capsule and lift it for inspection. |
| Trust the grip | Cache Spur | Test both jaw contacts with `if arm.holding():` before lifting a dust sample onto pad B. |
| Catch the rover | Return Gate | Approach the rock core on B, clear its support, then release it onto Pip's pickup pad at A. |

After the eight drives, the default workbench switches to Bimanual OpenArm. **Sample return** asks the learner to brace an open canister with Left and use Right to collect basalt, drop it inside and seal the lid. In **Seismic station**, the learner repairs a program so both arms carry a seismometer together and land its three feet on a survey marker. The arm commands in the guide replace the rover controls for these chapters.

The rover chapters use Curiosity photographs for the horizon and ground. The eight short drives, science sites, mast and solar panel belong to the fictional training expedition. Real Perseverance left ten tubes in a depot on Mars for possible future retrieval. [Photograph and science credits](PROVENANCE.md#mars-photographs)

## Bayou Shift

At a fictional Houston teaching lab near the Texas Medical Center, two SO-101 arms pass a yellow practice block from pickup to an output tray. The first five missions track a dummy specimen carrier through pickup and receiving. The final three use the same block to rehearse shared-space coordination on a transfer board before a science fair. In the first two missions, select an arm and move it with the station buttons, then read its commands in the Python mirror. Later, program both arms to move together in separate lanes. The shared cradle gives the block a place to rest while one gripper withdraws and the other approaches.

| Mission | What the learner practices |
| --- | --- |
| Open the lab | Select Left and approach the pickup mark while Right stays at home. |
| Check the exit | Use Right to rehearse a move, close and open at the output tray. |
| Two at once | Send both arms to separate destinations in one `with together():` block. |
| Stage the block | Grip with Left, lift and release on the cradle, then clear the shared space. |
| Take the handoff | Read where the block starts, regrip with Right and place it on the tray. |
| Untangle the plan | Observe a collision, reset and repair the order of entry to the cradle. |
| Clear for dispatch | Coordinate an empty return trip for Left with a loaded trip for Right. |
| Inside the Loop | Combine paired approaches, a staged transfer, measured grips and a settled release. |

Inside `with together():`, indent one command for each arm. The two arms move on the same physics clock. The live gauges show their stations and jaw states, tip-to-tip distance and which arm or surface holds the block. A simulated arm or fixture collision stops the attempt. Reset restores the chapter's starting setup. [Houston setting and model details](PROVENANCE.md#houston-medical-robotics-bench)

## Robot Suturing Lab

In the first seven lessons, the default pair of SO-101 arms shares a curved practice needle above a split synthetic pad. Each side of the seam has three marked guides. Learners choose where the needle enters and emerges, bring the second jaw to the exposed tip and draw the thread through. The target diagram shows the requested connections. The live diagram and 3D bench show what the running program actually built.

| Mission | What the learner practices |
| --- | --- |
| Meet the two arms | Identify the needle arm and send each jaw to its ready mark. |
| Move in parallel | Coordinate the two approaches and compare their measured timing. |
| Exchange the needle | Bring the jaws together, transfer the needle and park the giving arm. |
| Make interrupted stitches | Pass through each pair of guides and clip one separate strand per row. |
| Sew a running line | Keep one strand open across three passes so it links one exit to the next entry. |
| Debug the crossed pair | Change two exit guides to turn parallel stitches into crossing diagonals. |
| Read a new pad layout | Name the shifted pattern, exchange the needle, then make both diagonal passes with the two arms. |
| Interrupted stitch | Brace the pad, pass the needle from Right to Left, park it in the rest and tighten one stitch with both hands. |
| Mattress stitch | Reverse roles on a second row, then secure both passes with one knot. |

On the SO-101 pad, `move("left", "A1")` positions the driver and `drive("left", "B1")` drives a guided arc to the selected exit. `move("right", "catch")` brings the open receiving jaw to the exposed tip. `catch_shuttle("right")` takes it and `draw("right")` brings the thread through. `finish("left")` clips the strand. Compare the result with a program that leaves the same strand open for the next row. The local interpreter accepts up to 8,192 characters, 160 lines and 160 robot actions, with a 512-step evaluation budget.

On the OpenArm pad in chapters 8 and 9, Right starts with the curved needle. Left steadies the pad. After the first pass, `move("left", "catch")` lines up the receiving tool and `draw("left")` catches and draws the needle. The receiver keeps it for the return pass or parks it before the arms tighten the thread together. Use the chapter’s command guide for that fixture. The Target and Your pad diagrams compare the thread paths after each draw.

A saved two-anchor program still visits its original entry and exit and runs the paired-arm pass. Absolute moves still use the coordinates typed by the learner. When an older program anchors at a former guide hover, the arm travels to that guide’s revised position. If both tips reach the old handoff marks, the transfer realigns them for the curved needle before changing ownership.

The arms solve for their joint poses and check link clearance. The practice needle has a rigid curve, and its guide holes and paths are prescribed. The thread model records the path and groups passes into strands. The virtual clip secures the ends. Tissue deformation, thread forces, puncture resistance and knot mechanics are outside the model. RobotScool saves existing mission progress, per-mission code and the pattern choice in chapter 7 in this browser. Standalone-site saves use a separate browser origin. [Implementation and model sources](PROVENANCE.md#robot-suturing-lab)

## Reef Rescue

[Enter Beacon Reef](https://jivishov.github.io/robotscool/v2/?series=reef#map) · [Open the two-page field notebook](https://jivishov.github.io/robotscool/v2/reef-notebook.html)

After a storm, restore a reef monitoring station. Tap a sensor name to locate it on the deck. A call to `read("blue")` takes a measurement at that point in the program. Assign the result to a variable and compare it with the mission limit. The run log shows measured values and the true or false result of each test.

| Dive | Problem | What to investigate |
| --- | --- | --- |
| Wake the buoy | Replace a depleted radio cell | Compare two voltages with a minimum. |
| Trace the plume | Save a cloudy water sample for investigation | Loop through turbidity readings and choose a vial. |
| Ghost gear | Recover a lost fishing net | Compute clearance from a measured height and a margin. |
| Find the light | Position a coral tile for imaging | Test both endpoints of a light range. |
| Restore flow | Replace a clogged intake screen | Compare flow readings before and after the repair. |
| Sort the drift | Load two debris baskets | Debug a comparison at exactly 50 g. |
| Listen to the reef | Place an underwater recorder | Choose a slope and transport a two-handle load level. |
| Bring it home | Retrieve the storm recordings | Check humidity, pack the pod, clear the ridge and verify the download. |

A successful survey unlocks the next dive. For an extra challenge, choose **Try survey B** and run the same source with new data. The success message recognizes a program that passes both conditions during the same visit with the same equipment. Use **Top view** to plan the route, **Close-up** for grip placement and **Run log** to explain a decision. The field notebook is also linked from **Field guide**. It keeps entries in the open tab. Print or save a PDF before leaving.

The surveys are synthetic. Their thresholds apply to the classroom scenarios. The station uses guided motion with a rigid payload and simplified grips. The scene omits currents, buoyancy and cable or net dynamics.

## Learning design

- Each campaign has a reason to use the next command. The Field crew sends a signal, surveys its route and delivers a sample. In Mars Relay, an interrupted transmission grows into a sample-recovery job. MakeCode Arcade uses a similar structure in *Design a Space Explorer*, seven linked tutorials for ages 13–16. [MakeCode educator guide](https://arcade.makecode.com/skillmap/educator-info/space-map-info)
- Each brief names a job the learner can do at the bench. The goals and optional hints provide the details. This reflects NN/g’s observations that older children scan instructions and teens prefer clear goals and purposeful interaction. [Children’s UX study](https://www.nngroup.com/articles/childrens-websites-usability-issues/) · [Teen UX study](https://www.nngroup.com/articles/usability-of-websites-for-teenagers/)
- Moving from sliders to Python keeps the same arm and turn. A learner can predict what changing one value will do before running the code. The micro:bit Foundation’s Python lessons for ages 9–14 revisit familiar projects, then invite modification. PRIMM studied prediction and modification with pupils aged 11–14. [micro:bit Python lessons](https://microbit.org/news/2026-05-31/new-first-lessons-with-python-and-the-microbit/) · [PRIMM study](https://eprints.gla.ac.uk/229013/)
- During debugging, the learner fixes a spelling error, predicts the turn and compares the result with the route. Code.org uses a similar route prediction in its Express Course. [Debugging in Maze](https://studio.code.org/courses/express-2025/units/1/lessons/2/levels/9)

Browser checks cover mission behavior. How learners aged 9–15 experience the workshop still needs direct observation.

## Implementation

- `src/sim/` loads the pinned `@mujoco/mujoco` 4.1.0 single-threaded WebAssembly build and the SO-101 MJCF and 15 STL files under `public/sim/`. Three.js 0.187.0 draws the compiled meshes using the geometry transforms from MuJoCo. When WebGL 2 is unavailable, a Canvas 2D software renderer draws reduced triangle meshes with a depth buffer and the same camera. Both views use the full MuJoCo model for Field Crew, the Mars rover chapters and Bayou Shift. Robot Suturing Lab uses a joint-limited kinematic solver, a rigid curved tool and a geometric thread model. Slider targets drive MuJoCo position actuators through fixed physics steps.
- The twelve guided [bimanual OpenArm chapters](PROVENANCE.md#bimanual-openarm) load their CAD and environment assets on demand. They use the existing bounded classroom Python parser, the shared editor, command guide, checks and playback controls. Each run starts at home. The run log records completed commands and the line where a program stops. Use Close-up to inspect a grip or thread path and Overview to see both tools.
- On Mars, MuJoCo runs the six arm joints, the free LeKiwi chassis, three driven wheels and 36 passive rollers in one model under 3.71 m/s² gravity. The travel controller sets wheel velocities and the contacts move the rover. The drive uses a level contact plane. Photographic ridgelines, surface texture and visual rocks supply the landscape. The model has no calibration for Martian soil. [Drive model and assumptions](PROVENANCE.md#lekiwi-mobile-manipulator)
- The Field delivery and Mars rover sample-handling chapters simulate a free body, contact pads on both jaws and two supports. The Field finale carries its parcel to B. The last rover chapter begins at B and requires a clear approach, lift, carry and settled release onto A. Earlier checks combine measured joint positions with ordered command samples and the taught concept.
- `src/learning/` implements a small, Python-compatible classroom grammar. Programs accept whole numbers, named variables, parentheses, addition, subtraction, multiplication, counted `for` loops, the six `arm` joint methods, the Mars commands `rover.drive(cm)`, `rover.turn(degrees)` and `rover.park()`, and the grip condition `if arm.holding():` in Field Crew and Mars Relay. Bayou Shift adds classroom commands `left.move(PICKUP)`, `right.move(OUTPUT)`, `.open()`, `.close()` and `with together():` for a simultaneous pair. A grip check reads contact between the sample and both jaws when execution reaches that line. Only joint moves may appear inside the check. It parses and bounds the full program before sending any target to the simulator. Limits include 64 lines, 64 moves, 12 iterations per loop and a maximum block nesting depth of two. It uses no eval, Python server, imports, filesystem access or browser APIs from learner code.
- `src/i18n/locale.js` resolves language preferences and interpolates named parameters. The workbench and notebook share this module and the same language catalogs. In `src/i18n/index.js`, `tr('English source', {name})` looks up the source string in the selected catalog, falling back to English. Add new Azerbaijani strings to the appropriate file under `src/i18n/az/`. Retain each `{name}` and Blockly token such as `%1`. Only built-in Python comments go through `localizeStarter`. Run `npm test` to check the catalogs.
- `src/ui/` contains the workbench, mission map, graduated hints, code editor, guided controls and Python mirror. Sliders and the mirror show the requested angle. The measured angles strip reads the joints from MuJoCo as they move and settle. On shallow screens the bench, mission and controls sit side by side. On portrait tablets the bench sits above the mission and controls.
- The Home camera looks squarely across the Field bench. Each square on its printed grid spans 2 cm. On Mars the camera follows the rover's measured position and can frame the arm after parking. The overhead view shows the drive leg and science stop. Drag to orbit and scroll or pinch to zoom. `src/main.js` connects the interface, physics and mission checks.
- Progress and editor drafts stay in the browser’s localStorage. Each series remembers its current mission and completions, each mission keeps its own draft, and the app remembers the last selected series. An existing Field Crew record from the eight-mission version is imported on first use. Resetting a mission clears its stored draft. The app asks for no identity, runs no analytics and connects to no hardware. A storage-restricted session can continue in memory.

With the app running on port 3000, install Python Playwright and Chromium to run the learner flows.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser_skills.py --url http://127.0.0.1:3000/
python tests/browser.py --url http://127.0.0.1:3000/
python tests/browser_mars.py --url http://127.0.0.1:3000/
python tests/browser_medical.py --url http://127.0.0.1:3000/
python tests/browser_suturing.py --url http://127.0.0.1:3000/
python tests/browser_openarm.py --url http://127.0.0.1:3000/
python tests/browser_reef.py --url http://127.0.0.1:3000/
python tests/browser_robots.py --url http://127.0.0.1:3000/ --no-webgl
python tests/browser_notebook.py --url http://127.0.0.1:3000/
python tests/browser_guide.py --url http://127.0.0.1:3000/
python tests/browser_i18n.py --url http://127.0.0.1:3000/ --no-webgl
python tests/browser_maps.py --url http://127.0.0.1:3000/ --lang az
python tests/browser_responsive.py --url 'http://127.0.0.1:3000/?lang=az' --no-webgl
python tests/browser_touch.py --url http://127.0.0.1:3000/ --lang az --no-webgl
python tests/browser_robots.py --url 'http://127.0.0.1:3000/?lang=az' --no-webgl
```

Pass `--no-webgl` to a learner-flow test to check the software renderer. With the Vite development server running, `python tests/browser_medical_physics.py --url http://127.0.0.1:5173/` checks the dual-arm contacts, simultaneous actuation and simulated safety stop directly in browser MuJoCo. Substitute the local port printed by Vite. To check delayed CAD loading, retry and draft retention on the production build, run `python tests/browser_suturing_loading.py --url http://127.0.0.1:3000/`. The browser reports and runtime checks are documented separately.

[Model sources, revision checks and license notices](PROVENANCE.md) · [Browser verification](QA.md)
