// SPDX-License-Identifier: GPL-2.0-or-later

import Gio from 'gi://Gio';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

const KEY = 'volume-step';
const MEDIA_KEYS_SCHEMA = 'org.gnome.settings-daemon.plugins.media-keys';

export default class VolumeStepExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._nativeSettings = new Gio.Settings({schema_id: MEDIA_KEYS_SCHEMA});
        this._lastApplied = null;
        this._previousValue = null;

        this._changedId = this._settings.connect(`changed::${KEY}`,
            () => this._apply());
        this._apply();
    }

    _apply() {
        const current = this._nativeSettings.get_int(KEY);
        const requested = this._settings.get_int(KEY);

        // A newer external change becomes the value to preserve.
        if (this._lastApplied === null || current !== this._lastApplied) {
            this._previousValue = this._nativeSettings.get_user_value(KEY);
            this._lastApplied = null;
        }

        if (current !== requested && this._nativeSettings.set_int(KEY, requested))
            this._lastApplied = requested;
    }

    disable() {
        this._settings.disconnect(this._changedId);

        if (this._lastApplied !== null &&
            this._nativeSettings.get_int(KEY) === this._lastApplied) {
            if (this._previousValue === null)
                this._nativeSettings.reset(KEY);
            else
                this._nativeSettings.set_value(KEY, this._previousValue);
        }

        this._changedId = null;
        this._lastApplied = null;
        this._previousValue = null;
        this._nativeSettings = null;
        this._settings = null;
    }
}
