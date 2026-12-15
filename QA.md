# RobotScool browser verification

The learner suites open the production workbench, move native sliders and enter programs through the Python editor. Each starts in an empty Chromium profile. The tests record which requests load WebAssembly, whether any program submission makes a network request, failed HTTP responses and uncaught browser errors.

## Workbench refinement

This revision passes 19 Node test files and 186 individual checks. These include code escaping, line navigation, indentation, camera limits and canceled input. The reference for comparison is source revision 93c24e2. The archived results further down describe earlier builds.

Use a production build served over HTTP. Set the base URL to the directory containing index.html. For a subdirectory deployment use the full prefix, such as http://127.0.0.1:3000/v2/. The browser suites use Python Playwright and Chromium.

    npm test
    node --test --test-isolation=none --test-reporter=tap tests/*.test.mjs
    python3 tests/browser_workbench.py --url http://127.0.0.1:3000/ --no-webgl
    python3 tests/browser_workbench.py --url http://127.0.0.1:3000/
    python3 tests/browser_responsive.py --url http://127.0.0.1:3000/ --no-webgl --screenshots /tmp/robotscool-sizes

The workbench test checks all six maps for loading of 3D assets, physics and Blockly. It exercises keyboard and pointer control, camera restoration, separate block and Python drafts, undo, reset recovery, error selection and mission progress. It compares the complete software raster or the central unobstructed region in WebGL. Resizing must preserve the editor and keep the primary control visible.

The responsive test opens all 53 missions with a locally unlocked profile. It records viewport fit, code wrapping, text and highlight alignment, toolbar obstruction, camera state, portrait spacing and the main action. The ten CSS viewport sizes cover portrait and landscape tablets, scaled laptop windows, Full HD and QHD desktops. The output folder contains measurements.json and screenshots for any failing cases.

The WebGL tests run on SwiftShader in a CPU-only environment. A long bimanual Bayou replay can exceed the browser suite’s 90-second deadline on a heavily loaded machine. Test elapsed time separately from mission correctness. Contact tests still execute on every simulation tick, including when multiple ticks are processed between displayed frames. These tests use the browser models. They cannot establish physical robot accuracy, real tablet performance or Safari compatibility.

## Bimanual OpenArm

- Compare [the exported assembly](design/openarm/README.md) with the expanded `v2/default_bimanual` URDF. The 35 joint transforms and 25 visual transforms were checked against the source. All face vertices match the upstream meshes at float32 precision. Khronos glTF Validator reported zero errors and warnings.
- `tests/bimanual.test.mjs` loads the shipped GLB in Three.js. It checks the shoulder spacing, camera positions, selective left-arm mirrors and joint limits. It measures the task point through the rendered wrist frame in the guided stations and on the two original benches.
- During the migration, the original seven practice-pad solutions and a Bayou relay were sampled at 15 ms and 20 ms respectively. All 5,774 pad frames and 981 relay frames matched the requested tool centers to within 0.01 mm. The hinge angles and sampled rates stayed within the URDF limits during each run. These checks apply to the reference frames in the simulator. They do not measure hardware accuracy or certify physical contacts.
- `tests/browser_robots.py` checks **Full robot** and **Overview** on all 27 bimanual missions and verifies that the extra control stays hidden on the other rigs. Inspect the same setup in WebGL 2 and software rendering. Confirm one shared base below the work, two articulated arms, a clear task area and a consistent worktop when changing camera views.

## Robot mounting and work surfaces

- **Mounts** — Compare the bottom of the native SO-101 mesh in MuJoCo with the mat height. Check the classroom mesh at both pad mounts, the guided stations and the factory. The two mesh exports have slightly different lowest points. The factory test also measures the fingers against both faces of a 37 mm parcel and samples the approach and withdrawal paths.
- **Projection** — `tests/surface.test.mjs` projects the bench corners in Home and overhead views at three aspect ratios. It checks level edges, true overhead proportions and repeatable framing. Across both triangles of a printed mat, it compares the software renderer’s texture coordinates with independent ray intersections at three viewing angles.
- **Visual review** — Check the reef deck, practice pad, rover, parcel stations and bench markings with WebGL 2 and Canvas 2D. Orbit behind the Bayou Shift bench and confirm the window wall clears the view. Zoom and reset with a mouse and touch. From overhead, the 411 × 256 mm reef deck and the 273 × 213 mm suture tray should match their physical proportions. A view from the side should show natural foreshortening.

In 14 representative missions across all six series, opening an SO-101 bench, switching to OpenArm and switching back produced a pixel-identical software frame. The middle frame differed in every case. The camera reset test also matched the initial image after a wheel zoom.

## Selectable robots and Reef Rescue

The 53-mission build contains six series and 68 static files. A clean checkout of the source, with `npm ci --offline --ignore-scripts`, produced a byte-identical build under a separate output directory. The normal `npm test` run passed all 18 test files. The expanded run with `node --test --test-isolation=none --test-reporter=tap tests/*.test.mjs` reported 182 passing checks.

- **Equipment** — The robot walkthrough opens the actual chooser for all 53 missions. A completed local profile makes every station selectable. It checks all 148 supported mission and robot combinations, including 27 bimanual OpenArm options and the 15 original SO-101 pairs. It also runs selected solutions on alternate hardware, checks that the single-arm clamp is labelled, and tests block preservation, edited Python, per-mission overrides and a series default after reload. It does not run 148 complete programs.
- **Motion** — The robot tests compare the factory SO-101 grasp center with each station and check that the transport arc clears a 37 mm parcel. They sample the SO-101 partner on the four advanced Mars and practice-pad routes. They also forward-transform the alternate OpenArm chain at registered pad and field targets. Reef tests sample the twin OpenArm joint angles, rates and grip alignment for both datasets and compare the SO-101 tool center with the same targets. These are checks on virtual tools and reference poses. They do not certify hardware safety or contact accuracy on a physical robot.
- **Reef Rescue** — Both the software and WebGL 2 browser walkthroughs completed all eight dives and the ending using the same programs on surveys A and B. They exercise stop, missing readings, a flat cell, an insufficient clearance, the 50 g boundary, incomplete verification, decision logs and a full download. The recovery panel was checked from 320 to 1366 CSS pixels. The separate direct-entry test verifies that the initial dive loads without a WebAssembly request, the sensor labels fit, all 64 observation fields and eight note lines are editable, and the filled handout prints on two pages on both A4 and US Letter.
- **Navigation** — The six-series map test checked 240 progress and viewport combinations with zero layout differences or obstructions. The touch test switched through all four paired-task choices at 320 × 640 and exercised the orbit, slider, hint, chooser and rover controls at 768 × 1024. Browser physics checks exercised the existing medical handoff and the Mars rover, including rejection of an invalid arm retry. The standalone suturing simulation passed CAD retry, cancellation, exchange and renderer checks in WebGL 2 and Canvas 2D.

Serve the production build and point these checks at its base URL. The same tests work with a `/v2/` prefix. The motion and physics scripts that import source modules still need a Vite development server.

```sh
python3 tests/browser_robots.py --url http://127.0.0.1:3000/ --no-webgl
python3 tests/browser_reef.py --url http://127.0.0.1:3000/
python3 tests/browser_reef.py --url http://127.0.0.1:3000/ --no-webgl
python3 tests/browser_notebook.py --url http://127.0.0.1:3000/
python3 tests/browser_maps.py --url http://127.0.0.1:3000/ --out /tmp/robotscool-maps
python3 tests/browser_touch.py --url http://127.0.0.1:3000/ --no-webgl
```

## Earlier Python Skills opening path

The 45-mission build has 64 static files. An isolated offline install and build reproduced all 64 byte for byte. A run of `node --test --test-isolation=none tests/*.test.mjs` passed 148 checks. These include the new parser commands, trace grading, progress migration, independent drafts and the single-arm CAD. The motion tests load the shipped OpenArm model, compare its finger pads with the 37 mm crate and check transfer height and approach to both stands.

Run the production learner flow in a fresh profile. The base URL must point to the web root of the v2 build, including its subdirectory if present.

```sh
python tests/browser_skills.py --url http://127.0.0.1:3000/
python tests/browser_skills.py --url http://127.0.0.1:3000/ --no-webgl
```

The Skills walkthrough starts with no saved work. It checks narrow-screen playback and stopping, edits a typed draft, reopens blocks, reloads the page, resets the mission and completes six exercises with Blockly. It runs a faulty starter and a corrected program for each of the four Python challenges. It also checks the map ending, reopens Field Crew, returns to the saved Mini factory program and verifies that the new course can start without loading the other simulator’s WebAssembly.

During integration, switching from the teaching arm to the SO-101 left its preview without joint targets. The workbench now restores the joint homes before rendering the next course. The older profiles in the progress tests retain Field Crew completions and drafts. A fresh profile starts at Home pose.

The five-series map suite passed 200 layout measurements and checked keyboard navigation, locked lessons, completed states, mobile reflow and browser zoom. In a separate Chromium WebGL check, a new profile opened `?series=skills#map`, ran Home using Blockly, then completed Shoulder lift in the Python editor. The full software-renderer walkthrough also passed from the staged Pages subdirectory.

## Earlier bimanual OpenArm additions

The 35-mission build has 57 learner files. A second Vite build reproduced them byte for byte. The SHA-256 of the HTML entry is `91b3ebb998b2f365f9779c89bacf953fa7a468f93de64098174df6ba643fa46a`. The Node suite passed 122 checks, including the original missions and migration from the previous course lengths. Run `node --test --test-isolation=none tests/*.test.mjs` to list each check separately.

`tests/browser_openarm.py` starts with the 8 rover chapters and 7 SO-101 pad lessons marked complete in a fresh browser profile. It opens the next unlocked chapters through the map, stops playback, tries incomplete and invalid code, reloads saved drafts, checks the run log, solves all four lessons, verifies both endings and revisits each original workbench. Returning from OpenArm to a rover chapter once displayed empty joint targets. Reopening the six-guide pad could send its first readings to the previous stitch diagram. The new walkthrough checks that both original simulators return to a live state before reloading the saved OpenArm programs.

| Mission | Motion and grading checks |
| --- | --- |
| Sample return | Left stays on the handle. Right holds the basalt until release, the sample falls into the liner, and the tool follows the moving lid tab. |
| Seismic station | Both handles stay a fixed distance apart. The instrument lands before the grippers release it. |
| Interrupted stitch | The curved needle emerges before the second jaw takes it. The rest supports the needle before the arms tighten the strand. |
| Mattress stitch | The receiving arm becomes the driver. The return path appears only after the second pass. Both passes share one strand. |

The wider Home view keeps both wrist housings visible. Close-up frames the task. All four lessons ran at normal animation settings with playback speed set to 2×. The teaching panel and page fit at 1440 × 900, 1366 × 600 and 1280 × 650. At 390 × 844 the page scrolls vertically with no horizontal overflow. The four-series map suite checked 160 combinations of progress, viewport, zoom and owner controls. At 1366 × 600 both expanded maps use five columns, with their completed grids spanning y = 224–523. The original two eight-mission maps retain four columns.

With the production build served on port 3000, run the following checks in Chromium.

```sh
python tests/browser_openarm.py --url http://127.0.0.1:3000/
python tests/browser_openarm.py --url http://127.0.0.1:3000/ --no-webgl
```

## Earlier guided curved-needle workshop

The release candidate’s HTML entry has SHA-256 `dbd1a0ec8411ba2717ceb82a4c081a1065fd66a204efe128a7e6c120cc312116`. A clean offline install and build reproduced all 51 learner files. All 93 automated tests passed with none skipped.

For the comparison, the same short A1-to-B1 program was replayed against version 8 and the refined engine. In v8 the tip touched the 24 mm top face of the pad and the program recorded two site names. In the revised engine the same legacy commands produced a curved passage across the seam, a receiving-jaw catch and a completed thread draw.

An independent motion audit sampled the actual 3D tip and eye at 16 ms frame intervals. It interpolated their crossings of the pad’s top plane from successive positions and compared those coordinates with the guide centres. The tip entered at A1 and emerged at B1, reaching 2.83 mm beneath the plane. Both jaw reference points stayed at least 3.04 mm above the plane during that pass. The threaded eye followed through the two guides after the catch. The diagonal A2-to-B3 pass reached 4.22 mm beneath the plane. The tool retained its arc length, and the held tool point coincided with its owning jaw at the sampled frames. Across 18,228 successive motion frames with a 16 ms test clock, wrist roll stayed within its 4 radians per simulated second limit. These are measurements inside the virtual workcell.

Across both driving arms, all 36 ordered entry/exit combinations between opposite banks completed. Attempting to draw before capture stopped on the responsible line and added no pass. Removing the measured passages from an otherwise correct three-row pattern failed construction. A separate compatibility replay sent the arm to the old literal hover coordinates before each `anchor`. All 36 opposing-bank combinations reached those literal positions and then completed at the revised guides. Both directions of transfer also worked from the former numerical handoff marks. An entire final-challenge solution using the old numerical guide and handoff coordinates earned all four checks. A 2 mm handoff error stopped the transfer and left three checks unmet.

During review, a freely carried needle could cut through the pad edge while its jaw stayed clear. The fix checks the swept tool geometry. Six deliberately obstructed approaches now stop and can be retried after reset. The largest retained surface intersection in those six measurements was 0.044 mm, inside the solver’s 0.05 mm numerical tolerance. Six reverse-direction passes that initially reported an obstructed approach also succeeded after the two-arm approach path was revised.

Chromium blocked Run while the arm file was unavailable and again while the Blender pad was unavailable. Retrying after both assets were restored kept the editor draft and earned the first mission. The same release also earned one mission in each of the three original campaigns and restored all three after reloading.

The guided-passage regression runs with `node --test tests/suturing-passage.test.mjs`. The complete project suite runs with `npm test`. The browser commands below exercise the production UI and its CAD-loading recovery path.

## Earlier Suturing Lab integration (v8)

The original source ZIP passed its CRC check and all 131 release-manifest SHA-256 entries matched. Its standalone checks reproduced all seven reference programs and seven wrong programs, 162 ordered arm routes, ten collision, workspace and ownership fault cases, a mid-path arm collision, and an interrupted transfer. The CAD check independently evaluates the SO-101 joint frames against the packaged MJCF. This tests agreement between computed tip positions. Dynamics and clinical performance require separate validation.

The integrated portal grades a finished program against separate observations. In the final challenge, changing only the selected label caused only the recognition check to fail. Copying the earlier X to the wrong rows caused only the construction check to fail. Building the correct shape with the starting holder failed coordination. Reversing both correct strands and their build order passed all four criteria. Editing a completed program and then changing the recognition choice did not reuse the old execution result. Leaving a strand unfinished, adding an extra strand, a no-motion parallel block, an early exchange, a colliding approach and a below-pad target all failed their respective checks.

The unified release’s HTML entry has SHA-256 `47ec78d6ce7c50f560735cb7afb99834ac306be6eda74cf98b74b40a179c16b1`. A separate offline install and rebuild reproduced all learner runtime files. All 86 Node tests passed. Thirty joint-frame checks agreed with the source MJCF to within 0.00001 mm at the virtual tool center. This number describes agreement between two calculations on the same model.

Chromium held Run and its keyboard shortcut until both CAD assets loaded. With one asset unavailable, the retry action retained the draft and allowed a successful run after the file became available. A late failure from a suturing scene that the learner had left did not interrupt Field Crew. The shared guide explains the fixed-peg thread model. Synthetic pads, kinematic collision guards and a program-controlled gripper exchange set the bounds of what these tests cover.

On the first integrated candidate, real Chromium completed all 24 previously shipped missions, including wrong attempts, through the normal editor, sliders and rover controls. On the frozen entry above, a fresh Canvas profile completed all seven Suturing Lab missions. All seven initial suturing workbenches fit at both 1366 × 600 and 1280 × 650 without vertical scrolling in the page or teaching panel. Emulated tablet touch at 768 × 1024 completed the first lesson and reopened the map. A separate WebGL 2 profile built the shifted pattern in the final mission and inspected four camera views. The final challenge recovered from an unsupported line and saved a corrected draft and recognition choice across a reload. Chromium recorded no off-origin requests, program submissions or uncaught errors during that challenge. Repeating Field Crew and Suturing Lab transitions 18 times through the two workbenches and 20 times through the maps kept the original Field WebGL context usable.

To test an upgrade at the same browser origin, an independent profile earned the first two missions in each original series on RobotScool `1665393` and entered three different unfinished programs in the next missions. After a normal reload on the unified version, the profile restored all six completions and the original three draft texts. From that restored profile, the learner completed Field Crew’s *Sweep the bench*, Mars Relay’s *Size the sample* and Bayou Shift’s *Two at once* on the frozen release. The Suturing Lab map opened with its first lesson available and the next six locked. The old standalone lab uses a different origin and was left untouched.

```sh
npm test
python tests/suturing_cad_fk.py
python tests/browser_suturing_loading.py --url http://127.0.0.1:3000/
python tests/browser_suturing_sim.py --url http://127.0.0.1:5173/
```

The CAD check uses Python, SciPy and NumPy. The simulation check imports modules from a Vite development server. These checks used desktop Chromium, including emulated tablet touch. Hardware, Safari, physical tablets and learner outcomes with children were outside the review.

## Mission map sizing

The four-course Chromium comparison captured 152 combinations of viewport, progress and modeled owner controls. The final tile was reachable in every case. All required laptop and 150% zoom cases fit without obstruction or scrolling. The first integrated map build had two text-wrapping differences. At 390 × 844 two long mission labels increased the tile height by 19.7 px. On the finished 1366 × 600 map the ending text pushed the suturing grid down by 20.6 px. Shorter labels resolved both differences. The release repeated all 152 map checks with zero differences or obstructions. All four fresh maps used 140.08 px tiles at 390 × 844. Their completed grids at 1366 × 600 began at y = 224 px and ended at y = 523 px.

Run the mission-map comparison against the prebuilt app. It saves the rendered boxes, scroll ranges, mission icon hashes and screenshots to the output directory.

```sh
python tests/browser_maps.py --url http://127.0.0.1:3000/ --out /tmp/robotscool-map-checks
```

Before the three-map update, Field Crew scrolled 22 CSS pixels at 1366 × 650. Its 55 px heading and 203 px tiles exceeded the other maps’ 33 px heading and 160 px tiles. The shared layout gives each map a 30 px heading and 293 × 161 px tiles at that size. At 1366 × 600 the tiles measure 293 × 144 px and the final row ends 77 px above the viewport bottom. All 24 original mission emblems are preserved.

The earlier three-series comparison included 1902 × 877, 1440 × 770, 1366 × 650, 1280 × 650 and 1366 × 600. It checks fresh progress, seven completions and the course ending. A modeled owner control occupies the lower-right 110 × 56 px. At narrower widths and higher zoom the page reflows vertically. The independent Chromium review checks the eighth mission via Tab and Enter at 200% and 400% zoom. The signed-in owner widget itself could not be inspected through the Cloud browser’s network tunnel.

The map release’s HTML entry has SHA-256 `502a283b42187574ffa2aa515e0ea7178c44071b163686be682a2a6d7ba711ab`. A separate offline install and build reproduced all 43 runtime assets.

## Reproduce

Follow the local static-server command in README.md. Install Python Playwright and Chromium. Each script accepts `--url` and an optional `--browser` executable path. If system Chromium is unavailable, use `python -m playwright install chromium`.

```sh
python tests/browser.py --url http://127.0.0.1:3000/ --screenshots /tmp/robotscool-field
python tests/browser_mars.py --url http://127.0.0.1:3000/ --screenshots /tmp/robotscool-mars
python tests/browser_medical.py --url http://127.0.0.1:3000/ --screenshots /tmp/robotscool-medical
python tests/browser_suturing.py --url http://127.0.0.1:3000/ --screenshots /tmp/robotscool-suturing
python tests/browser.py --url http://127.0.0.1:3000/ --no-webgl --screenshots /tmp/robotscool-field-2d
python tests/browser_mars.py --url http://127.0.0.1:3000/ --no-webgl --screenshots /tmp/robotscool-mars-2d
python tests/browser_medical.py --url http://127.0.0.1:3000/ --no-webgl --screenshots /tmp/robotscool-medical-2d
python tests/browser_suturing.py --url http://127.0.0.1:3000/ --no-webgl --screenshots /tmp/robotscool-suturing-2d
```

The earlier Bayou Shift release passed 72 unit tests. The default browser test launch uses WebGL 2 via SwiftShader. The `--no-webgl` run verifies the Canvas 2D display. Field Crew, Mars Relay and Bayou Shift exercise local MuJoCo on both display paths. The suturing tests exercise the paired-arm kinematic model. The rover browser tests also use Node to read the route catalog supplied with the project. For the Bayou Shift release before the map update, all 43 production assets matched a separate clean build and the bytes served over HTTP. Its static entry had SHA-256 `2e2144ba9c9c6ca1a0ade690e6c70541f8b3ddc92a1f4cf7c2cb2e704ceb6668`.

## Learner flows

Chromium **156.0.8078.79** completed 24 missions through the normal workbench in three fresh profiles with WebGL disabled. Each mission was tried with an incorrect and a passing answer. Each course ended with eight completed chapters. A separate WebGL run passed the first Field joint check, drove and docked the Mars rover, then completed the Bayou Shift capstone. The measured support sequence was pickup, Left, cradle, Right and output.

### Field Crew

| Tested skill | Browser observation |
| --- | --- |
| Joints and Python commands | The starting pose failed. Keyboard input moved the base to 30° and gripper to 25°. The Python mirror, editable example and measured angles agreed. Three hints appeared in order. A sign error in the second mission failed. |
| Sequences and parameters | Parking at zero missed the three-stop route. In Size the gap, openings of 20° and 40° failed. The requested 20° and 70° passed. |
| Variables and loops | Typing both angles as literals missed the shared-variable goal. Manually copying six jaw movements missed the counted-loop goal. The programs using the requested concepts passed. |
| Debugging and reset | An import, incomplete command, out-of-range angle and excessive repeat count produced contextual errors. The debugging starter highlighted line 2. Corrected code ran. Reset restored the starter and cancelled an active sequence. |
| Delivery | Skipping the pickup failed. A variable-based program gripped the parcel, lifted it, turned and released it onto pad B. |

### Mars Relay

| Chapter | Browser observation |
| --- | --- |
| Find the carrier | The home pose failed. The base at −30° and wrist roll at 45° restored the link. |
| Level the lens | A literal 12° reached the target and missed the saved-angle goal. Subtracting 20 from a saved 32 passed. |
| Size the sample | Opening the jaws before reaching the packing station failed. Both jaw settings at the 20° station passed. |
| Map the drift | Three typed headings missed the loop goal. Using the loop index visited −30°, 0° and 30° and passed. |
| Cross the ridge | Turning before any lift failed, even when followed by the correct sequence. Lifting before crossing and lowering to the saved dock setting passed. |
| Free the capsule | Lifting before closing left the capsule behind. Gripping first established contact on both jaws and held the sample above pad A. |
| Trust the grip | An open-jaw `if arm.holding():` skipped its child lift and kept the measured shoulder at home. An unguarded delivery failed the conditional goal. The contact-guarded transfer passed. |
| Catch the rover | Closing the jaw before approaching the pickup on B failed. A full carry that omitted the release also failed. The accepted program lifted clear, gripped on B and delivered to the rover dock on A at −35°. |

The suites checked that each map illustration matched its lesson banner. Mars opened with Houston’s call to Kite. The ending appeared after the sample delivery. During all three complete Canvas 2D learner flows, the successful program runs made zero network requests. The build loaded its own model and WebAssembly assets, and the tests observed zero external requests, submissions, failed HTTP responses or uncaught browser errors.

### Bayou Shift

| Chapter | Browser observation |
| --- | --- |
| Open the lab | The initial pose failed. Moving Left alone to PICKUP kept Right at HOME. The Python mirror showed the corresponding command. Touch and keyboard both moved the arm. |
| Check the exit | Moving Right to OUTPUT was only the first step. Closing and reopening that jaw at the tray completed the sequence. |
| Two at once | A malformed parallel block produced an indentation hint. Two successive moves reached the right endpoints and missed the concurrency goal. Adding a parallel block that repeated the already-reached targets also failed. The paired moves displayed “Moving together” and passed. |
| Stage the block | Skipping the grasp failed. The accepted left-arm plan gripped the block at PICKUP, set it on EXCHANGE and moved Left home. |
| Take the handoff | Keeping Right closed at OUTPUT missed the delivery. Opening Right left the practice block physically supported by the output tray. |
| Untangle the plan | Sending both arms into EXCHANGE caused contact and a visible safety stop. Reset restored both arms to HOME. Left visited first, cleared the shared station and Right entered next. |
| Clear for dispatch | Serializing the loaded return trip missed the paired-motion goal. Moving Left HOME while Right carried the practice block to OUTPUT passed. |
| Inside the Loop | Keeping the block in the receiving gripper failed. The completed relay reported PICKUP → held by Left → EXCHANGE → held by Right → OUTPUT. |

The capstone film uses Chromium's actual display frames and their presentation times. A temporary isolated profile unlocked the preceding chapters for filming. Both the full fresh-profile run and the recorded program used the learner editor and visible instruments. The captions identify the renderer used.

## Rover journey

The Mars suite uses the same starting workbench and mission picker as a learner. The route catalog in `src/sim/routes.js` specifies successive distances of 20, 60, 70, 80, 60, 80, 70 and 100 cm. The browser then reads the measured range, heading, brake status and joint controls from the displayed instruments.

- **Drive and steer.** At Whisper Dish, a forward move reduced the range from 20 cm to 10 cm. A reverse move restored the original distance. A left turn measured 15°. A right turn returned to 0°. Braking during a move stopped the chassis, and mission reset restored its departure.
- **Dock and unlock.** Parking at the starting location kept the arm locked. Reaching range 0 with the wrong heading also kept it locked. At range 0 and heading 0°, parking changed the phase to Arm ready and enabled the sliders. Arriving by Python without setting the brake prevented arm operation.
- **Travel in Python.** The route turns and drives reached eight distinct science stops. Distance/heading instructions appeared when arm-only code was run too early. Programs that included rover commands restarted from departure. An arm-only retry at a valid dock kept the parked pose.
- **Work at a station.** On the cargo legs, both jaws physically contacted the capsule before lifting. The false open-jaw guard kept the shoulder at its home angle. In the last chapter, a −30° turn and 100 cm drive brought the vehicle to Return Gate. Closing before approaching the capsule and omitting the release both failed.
- **Camera and imagery.** Rover, overhead and close arm views produced different rendered scenes. Both the Curiosity ridgeline and regolith images and the LeKiwi mesh were served from the app. The visual journal labels the renderer for each browser capture. Terrain photography is courtesy NASA/JPL-Caltech via MarsScapes. The route and its stations are fictional.

## Progress and drafts

The upgrade test first opened the preceding rover release (commit `5703054`, static entry SHA-256 `6fa2ef6426b855515a4cdd66b642651904efea2f598aca2ad5c19848b2048080`). It completed the first two Field Crew and first two Mars Relay missions and typed separate unfinished chapter-three programs. Chromium closed. A static server at the same origin then served the new release and reopened that profile.

The returned workbench restored the Mars draft at the 70 cm Basalt Flats departure. Each original map retained its two completions, each editor retained its draft, and the new Bayou Shift map started with one available chapter and seven locked. A separate fresh Bayou Shift run switched away from its unfinished parallel program, restored it after a reload, and reset it to the starter. Completing Bayou Shift left the other courses’ completion counts at zero.

Earlier release checks also verified the original Field-only storage migration and separate Field/Mars drafts. The current Mars suite switched series during a program with rover and arm commands and checked that the previous run could not advance the newly selected course.

## Layout, keyboard and touch

```sh
python tests/browser_layout.py --url http://127.0.0.1:3000/ --screenshots /tmp/robotscool-layout
python tests/browser_zoom.py --url http://127.0.0.1:3000/
python tests/browser_touch.py --url http://127.0.0.1:3000/ --no-webgl
```

The full learner flows measured each newly opened chapter at 1440 × 770, 1366 × 650 and 1268 × 585 CSS pixels before expanding help. The separate geometry sweep used unlocked profiles to open each chapter through the map. Across 24 missions and twelve desktop/tablet sizes, all 288 default starts fit with zero horizontal, document or teaching-panel overflow and no occluded active controls. Sizes ranged from 1268 × 585 compact laptops and 1862 × 341 short windows to 768 × 1024 tablets and 1902 × 877 desktops. Another 48 reflow cases checked each course at 951 × 439 and 390 × 844. Every actionable control was reachable. Vertical page travel ranged from 283–304 px and 160–394 px, respectively.

The keyboard tests covered reduced motion, native range inputs, the manual arm controls, Ctrl+Enter, focus on entering the course map, and Escape from the guide or expanded simulator. The desktop and tablet screenshots use the actual production entry and visible controls.

Native Chromium page zoom at 100%, 125% and 150% completed the opening mission with no document or panel scrolling. At 200%, the 951 × 438 CSS viewport used 305 px of vertical page travel. The mission still passed by keyboard without horizontal travel.

A 768 × 1024 tablet profile used native Chromium touch events. Touch orbit, camera reset, Field sliders, course picker, Mars driving and steering worked. In Bayou Shift, taps selected Left, moved it to PICKUP, opened the hint and restored HOME after reset. Testing used emulated touch in Chromium. Physical tablets, Safari, Firefox and sessions with children were outside the verification.

## Physics runtime

Start the development server and pass its URL to the independent browser-module test.

```sh
python tests/browser_physics.py --url http://127.0.0.1:5173/
python tests/browser_medical_physics.py --url http://127.0.0.1:5173/
```

The engine test loads MuJoCo 4.1.0 and checks measured joint positions, jaw contacts, sample height, support contact and release. The Field Crew capstone transfers the sample from A to B. For the mobile Mars capstone, the engine test exercises wheel actuators, the chassis, the arm, the gripper and fixed station supports under −3.71 m/s² gravity. Parking engages a MuJoCo brake at the measured world pose. The arrival test checks the actual remaining distance, orientation and speed. In the previous rover release, the measured lift was 44.302 mm. In a separate supported-grip trial the rover reversed 100 mm and carried the sample 99.938 mm.

The separate two-arm engine test checked both sets of six MuJoCo actuators, overlapping measured movement, jaw and support contacts, a real arm–arm collision and a fixture collision. At the end of the physical relay, the block was released from the right jaws and stable on OUTPUT.
