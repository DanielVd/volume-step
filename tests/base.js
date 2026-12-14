// SPDX-License-Identifier: GPL-2.0-or-later

import Gio from 'gi://Gio';

export class Extension {
    getSettings() {
        return new Gio.Settings({schema_id: 'org.gnome.shell.extensions.volume-step'});
    }
}

export const ExtensionPreferences = Extension;
