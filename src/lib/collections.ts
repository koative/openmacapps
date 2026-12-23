/** Starter kits. The order of `apps` is the order on the page; each sentence says why the app is in this kit. */
export const collections: {
  id: string;
  name: string;
  description: string;
  intro: string;
  apps: Record<string, string>;
}[] = [
  {
    id: 'everyday',
    name: 'Everyday essentials',
    description: 'Small upgrades. A better Mac.',
    intro:
      'Small apps for things you do all day: arranging windows, finding something you copied, sending a file to a phone that isn’t an iPhone. Most of them live in the menu bar.',
    apps: {
      rectangle:
        'Press a shortcut or drag to an edge, and the window takes its half, quarter or third.',
      maccy:
        'Keeps what you copied, so the link from ten minutes ago is a few letters away.',
      localsend:
        'Sends files to Android phones and Windows PCs, which AirDrop can’t reach.',
      alttab:
        'Switches between windows instead of apps, so two documents are two choices.',
      thaw: 'Tucks menu bar icons away until you need them. Handy once you add the rest of this kit.',
      stats:
        'Puts processor, memory and network readings in the menu bar, for when the Mac feels slow.',
      itsycal:
        'A small month view with your events, one click away in the menu bar.',
      iina: 'Plays your videos in a window that follows Mac conventions, trackpad gestures included.',
    },
  },
  {
    id: 'focus',
    name: 'Space to focus',
    description: 'Think, write, and keep your place.',
    intro:
      'Pick one place for notes, Joplin or FSNotes, and one editor for longer writing. The rest plan the day, show where it went, and keep the screen on while you read.',
    apps: {
      joplin:
        'Notebooks, to-dos and attachments in one place, with encrypted sync to a service you choose.',
      fsnotes:
        'Keeps every note as a plain file in your own folders, so any other editor can open it.',
      zettlr:
        'For papers and long texts: citations from Zotero, then export with a Word or LaTeX template.',
      markedit:
        'TextEdit for Markdown. It opens the file, colors the markup and stays out of the way.',
      coteditor:
        'Quick enough for a one-line fix, with an outline and split view for longer files.',
      'super-productivity':
        'Lays your tasks out on a timeline for the day, with Pomodoro sessions and break reminders.',
      activitywatch:
        'Shows which apps and windows the hours went to, and keeps that record on your Mac.',
      keepingyouawake:
        'One click stops the Mac from going to sleep while you read or present.',
    },
  },
  {
    id: 'developer',
    name: 'The developer desk',
    description: 'From the first idea to the next release.',
    intro:
      'A terminal, two editors and a tool for each job around them: requests, databases, Git history, containers and virtual machines. Zed and VSCodium do the same work, so keep the one you like.',
    apps: {
      ghostty:
        'A terminal drawn on the GPU, with real Mac tabs and splits and one plain settings file.',
      zed: 'Git, a debugger and editing over SSH are built in, so there is little to install first.',
      vscodium:
        'The VS Code editor without Microsoft’s telemetry setup and proprietary license.',
      bruno:
        'Saves API requests as text files next to your code, so changes show up in pull requests.',
      'sequel-ace':
        'A Mac window onto a MySQL or MariaDB database, through an SSH tunnel if you need one.',
      dbeaver:
        'For the other databases. More than 100 drivers come with it, and it draws the schema.',
      gitup:
        'Shows the history as a live map and undoes almost any Git operation with Command-Z.',
      'podman-desktop':
        'Builds and runs containers from a window, and offers to set up the engine for you.',
      utm: 'Runs Linux, Windows or another macOS when you need to test somewhere else.',
    },
  },
  {
    id: 'creative',
    name: 'Make something',
    description: 'Capture, cut, draw, and compose.',
    intro:
      'From a screen recording to a finished score. Capture with Cap or OBS Studio, cut in LosslessCut or Shotcut, then let HandBrake make a copy for the device it will play on.',
    apps: {
      cap: 'Records your screen and camera, then lets you share a link or polish the video first.',
      krita:
        'Painting and comics, with more than 100 brushes and stabilizers for shaky lines.',
      audacity:
        'Records a voice or an instrument, and has the tracks and effects to clean it up.',
      'obs-studio':
        'Mixes windows, cameras and sound into scenes, for a recording or a live stream.',
      losslesscut:
        'Pulls the good parts out of a long recording in seconds, without re-encoding it.',
      shotcut:
        'A full timeline for the real edit, with mixed formats in one project and no import step.',
      handbrake:
        'Turns a finished video into a copy that suits a phone, a TV or the web.',
      gifski:
        'Makes GIFs with smooth gradients, for bug reports and release notes.',
      musescore:
        'Write sheet music, hear it played back, and print the page you see.',
    },
  },
  {
    id: 'design',
    name: 'The design studio',
    description: 'Draw, lay out, and build in 3D.',
    intro:
      'Flat work first, then depth. Inkscape draws shapes, GIMP handles photos and Scribus lays out pages for print. Blender is for things to look at, FreeCAD for parts with exact dimensions.',
    apps: {
      openpencil:
        'Opens and saves Figma files on your Mac, components and auto layout included.',
      inkscape:
        'For logos, icons and diagrams that have to stay sharp at any size.',
      gimp: 'Retouches photos and combines them in layers.',
      pika: 'Picks colors from anywhere on screen and shows the contrast between them.',
      scribus:
        'Lays out brochures and magazines, then exports a PDF a print shop can take.',
      drawio:
        'Flowcharts and diagrams as files on your Mac, without an account.',
      blender:
        'Models, animates and renders in one program, with a video editor thrown in.',
      'material-maker':
        'Builds surfaces from nodes, then lets you paint them onto a 3D model.',
      freecad:
        'Change one dimension later and the whole part rebuilds around it.',
    },
  },
  {
    id: 'local-ai',
    name: 'AI on your own Mac',
    description: 'Models that run where your files are.',
    intro:
      'Everything here can run on your Mac, though some of these apps also connect to a cloud model if you add a key. Start with Jan or Ollama and a small model: the larger the model, the more memory it needs.',
    apps: {
      ollama:
        'Runs the models that other apps connect to, and has a chat window of its own.',
      jan: 'A simple start: pick a model, download it and chat, all in one window.',
      anythingllm:
        'Answers questions about your own PDFs and documents, and cites where it looked.',
      osaurus:
        'For agents: their memory, tools and working folders stay on your machine.',
      omlx: 'Keeps processed prompts on disk, which helps coding agents that resend the same context.',
      unsloth:
        'The next step after chatting: it fine-tunes models too. Still in beta.',
      'mochi-diffusion':
        'Makes images from a prompt, with no connection needed once a model is downloaded.',
      'yue2-studio':
        'Writes a whole song from a description. The Mac build is still experimental.',
      digup:
        'Finds a photo, a page or a podcast minute from a description of what is in it.',
      'writing-tools':
        'Proofreads or rewrites selected text in any app, with a local model if you like.',
    },
  },
  {
    id: 'privacy',
    name: 'Keep it private',
    description: 'Passwords, files, messages, and the web.',
    intro:
      'No single app makes a Mac private. These cover separate gaps: passwords, cloud folders, the web, messages, and the connections apps make on their own. KeePassXC and LuLu are good first steps.',
    apps: {
      keepassxc:
        'Your passwords in one encrypted file that you keep, wherever you choose to keep it.',
      cryptomator:
        'Encrypts files before Dropbox, Google Drive or OneDrive gets to see them.',
      lulu: 'Asks before a program connects out, so you see what calls home.',
      brave:
        'Blocks ads and trackers on every page, with no extension to set up.',
      signal:
        'Encrypted messages and calls on the Mac, linked to the Signal app on your phone.',
      'simplex-chat':
        'Messages people you invite by link, with no phone number or username.',
      onionshare:
        'Sends files straight from your Mac over Tor, with no cloud service in between.',
      notesnook:
        'Encrypts notes before they sync, so the server can’t read them.',
      freetube: 'YouTube without a Google account, ads or tracking cookies.',
      secretive:
        'Makes SSH keys in the Secure Enclave, where nobody can copy them out.',
    },
  },
  {
    id: 'notch',
    name: 'Put the notch to work',
    description: 'Music, files, scripts, and live scores up top.',
    intro:
      'Boring Notch, Atoll, DynamicNotch and MewNotch each take over the whole notch, so try them one at a time. The others are there for one job. Some of these apps aren’t notarized by Apple, and macOS asks you to allow those on first launch.',
    apps: {
      'boring-notch':
        'Music controls, your calendar, a file shelf and a mirror, all on hover.',
      atoll:
        'Adds system stats, timers and clipboard history to the usual music controls.',
      dynamicnotch:
        'Borrows the iPhone’s Dynamic Island, with live panels for downloads and timers.',
      mewnotch:
        'Moves the volume and brightness display into the notch and can hide the stock one.',
      notchdrop:
        'A shelf for files: drop them on the notch now, pick them up in another app later.',
      textream:
        'A teleprompter at the top of the screen that follows your voice as you read.',
      lyrimuse:
        'Lyrics word by word in a capsule under the notch, for the song that’s playing.',
      codeisland:
        'Shows what your coding agents are doing and lets you answer their requests.',
      menuscores: 'Pins a live game to the notch, from more than 60 leagues.',
      hidenotch:
        'For the opposite wish: it paints the menu bar black so the notch blends in.',
    },
  },
  {
    id: 'games',
    name: 'Game night',
    description: 'PC stores, old consoles, and Minecraft.',
    intro:
      'Heroic and Highball handle PC games, and Moonlight streams the ones that stay on a PC. The emulators come without games: you need copies made from discs you own, and PCSX2 also needs the BIOS of your own console.',
    apps: {
      heroic: 'Your Epic, GOG and Amazon games in one library.',
      moonlight:
        'Plays the games on your PC from another room, with HDR and gamepad support.',
      'prism-launcher':
        'Keeps each Minecraft setup apart, so a modded pack never touches your plain game.',
      highball:
        'Prepares a Windows environment for games and tells you which titles run. Still in beta.',
      osu: 'A rhythm game whose songs are mapped by its own players.',
      runelite:
        'A client for Old School RuneScape with GPU rendering, timers and a loot tracker.',
      dolphin: 'GameCube and Wii games, in HD if your Mac keeps up.',
      pcsx2:
        'PlayStation 2 games above their original resolution, most of them at full speed.',
      ppsspp:
        'PSP games with sharper graphics, save states and no BIOS file to find.',
      'dosbox-staging':
        'DOS games with period sound and a CRT look, and little to set up.',
    },
  },
  {
    id: 'music-movies',
    name: 'Music and movies',
    description: 'Play it, tag it, and hear it properly.',
    intro:
      'IINA for files on your Mac, VLC for discs and odd formats, Kodi for the TV across the room. Museeks plays the music you own, while Spotube and Nuclear find songs through plugins, so what you can hear depends on the plugin.',
    apps: {
      iina: 'The player to try first: trackpad gestures, Picture in Picture and plugins for subtitles.',
      vlc: 'Opens discs, network streams and odd formats without a codec pack.',
      kodi: 'Turns the Mac by the TV into a library you browse from the couch.',
      spotube:
        'Streams through plugins and plays the music files on your Mac beside them.',
      nuclear:
        'Finds a song through its plugins and lets you switch source when one is wrong.',
      museeks:
        'A plain player for the music files you own, with playlists and a queue.',
      'musicbrainz-picard':
        'Names and tags a messy music folder, even files with no tags at all.',
      losslessswitcher:
        'Matches your output device to the sample rate of each Apple Music track.',
      iptvnator:
        'Plays the IPTV playlists you already have, with a guide. It supplies no channels.',
    },
  },
  {
    id: 'reading',
    name: 'The reading corner',
    description: 'Books, papers, comics, and the news.',
    intro:
      'Calibre looks after the library and Readest is where you read it. Add Zotero if you cite what you read, and NetNewsWire or Folo for what comes out every day.',
    apps: {
      readest:
        'Opens most ebook formats and keeps highlights and notes with each book.',
      calibre:
        'Organizes the whole library and converts books for the reader you own.',
      zotero:
        'Saves a source with one click while you browse, then writes the citation.',
      netnewswire:
        'Follows blogs and news sites, synced through iCloud or a feed service.',
      folo: 'Puts newsletters, podcasts and videos in the same timeline as your feeds.',
      'platen-reader':
        'Double-click a book and it opens where you stopped, with no library to manage.',
      'thorium-reader':
        'Reads DAISY accessible books, and signs in to library lending catalogs.',
      yacreader:
        'For comics: double pages, covers and a catalog that knows how far you got.',
      skim: 'For papers: highlights, notes and a side panel that lists all of them.',
      pdfcraft:
        'Splits, merges and rearranges PDF pages, and searches them as you type.',
    },
  },
  {
    id: 'dictation',
    name: 'Say it, don’t type it',
    description: 'Dictation, transcripts, and meeting notes.',
    intro:
      'Start with one dictation app, since several would compete for your shortcuts. Buzz handles recordings you already have, and Meetily and Yogurt write up calls. Most of these recognize speech on your Mac. TypeWhisper and Mimi can also send it to a cloud service you set up.',
    apps: {
      handy:
        'Hold a key, talk, let go. It is free, works on your Mac and is a good place to start.',
      voiceink:
        'Changes its settings with the app in front. The ready-made app is a 7-day trial, then paid.',
      typewhisper:
        'Rewrites or translates what you said, depending on the app you are in.',
      macparakeet:
        'Dictation, audio files and meetings in one app, for Apple silicon Macs.',
      betterwispr:
        'Follows commands like “new line” and takes a list of your names and jargon.',
      yap: 'A shortcut, a live preview and a searchable history. It needs macOS 26.',
      buzz: 'Turns recordings and YouTube links into text or subtitles.',
      meetily:
        'Transcribes meetings as they happen, then sums them up with a model you choose.',
      yogurt:
        'Names the speakers in Zoom, Teams and Meet, with no bot in the call and no account.',
      mimi: 'Puts live translated subtitles over whatever your Mac is playing.',
    },
  },
];

