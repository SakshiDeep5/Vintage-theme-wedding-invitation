# Centered Device Invitation

## Goal

Present the complete invitation inside one shared portrait device shell. Desktop receives a stationary antique-paper botanical backdrop; mobile uses the same shell adapted to the available viewport without introducing a second frame.

## Implementation

- Add a reusable `DeviceShell` component with a rounded shell, fine border, realistic shadow, and one internal vertical scroll region.
- Wrap the opening envelope, navigation, and every invitation section inside that single shell so animations and overlays remain clipped to its viewport.
- On desktop, center the portrait shell over a fixed vintage paper backdrop with restrained botanical line art and texture.
- On mobile, let the same shell fill the usable screen while retaining its edge treatment and avoiding nested phone styling.
- Rework section widths and breakpoints for the narrow portrait canvas: single-column editorial layouts, compact countdown and controls, safe text wrapping, and ornaments contained within the invitation.
- Keep parchment, gold botanical details, and existing typography continuous between sections.
- Scope modal positioning and scroll locking to the device viewport rather than the outer page.

## Technical details

- Use one `.device-shell` class and one React `DeviceShell` component at every viewport size.
- Keep outer document scrolling disabled; assign scrolling to the shell’s internal viewport.
- Replace page-viewport assumptions such as fixed overlays and broad desktop breakpoints where they conflict with the device canvas.
- Preserve the existing envelope session behavior, guest personalization, links, gallery, countdown, and demo RSVP behavior.
- Add the structural device-shell decision to `AGENTS.md`.

## Validation

- Verify envelope opening and invitation scrolling end-to-end.
- Check desktop and mobile screenshots for one frame only, no overflow, no clipped copy, and no overlapping ornaments.
- Confirm the current build is clean and run the relevant routing test.
