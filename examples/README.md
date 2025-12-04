# MediaCapture Examples

This directory contains interactive examples demonstrating the MediaCapture library's features and capabilities.

## Quick Start

### Running the Examples Locally

**IMPORTANT:** Due to browser security requirements, these examples must be served over HTTPS or from `localhost`. You cannot simply open the HTML files directly in your browser.

### Option 1: Using Node.js HTTP Server

```bash
# Install http-server globally (one time only)
npm install -g http-server

# From the project root directory, run:
http-server -p 8080

# Then open in your browser:
# http://localhost:8080/examples/
```

### Option 2: Using Python

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080

# Then open: http://localhost:8080/examples/
```

### Option 3: Using PHP

```bash
php -S localhost:8080

# Then open: http://localhost:8080/examples/
```

## Browser Requirements

- **Chrome 49+** - Full support
- **Firefox 29+** - Full support
- **Safari 14.1+** - Limited format support (prefer WebM)
- **Edge 15+** - Full support
- **Opera 36+** - Full support

**Not supported:** Internet Explorer

### Permissions

When you first open an example, your browser will prompt you to allow camera and/or microphone access. You must grant these permissions for the examples to work.

## Examples Overview

### Video Examples

#### 1. Default Video (`video-default.html`)
Basic video recording with 30 second maximum duration and audio capture.

**Key Features:**
- Simple initialization
- Default settings
- Basic callbacks

**Best for:** Getting started with video recording

---

#### 2. Video Events (`video-events.html`)
Comprehensive demonstration of programmatic control using external buttons and public API methods.

**Key Features:**
- External control buttons
- All public methods demonstrated
- Real-time event logging
- Pause/resume functionality
- Playback controls
- Status check methods
- UI state event handling

**Best for:** Learning the complete video API, building custom UIs

---

#### 3. Video + Countdown (`video-countdown.html`)
Video recording with countdown timer and beep sound before recording starts.

**Key Features:**
- 3 second countdown
- Countdown beep sound
- Visual countdown overlay

**Best for:** Professional recording scenarios, giving users time to prepare

---

#### 4. Video + Custom Styling (`video-custom-style.html`)
Demonstrates how to customize the appearance using CSS variables.

**Key Features:**
- Brand color customization
- Custom control sizes
- Custom borders and shadows
- Countdown styling

**Best for:** Matching MediaCapture to your brand/design system

---

### Photo Examples

#### 5. Default Photo (`photo-default.html`)
Basic photo capture with default configuration.

**Key Features:**
- Instant photo capture
- Default photo quality (0.9)
- JPEG format

**Best for:** Simple photo capture needs

---

#### 6. Photo Events (`photo-events.html`)
Programmatic photo control via external buttons and public methods.

**Key Features:**
- External control buttons
- Camera flip functionality
- Retake/cancel workflow
- Status methods
- Event logging

**Best for:** Custom photo UIs, complex workflows

---

#### 7. Photo + Countdown + Sounds (`photo-countdown-sounds.html`)
Photo capture with countdown timer and sound effects.

**Key Features:**
- 3 second countdown
- Countdown beep sound
- Camera shutter sound effect

**Best for:** Professional photo scenarios, giving users time to pose

---

### Audio Examples

#### 8. Default Audio (`audio-default.html`)
Basic audio recording with default settings.

**Key Features:**
- 30 second maximum duration
- WebM format
- Visual audio level indicator

**Best for:** Simple voice recording needs

---

#### 9. Audio Events (`audio-events.html`)
Comprehensive audio control demonstration with external buttons.

**Key Features:**
- External control buttons
- Pause/resume functionality
- Playback controls
- Real-time event logging
- Status check methods

**Best for:** Building custom audio recording interfaces

---

#### 10. Audio + Countdown (`audio-countdown.html`)
Audio recording with countdown timer and synthetic beep.

**Key Features:**
- 3 second countdown
- Synthetic beep sound (generated via Web Audio API)
- Visual countdown

**Best for:** Giving users time to prepare before speaking

---

#### 11. Audio + Custom Countdown (`audio-countdown-custom.html`)
Audio recording with longer countdown using custom audio file.

**Key Features:**
- 5 second countdown (customizable)
- Custom MP3 countdown sound
- Demonstrates external audio file loading

**Best for:** Professional scenarios requiring specific countdown durations

---

#### 12. Format Detection (`format-detection.html`)
Demonstrates how to detect browser format support and choose appropriate formats.

**Key Features:**
- `get_supported_formats()` method usage
- Dynamic format selection
- Browser capability detection
- Format fallback logic

**Best for:** Cross-browser compatibility, handling different browser capabilities

---

#### 13. Server Upload (`server-upload.html`)
Shows how to upload captured media to a server.

**Key Features:**
- Blob to FormData conversion
- Fetch API upload
- Progress indication
- Error handling
- Server endpoint example

**Best for:** Real-world applications requiring server storage

---

#### 14. Auto Start (`auto-start.html`)
Demonstrates automatic camera/microphone start on page load.

**Key Features:**
- `auto_start: true` configuration
- Immediate stream activation
- User experience considerations

**Best for:** Kiosk applications, streamlined workflows

---

## Common Issues & Solutions

### Issue: "Camera not found" or "Permission denied"

**Solutions:**
1. Make sure you're accessing via `localhost` or HTTPS
2. Check browser permissions - click the camera icon in address bar
3. Ensure no other application is using the camera
4. Try refreshing the page
5. Check browser console for specific error messages

### Issue: Examples don't load or show blank page

**Solutions:**
1. Make sure you're running a local web server (see Quick Start)
2. Check browser console for errors
3. Verify all files are present in the examples directory
4. Try a different browser

### Issue: Recording doesn't work or fails

**Solutions:**
1. Check format compatibility with your browser
2. See the `format-detection.html` example to test your browser
3. Try changing format settings (e.g., use WebM instead of MP4)
4. Check available disk space
5. Reduce `max_duration` if having memory issues

### Issue: No sound in recordings

**Solutions:**
1. Check microphone permissions are granted
2. Ensure microphone isn't muted in system settings
3. Try selecting a different microphone in the Settings panel
4. Check browser console for audio-related errors

## File Structure

```
examples/
├── README.md                          # This file
├── index.html                         # Examples index page
├── examples-common.css                # Shared styling for all examples
│
├── video-default.html                 # Basic video recording
├── video-events.html                  # Video with external controls
├── video-countdown.html               # Video with countdown
├── video-custom-style.html            # Video with custom CSS
│
├── photo-default.html                 # Basic photo capture
├── photo-events.html                  # Photo with external controls
├── photo-countdown-sounds.html        # Photo with countdown & sounds
│
├── audio-default.html                 # Basic audio recording
├── audio-events.html                  # Audio with external controls
├── audio-countdown.html               # Audio with countdown
├── audio-countdown-custom.html        # Audio with custom countdown sound
│
├── format-detection.html              # Format support detection
├── server-upload.html                 # Server upload example
└── auto-start.html                    # Auto-start camera example
```

## Testing Checklist

When testing examples, verify:

- [ ] Camera/microphone permissions prompt appears
- [ ] Stream starts successfully
- [ ] Recording starts and stops correctly
- [ ] Captured media can be previewed
- [ ] Download functionality works
- [ ] Settings panel opens and allows device selection
- [ ] Camera flip works (on devices with multiple cameras)
- [ ] Pause/resume works (where applicable)
- [ ] Error messages display for permission denial
- [ ] Console shows no errors during normal operation

## Learning Path

**Beginners:** Start with default examples
1. `video-default.html`
2. `photo-default.html`
3. `audio-default.html`

**Intermediate:** Explore customization
1. `video-custom-style.html`
2. `photo-countdown-sounds.html`
3. `audio-countdown-custom.html`

**Advanced:** Master the API
1. `video-events.html`
2. `photo-events.html`
3. `audio-events.html`
4. `format-detection.html`
5. `server-upload.html`

## Additional Resources

- **Main Documentation:** See [../README.md](../README.md) for complete API reference
- **Source Code:** See [../src/media-capture.js](../src/media-capture.js)
- **Styling:** See [../src/media-capture.scss](../src/media-capture.scss) for CSS customization
- **Build Instructions:** See [../README.md#build](../README.md#build)

## Contributing Examples

If you create a useful example, consider contributing it! Examples should:

1. Demonstrate a specific feature or use case
2. Include clear documentation in the Settings tab
3. Show code examples in the Code tab
4. Use the common examples styling
5. Work across all supported browsers
6. Include appropriate error handling

## Need Help?

- Check the [troubleshooting section](../README.md#troubleshooting) in the main README
- Review the [known limitations](../README.md#known-limitations)
- Check browser console for error messages
- Verify HTTPS/localhost requirement is met
- Test in a different browser to isolate browser-specific issues

## License

These examples are provided under the same MIT license as the MediaCapture library.