/** Home posters: editorial headlines over each app's real screenshot. A byline discloses our own apps. */
export const spotlights: {
  slug: string;
  headline: string;
  byline?: string;
}[] = [
  { slug: 'iina', headline: 'Press play. Enjoy everything.' },
  {
    slug: 'cap',
    headline: 'Record it, polish it, share it.',
  },
  {
    slug: 'rectangle',
    headline: 'Less arranging. More doing.',
  },
  {
    slug: 'maccy',
    headline: 'Everything you copied, one keystroke away.',
  },
  { slug: 'markedit', headline: 'Markdown, the Mac way.' },
  {
    slug: 'bruno',
    headline: 'API collections that live with your code.',
  },
  {
    slug: 'bucketdeck',
    headline: 'Your S3 buckets, at home on your Mac.',
    byline: 'By koative, the makers of OpenMacApps',
  },
];

/** URL segment for a category name, e.g. "Privacy & security" → "privacy-security". */
export const categorySlug = (category: string) =>
  category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** One Homebrew command for casks; third-party taps (owner/tap/token) are trusted first. */
export const brewCommand = (casks: string[]) => {
  const taps = [
    ...new Set(
      casks.flatMap((cask) =>
        cask.includes('/') ? [cask.split('/').slice(0, 2).join('/')] : [],
      ),
    ),
  ];
  return [
    ...taps.map((tap) => `brew trust ${tap}`),
    `brew install --cask ${casks.join(' ')}`,
  ].join(' && ');
};

