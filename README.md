# Volume Step

A minimal GNOME Shell extension for configuring the native volume increment from 1% to 20%.

## Compatibility

- GNOME Shell 46 (Ubuntu 24.04).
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

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages. Keep changes focused and follow the [GNOME Shell extension review guidelines](https://gjs.guide/extensions/review-guidelines/review-guidelines.html).

## License

[GPL-2.0-or-later](LICENSE).
