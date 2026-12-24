<div align="center">
  <img src="assets/icon.png" width="112" alt="Twitch Drops Farmer logo">

  <h1>Twitch Drops Farmer</h1>

  <p><strong>Farm and claim Twitch Drops from your Windows desktop.</strong></p>

  <p>
    <a href="https://github.com/lokalizator-repo/TwitchDropsFarmer/releases/latest"><img src="https://img.shields.io/github/v/release/lokalizator-repo/TwitchDropsFarmer?style=flat-square&color=a78bfa&label=version" alt="Latest version"></a>
    <a href="https://github.com/lokalizator-repo/TwitchDropsFarmer/releases"><img src="https://img.shields.io/badge/platform-Windows%20x64-a78bfa?style=flat-square" alt="Platform: Windows x64"></a>
    <a href="package.json"><img src="https://img.shields.io/badge/license-ISC-a78bfa?style=flat-square" alt="License: ISC"></a>
  </p>

  <p><a href="https://github.com/lokalizator-repo/TwitchDropsFarmer/releases/latest">Download the latest version for Windows</a> · <a href="https://github.com/lokalizator-repo/TwitchDropsFarmer/releases">All releases</a></p>
</div>

Choose the games you want drops for, set their priority, and let the app find a stream and track progress in the background.

## Getting started

1. Download `TwitchDropsFarmer_vX.Y.Z.exe` from the [latest release](https://github.com/lokalizator-repo/TwitchDropsFarmer/releases/latest) and run it. It's a single portable file, so there's no installer.
2. Click **Login** and enter your Twitch email or username in the Twitch window. Use your password and complete any verification requested by Twitch. Google sign-in and passkeys are unavailable in this window.
3. Choose **Priority** to farm games from your priority list, or **Global** to farm available campaigns.
4. Click **Start Farm**. Progress and stream activity appear in the Control Hub.

You can set game priorities and exclude games in Settings. Windows startup, launching to the tray, and starting farming on launch are optional.

Settings and your Twitch login are kept in `%APPDATA%\twitch-drop-farmer`, so a new version picks up where the old one left off. The app tells you when a newer release is out.

## Features

**Farming**

- Finds live channels with drops enabled and switches streams when a stream ends or stops giving progress.
- Gives preferred games priority, but finishes a reward that is well under way before switching, unless the other campaign would run out of time.
- Warns when a campaign can no longer be completed before it ends, and skips campaigns where no reward fits in the time left.
- Picks farming up again by itself after the app is closed, updated or restarted.
- Automatically claims completed drops when auto-claim is enabled.
- Lets you skip a streamer without changing the target game, and exclude games or campaigns.

**Tracking**

- Shows the reward being farmed and when it will be ready, in the window, on the taskbar button and in the tray tooltip.
- Control Hub statistics: time farmed today and this week, a 7-day chart, and recent rewards.
- Inventory of claimed rewards, filterable by game, with new rewards marked.
- Can show the current game, channel, and drop progress on Discord.

**Light on your PC**

- The stream plays muted at the lowest quality in a hidden window.
- Animations run at a fixed 60 fps and stop when the window is hidden, so the app stays light in the tray.

## Screenshots

### Control Hub

The active stream, progress toward the next reward, and weekly farming stats.

![Control Hub showing an active Path of Exile 2 stream and drop progress](docs/screenshots/v1.4.1/control-hub.png)

### Campaigns

Available campaigns and their rewards.

![Active campaigns sorted by end time](docs/screenshots/v1.4.1/campaigns.png)

Open a campaign to see its rewards and watch time requirements, start farming, or set a priority.

![Path of Exile 2 campaign with its reward details open](docs/screenshots/v1.4.1/preview.png)

### Inventory

Drop progress and claimed items.

![Inventory](docs/screenshots/v1.4.1/inventory.png)

### Settings

Game priorities, exclusions, startup options, and notifications.

![Settings](docs/screenshots/v1.4.1/settings.png)

## Running from source

You'll need Node.js and npm. The app uses Electron 45.

```sh
git clone https://github.com/lokalizator-repo/TwitchDropsFarmer.git
cd TwitchDropsFarmer
npm install
npm start
```

To build the portable Windows executable:

```sh
npm run dist
```

The build is saved to `dist/TwitchDropsFarmer_v<version>.exe`, with the version taken from `package.json`.

To run the tests and the linter:

```sh
npm test
npm run lint
```

## License

ISC, as declared in [package.json](package.json).
