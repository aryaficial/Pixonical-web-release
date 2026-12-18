// All tool, workflow, guide, privacy and compatibility content. Edit text here.
window.PX = {};

PX.more = [
  { name: 'Collage maker', art: 'collage', c: '#4f7cff', text: 'Combine several pictures into one layout.' },
  { name: 'ASCII maker', art: 'ascii', c: '#9b5de5', text: 'Turn a photo into letters and symbols.' },
  { name: 'Audio editor', art: 'audio-editor', c: '#c05ee0', text: 'Cut, join, clean and convert sound.' },
  { name: 'PDF workspace', art: 'pdf', c: '#e04b38', text: 'Create a PDF, merge files, arrange pages and extract what you need.' },
  { name: 'Audio visualiser', art: 'visualiser', c: '#14a89a', text: 'Turn a sound file into an animated video.' }
];

PX.tools = [
  { name: 'Background Removal', kind: 'Image', art: 'background-removal', c: '#14a89a', shot: 'tools', box: [31,451,496,341], text: 'Cuts the subject out of a picture.', input: 'A picture', output: 'The cut-out subject', use: 'Make a cut-out of a person or object to place on another background.' },
  { name: 'Image Compression', kind: 'Image', art: 'image-compression', c: '#f08030', shot: 'tools', box: [554,451,496,341], text: 'Makes pictures smaller.', input: 'A picture', output: 'A smaller picture', use: 'Shrink a photo before emailing it or uploading it to a form with a size limit.' },
  { name: 'Image Format Converter', kind: 'Image', art: 'image-format', c: '#0f9aa0', shot: 'tools', box: [31,818,496,341], text: 'Changes a picture from one format to another.', input: 'JPEG, PNG, WebP', output: 'JPEG, PNG, WebP', use: 'Turn a WebP into a JPEG for an app that won’t open WebP.' },
  { name: 'Metadata Remover', kind: 'Image', art: 'metadata', c: '#7d8fa8', shot: 'tools', box: [554,818,496,341], text: 'Deletes location and camera details stored in a photo.', input: 'A photo', output: 'A photo without those details', use: 'Clean a photo before posting it publicly.' },
  { name: 'Video Compression', kind: 'Video', art: 'video-compression', c: '#14a89a', shot: 'tools', box: [31,1185,496,341], text: 'Makes videos smaller.', input: 'A video', output: 'A smaller video', use: 'Fit a clip under a messaging app’s size limit.' },
  { name: 'Video to Audio', kind: 'Video', art: 'video-to-audio', c: '#9b5de5', shot: 'tools', box: [554,1185,496,341], text: 'Saves the soundtrack of a video.', input: 'A video', output: 'An audio file', use: 'Keep the music or speech from something you recorded.' },
  { name: 'Frame Rate Converter', kind: 'Video', art: 'frame-rate', c: '#f08030', shot: 'tools', box: [31,1552,496,341], text: 'Changes a video’s frames per second.', input: 'A video', output: 'A video at another frame rate', use: 'Match a clip to the frame rate a project or platform expects.' },
  { name: 'Thumbnail / Frame Extractor', kind: 'Video', art: 'frame-extractor', c: '#2fb872', shot: 'tools', box: [554,1552,496,341], text: 'Saves pictures out of a video.', input: 'A video', output: 'Still pictures', use: 'Grab the best frame as a cover image.' },
  { name: 'GIF Maker', kind: 'Video', art: 'gif-maker', c: '#2fb872', shot: 'tools', box: [31,1919,496,341], text: 'Makes a GIF from a video or a set of pictures.', input: 'Video or pictures', output: 'GIF', use: 'Turn a funny two seconds into something that loops.' },
  { name: 'GIF to Video', kind: 'Video', art: 'gif-to-video', c: '#2fb872', shot: 'tools', box: [554,1919,496,341], text: 'Turns a GIF into a video file.', input: 'GIF', output: 'MP4', use: 'Post a GIF somewhere that only accepts video.' },
  { name: 'Audio Format Converter', kind: 'Audio', art: 'audio-format', c: '#9b5de5', shot: 'tools-2', box: [31,1969,496,341], text: 'Changes a sound file to another format.', input: 'A sound file', output: 'M4A, WAV, FLAC', use: 'Get a WAV for editing, or an M4A for sharing.' }
];

