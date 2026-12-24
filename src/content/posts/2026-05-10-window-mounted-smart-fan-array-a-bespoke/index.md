---
title: "Eight Case Fans in a Window Track"
description: "A Raspberry Pi fan array that lives in my office window and grew into a weather station."
pubDate: '2026-05-10T22:33:00.000Z'
datePosted: '2026-05-13'
author: Ezra
type: project
image:
  url: ./the_finished_fan_in_windo.webp
  alt: '91'
tags:
  - raspberry-pi
  - home-automation
  - weather-station
  - 3d-printing
  - project
---

My office is a working lab, about 150 square feet of robots, monitors and  an ever growing network of computers (8 currently), and it gets really hot. The window is behind my workstation. A box fan in it would look weird, sit in the way, be a pain to switch on and off and make a racket. I’m on Zoom a lot.

&nbsp;

I noticed big PC case fans move a ton of air and they’re nearly silent. What if I put an array of them in the window? I could draft and print the whole thing, and it was an excuse to further my electronics and robotics knowledge. This would be my first project combining hardware, software and physical product design all together.

&nbsp;

It’s eight 200 mm Thermaltake fans on a Raspberry Pi, with a MOSFET for fan power control.  8 fans run on four channels and a BME280 sensor gives me by the second readings for temperature, humidity and barometric pressure. I designed the frame as a modular design system that dovetails together to expand or shrink to any size. The frame sits snugly in the 30 mm window track.

&nbsp;

After building the alpha model prototype things escalated quickly. Instead of using a physical power switch  there’s a PWA page where I control everything. The environmental sensors were already reading the room, which meant it could use that to program the fans to hold the temperature exactly where I want it. And since the page existed anyway, I added a weather forecast section with custom API maps for wind, heat, clouds etc. Next I added a full analytics dashboard of the room’s history against that forecast. It’s more of a weather station now, and I styled it like the Weyland-Yutani hardware from Alien.

&nbsp;

The final version moved the hardware to the back, so the front emphasizes geometric simplicity. The frames were a 60 hour print on the H2D. Magnetic covers close off the fans I’m not using, so it never has to come out of the window, and the covers wait on a rack next to it on the wall.

## Reference Images

<div class="gallery-grid">
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/the_finished_fan_in_windo.webp" alt="The finished fan in window" />
    <figcaption>The finished fan in window</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/dashboard_interface_chart.webp" alt="Dashboard interface charts humidity, temp and barometric pressure" />
    <figcaption>Dashboard interface charts humidity, temp and barometric pressure</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/dashboard_also_shows_loca.webp" alt="Dashboard also shows local weather forecast, radar and actual vs forecast temp using national weather API" />
    <figcaption>Dashboard also shows local weather forecast, radar and actual vs forecast temp using national weather API</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/close_up_of_the_fan_contr.webp" alt="Close up of the fan control diagram" />
    <figcaption>Close up of the fan control diagram</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fitting_the__brain__cover.webp" alt="Fitting the &quot;brain&quot; covers to the frame" />
    <figcaption>Fitting the "brain" covers to the frame</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/brain_cover_design_for_se.webp" alt="brain cover design for sensor housing has vents to enhance accuracy of readings" />
    <figcaption>brain cover design for sensor housing has vents to enhance accuracy of readings</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/raspberry_pi_brain_cover.webp" alt="Raspberry Pi brain cover" />
    <figcaption>Raspberry Pi brain cover</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fan_cover_rack_.webp" alt="Fan cover rack" />
    <figcaption>Fan cover rack</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/wall_mounted_fan_cover_ra.webp" alt="Wall mounted fan cover rack to hold the magnetic covers when they’re not in use" />
    <figcaption>Wall mounted fan cover rack to hold the magnetic covers when they’re not in use</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fan_cover_design_2.webp" alt="Fan cover design 2" />
    <figcaption>Fan cover design 2</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fan_cover_design_1.webp" alt="Fan cover design 1" />
    <figcaption>Fan cover design 1</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/securing_the_fan_units_an.webp" alt="Securing the fan units and building the wiring harness" />
    <figcaption>Securing the fan units and building the wiring harness</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/constructing_the_outer_fr.webp" alt="Constructing the outer frame and checking tolerances" />
    <figcaption>Constructing the outer frame and checking tolerances</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/setting_anchor_magnets_in.webp" alt="Setting anchor magnets in the frames" />
    <figcaption>Setting anchor magnets in the frames</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/securing_dovetails_of_the.webp" alt="Securing dovetails of the top and bottom frames" />
    <figcaption>Securing dovetails of the top and bottom frames</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/clean_final_frame_prints.webp" alt="Clean final frame prints" />
    <figcaption>Clean final frame prints</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/support_removal.webp" alt="Support removal" />
    <figcaption>Support removal</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/60_hour_print_of_the_fina.webp" alt="60 hour print of the final frames on the H2D print bed" />
    <figcaption>60 hour print of the final frames on the H2D print bed</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/final_print_files_secures.webp" alt="Final print files secures fans to frame in the back and only shows rare earth magnets on the front for an uncluttered appearance" />
    <figcaption>Final print files secures fans to frame in the back and only shows rare earth magnets on the front for an uncluttered appearance</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/final_prototype_functions.webp" alt="Final prototype functions, time to refine the design and print finals" />
    <figcaption>Final prototype functions, time to refine the design and print finals</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/cleaned_up_electronics_.webp" alt="Cleaned up electronics" />
    <figcaption>Cleaned up electronics</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/connecting_fan_mosfet_and.webp" alt="Connecting fan MOSFET and BME280 sensor to the correct Raspberry Pi pins via a breadboard to create more space" />
    <figcaption>Connecting fan MOSFET and BME280 sensor to the correct Raspberry Pi pins via a breadboard to create more space</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/connecting_and_routing_po.webp" alt="Connecting and routing power supply" />
    <figcaption>Connecting and routing power supply</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/first_power_test_is_a_suc.webp" alt="First power test is a success" />
    <figcaption>First power test is a success</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/mosfet_channel_routing.webp" alt="MOSFET channel routing" />
    <figcaption>MOSFET channel routing</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fan_frame_fits_seamlessly.webp" alt="Fan frame fits seamlessly in the window track" />
    <figcaption>Fan frame fits seamlessly in the window track</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/fan_fit_test_passed.webp" alt="Fan fit test passed" />
    <figcaption>Fan fit test passed</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/prototype_frame_design_in.webp" alt="Prototype frame design in Solidworks" />
    <figcaption>Prototype frame design in Solidworks</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/hardware_eval_and_measure.webp" alt="Hardware eval and measurement" />
    <figcaption>Hardware eval and measurement</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/starting_with_a_pile_of_h.webp" alt="Starting with a pile of hardware" />
    <figcaption>Starting with a pile of hardware</figcaption>
  </figure>
  <figure>
    <img src="/posts/2026-05-10-window-mounted-smart-fan-array-a-bespoke/the_original_idea_sketch.webp" alt="The original idea sketch" />
    <figcaption>The original idea sketch</figcaption>
  </figure>
</div>