/**
 * The command as shown, one step per line: words, with the space between them at odd places.
 * The copied text stays on one line, since terminals warn about pasted line breaks.
 */
export const commandParts = (command: string) =>
  command.replaceAll(' && ', ' &&\n').split(/(\s+)/);

/** What the `brew trust` lines are for, with a link to read each tap before trusting it. */
export const trustNote = (command: string) => {
  const taps = [...command.matchAll(/brew trust ([\w.-]+)\/([\w.-]+)/g)].map(
    ([, owner, tap]) =>
      `<a href="https://github.com/${owner}/homebrew-${tap}">${owner}/${tap}</a>`,
  );
  if (!taps.length) return '';
  return taps.length === 1
    ? `The first line trusts ${taps[0]}, a Homebrew source outside the official one.`
    : `The first ${taps.length} lines trust Homebrew sources outside the official one: ${taps.join(', ')}.`;
};

export const archLabels = {
  both: 'Apple silicon and Intel',
  'apple-silicon': 'Apple silicon only',
  intel: 'Intel only',
} as const;

/** Sortable number for a macOS version string: "10.15" → 1015, "14" → 1400. */
export const macosRank = (version: string) => {
  const [major, minor = 0] = version.split('.').map(Number);
  return major * 100 + minor;
};

/** Short license text for lockups and the info strip; restricted terms always read "Source available". */
export const licenseLabel = (app: {
  license: string;
  sourceAvailability: string;
  maintenance?: string;
}) => {
  if (app.maintenance === 'unmaintained') return 'Unmaintained';
  return app.sourceAvailability === 'source-available'
    ? 'Source available'
    : app.license.replaceAll('-only', '').replaceAll('-or-later', '+');
};
