<p align="center">
  <img src="assets/icon.png" alt="Volume Step icon" width="192">
</p>

<h1 align="center">Volume Step</h1>

<p align="center">Configure the native GNOME volume increment from 1% to 20%.</p>

<p align="center">
  <img alt="Version 1.0.1" src="https://img.shields.io/badge/version-1.0.1-blue">
  <img alt="GNOME Shell 46 and 50" src="https://img.shields.io/badge/GNOME%20Shell-46%20%7C%2050-blue">
  <a href="LICENSE"><img alt="License GPL-2.0-or-later" src="https://img.shields.io/badge/license-GPL--2.0--or--later-green"></a>
</p>

## Preview

<p align="center">
  <img src="assets/screenshot.png" alt="Volume Step preferences in GNOME Shell" width="480">
</p>

## Compatibility

- GNOME Shell 46 (Ubuntu 24.04) and 50 (Ubuntu 26.04).
- No additional runtime dependencies.

## Installation

From the repository root:

```sh
gnome-extensions pack --force --extra-source=LICENSE .
gnome-extensions install --force volume-step@danielvedovato.it.shell-extension.zip
```

Log out and back in if GNOME Shell does not detect the new extension. Then enable it and open its preferences:

```sh
gnome-extensions enable volume-step@danielvedovato.it
gnome-extensions prefs volume-step@danielvedovato.it
```

## Usage

Set the volume increment in the extension preferences. Changes are applied immediately while the extension is enabled.

The extension uses the native `org.gnome.settings-daemon.plugins.media-keys` GSettings key `volume-step`. It does not intercept media keys or change the current volume.

Disabling the extension restores the previous native setting if it still matches the value applied by the extension. A different external value is preserved. The chosen increment is retained in the extension preferences.

## Uninstallation

```sh
gnome-extensions disable volume-step@danielvedovato.it
gnome-extensions uninstall volume-step@danielvedovato.it
```

## Testing

Run the test suite on GNOME 46 or 50 with GJS, GTK4, libadwaita, Xvfb, D-Bus and the native media-keys GSettings schema available:

```sh
./tests/run.sh
```

The tests use real Gio.Settings and GTK widgets with an in-memory settings backend and an isolated X server. Only the GNOME extension host classes are substituted. The actual GNOME Shell lifecycle and media keys must also be validated in a live session.

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages. Keep changes focused and follow the [GNOME Shell extension review guidelines](https://gjs.guide/extensions/review-guidelines/review-guidelines.html).

## License

[GPL-2.0-or-later](LICENSE).
