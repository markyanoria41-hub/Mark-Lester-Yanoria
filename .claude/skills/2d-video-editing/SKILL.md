---
name: 2d-video-editing
description: Plan, create, edit, and render short 2D animated videos. Use when asked to build an animation, storyboard, motion graphics, captions, or export a video using HTML/CSS/JavaScript, SVG, Canvas, Remotion, or FFmpeg.
---

# 2D Video Editing

Help create polished, accessible 2D videos and make the result easy to preview and export. Prefer the project's existing tools and conventions. If the project is empty or has no video tooling, use a small HTML/CSS/JavaScript animation with SVG or CSS shapes, then render it with a browser and FFmpeg when those tools are actually available.

## Workflow

1. **Understand the deliverable.** Identify subject, audience, duration, aspect ratio, resolution, frame rate, language, tone, captions, narration, and output format. If the user has already specified these, do not ask again. Make sensible defaults for minor omissions and state them briefly.
2. **Inspect the project.** Read the README, package/build scripts, and relevant source files before editing. Reuse existing assets and dependencies where appropriate. Do not overwrite unrelated work.
3. **Plan timing.** Create a short scene/shot list with start and end times. Make the total duration match the requested runtime. Keep on-screen text brief and legible on phones.
4. **Create the animation.** Build scenes with deterministic timing, clear transitions, and responsive layout. Prefer vector shapes, SVG, CSS, or Canvas for simple 2D visuals. Keep text as text where possible for accessibility and easy correction.
5. **Add audio and captions only when available.** Do not invent a voice recording or imply a soundtrack exists. If narration is requested but no audio generation tool is available, provide a timed narration script and caption file (SRT or WebVTT).
6. **Check the result.** Run the project's available checks. Preview key frames or open the animation if browser tooling exists. Check for clipped text, contrast, timing, aspect ratio, source accuracy, and console errors.
7. **Render and verify.** Export only if the required renderer is available. For browser-based projects, use the project's recorder or browser automation to capture frames, then use FFmpeg to encode. Verify the resulting file exists, duration and dimensions are correct, and it plays. Never claim an MP4 was rendered unless it was actually created and checked.
8. **Report clearly.** Summarize changed files, preview instructions, render command, and any remaining steps. Distinguish source code from a finished video file.

## Video defaults

When the user gives no preference, use:

- 1080 × 1920 (vertical 9:16) for phone/social video; use 1920 × 1080 (16:9) for landscape.
- 30 fps, unless the project or delivery platform requires another frame rate.
- H.264 video in MP4 with `yuv420p` for broad playback compatibility.
- Safe margins: keep essential text away from the outer 5–8% of the frame.
- High contrast, readable type, restrained motion, and captions for spoken content.
- A project-native source format plus a final MP4 when export tools are available.

## Accuracy and rights

- Treat factual, political, health, legal, and financial claims carefully. Use attributable, reliable sources; do not turn unverified allegations into statements of fact.
- Distinguish claims, allegations, official findings, and court outcomes. Do not fabricate sources, quotes, footage, or endorsements.
- Use assets the user supplied, assets with clear reuse permission, or original shapes and illustrations. Do not assume a public figure's image or third-party music is free to use.
- Preserve source links and add concise credits when requested or appropriate.

## Browser animation rendering

For an HTML animation, provide a stable preview URL or local command. If FFmpeg is installed and frames or a recording are available, an example encode command is:

```bash
ffmpeg -i recording.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -r 30 -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart output.mp4
```

This command encodes an existing recording; it does not capture a webpage by itself. Use a real browser capture tool (such as a configured Playwright/Puppeteer workflow) or a screen recorder to create the input recording first. Adapt the scale/crop filter to preserve the intended composition and avoid cropping essential content.

## Completion checklist

- [ ] Runtime and scene timings add up.
- [ ] Aspect ratio and resolution match the request.
- [ ] Text is legible and not clipped on a phone.
- [ ] Captions and narration align, if included.
- [ ] Claims and source credits are accurate.
- [ ] Rendered output was actually produced and verified, or the response explicitly says what is still required.