PX.flows = [
  { name: 'Photo editing', c: '#e84a9a', steps: [['image','Select image','Open Photo editor and pick the picture you want to work on.'],['crop','Edit','Crop it and get the framing right.'],['sliders','Adjust','Open Adjust or Filters and set the look.'],['sparkle','Text and effects','Add text, stickers or an effect on top.'],['upload','Export','Tap the blue export button, top right.']] },
  { name: 'Video editing', c: '#14a89a', steps: [['film','Import clips','Open Video editor and bring in your footage.'],['layers','Arrange','Place clips on the timeline. The plus button adds more.'],['music','Audio and text','Add sound, titles or stickers from the bottom toolbar.'],['scissors','Edit','Use Edit clip to work on the clip itself.'],['upload','Export','Tap the blue export button, top right.']] },
  { name: 'Digicam', c: '#4f7cff', steps: [['camera','Open camera','Tap Digicam on the home screen.'],['looks','Pick a preset','Tap the camera icon beside the shutter and choose a look.'],['bulb','Adjust effects','Set strength, light, border or date.'],['shutter','Capture','Press the shutter.'],['save','Save','Find the shot in the gallery thumbnail. Settings controls where photos are saved.']] },
  { name: 'Compress an image', c: '#f08030', steps: [['image','Select image','Open Image Compression and choose a picture.'],['sliders','Choose settings','Decide how small you want it.'],['gear','Process','Start the compression and let it finish.'],['save','Save result','Keep the smaller copy.']] },
  { name: 'Convert a format', c: '#9b5de5', steps: [['file','Select file','Open the image or audio converter and choose a file.'],['swap','Output format','Pick what it should become, such as PNG or FLAC.'],['gear','Convert','Start the conversion.'],['save','Save','Keep the converted file.']] },
  { name: 'Make a GIF', c: '#2fb872', steps: [['film','Select media','Open GIF Maker and choose a video or some pictures.'],['sliders','Set it up','Choose the part or the pictures you want in the loop.'],['gear','Create','Let Pixonical build the GIF.'],['save','Save','Keep the GIF and send it.']] },
  { name: 'Video to audio', c: '#c05ee0', steps: [['film','Select video','Open Video to Audio and choose a video.'],['wave','Extract','Let Pixonical take out the soundtrack.'],['save','Save','Keep the audio file.']] }
];

PX.icons = {"image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"10\" r=\"1.6\"/><path d=\"M4 18l5-5 4 4 3-3 4 4\"/>", "crop": "<path d=\"M7 3v13a2 2 0 0 0 2 2h12M3 7h13a2 2 0 0 1 2 2v12\"/>", "sliders": "<path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/>", "sparkle": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M19 16v4M17 18h4\"/>", "upload": "<path d=\"M12 15V4m0 0L8 8m4-4l4 4M5 15v4h14v-4\"/>", "film": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"M8 5v14M16 5v14M3 9.5h5M3 14.5h5M16 9.5h5M16 14.5h5\"/>", "layers": "<path d=\"M12 4l9 5-9 5-9-5z\"/><path d=\"M3 14l9 5 9-5\"/>", "music": "<path d=\"M9 18V6l10-2v12\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"16.5\" cy=\"16\" r=\"2.5\"/>", "scissors": "<circle cx=\"6\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"6\" cy=\"17.5\" r=\"2.5\"/><path d=\"M8 8l12 9M8 16L20 7\"/>", "camera": "<path d=\"M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z\"/><circle cx=\"12\" cy=\"13\" r=\"3.6\"/>", "looks": "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>", "shutter": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/>", "save": "<path d=\"M12 4v11m0 0l-4-4m4 4l4-4M5 20h14\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1\"/>", "swap": "<path d=\"M4 8h14m0 0l-3-3m3 3l-3 3M20 16H6m0 0l3-3m-3 3l3 3\"/>", "file": "<path d=\"M6 3h8l5 5v13H6z\"/><path d=\"M14 3v5h5\"/>", "wave": "<path d=\"M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4\"/>"};

PX.looks = [["FUJI-X", "fuji-x"], ["SR45", "sr45"], ["NOKIA", "nokia"], ["5S", "5s"], ["4S", "4s"], ["Motorola", "motorola"], ["FiNO35", "fino35"], ["DV", "dv"], ["Canon", "canon"], ["SX40", "sx40"], ["CCD", "ccd"], ["FSA", "fsa"], ["Kodak A1", "kodak-a1"], ["GR2", "gr2"], ["POLA", "pola"], ["Konica", "konica"], ["Kodak 200", "kodak-200"], ["DCR", "dcr"], ["8mm", "8mm"], ["Webcam", "webcam"], ["SLR 90", "slr-90"], ["Slim", "slim"], ["Flip 2", "flip-2"], ["Night CCD", "night-ccd"], ["Booth", "booth"], ["Silver", "silver"], ["Teal", "teal"], ["Sleepover", "sleepover"], ["Mini POLA", "mini-pola"], ["Zoom 60", "zoom-60"], ["HK90S", "hk90s"], ["Q10", "q10"], ["HDC", "hdc"], ["P-Reel", "p-reel"], ["BLAST", "blast"], ["HALO", "halo"]];

PX.privacy = [
  ['Camera','Used by Digicam for the viewfinder, photos and video. Android asks you before the app can use it.'],
  ['Photos, videos and files','The editors and tools open the media you work on and save the results back to your phone.'],
  ['Where your work is saved','Choose the folder in Settings → Media and storage. Digicam has its own save location in Settings → Digicam.'],
  ['Location hidden in photos','Photos can carry where they were taken and which camera took them. Run Metadata Remover before posting anything you want kept private.'],
  ['Changing or removing a permission','Open your phone’s Settings → Apps → Pixonical → Permissions. You can see everything the app has been allowed and switch any of it off.']
];

PX.compat = [
  ['Photo and video editing','ok','Both editors are built in, with export.'],
  ['Image formats','ok','The converter works with JPEG, PNG and WebP.'],
  ['Audio formats','ok','The converter saves as M4A, WAV or FLAC.'],
  ['Camera controls','dev','ISO, shutter speed, zoom and flash depend on what your phone’s camera allows.'],
  ['H.265 video','dev','Encoding and playback depend on your phone and on the app you play the file in.'],
  ['Large files','dev','Long videos need more free space, time and battery. Settings has a speed or quality option.']
];
