// SPDX-License-Identifier: GPL-2.0-or-later

import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

import VolumeStep from './extension.js';
import Preferences from './prefs.js';

const key = 'volume-step';
const native = new Gio.Settings({schema_id: 'org.gnome.settings-daemon.plugins.media-keys'});
const settings = new Gio.Settings({schema_id: 'org.gnome.shell.extensions.volume-step'});
const context = GLib.MainContext.default();

function flush() {
    while (context.pending())
        context.iteration(false);
}

function equal(actual, expected) {
    if (actual !== expected)
        throw new Error(`Expected ${expected}, got ${actual}`);
}

function test(name, fn) {
    native.reset(key);
    settings.reset(key);
    flush();
    fn();
    print(`PASS: ${name}`);
}

function setStep(value) {
    settings.set_int(key, value);
    flush();
}

test('default value and schema boundaries', () => {
    equal(settings.get_int(key), 6);
    const schema = settings.settings_schema.get_key(key);
    for (const [value, valid] of [[0, false], [1, true], [20, true], [21, false]])
        equal(schema.range_check(new GLib.Variant('i', value)), valid);
});

test('apply configured step and restore the unset native default', () => {
    setStep(3);
    const extension = new VolumeStep();
    extension.enable();
    equal(native.get_int(key), 3);
    extension.disable();
    equal(native.get_int(key), 6);
    equal(native.get_user_value(key), null);
    equal(settings.get_int(key), 3);
});

test('live changes at both bounds and restore explicit native value', () => {
    native.set_int(key, 9);
    const extension = new VolumeStep();
    extension.enable();
    equal(native.get_int(key), 6);
    setStep(1);
    equal(native.get_int(key), 1);
    setStep(20);
    equal(native.get_int(key), 20);
    extension.disable();
    equal(native.get_int(key), 9);
    equal(native.get_user_value(key).deep_unpack(), 9);
});

test('preserve a different external native value on disable', () => {
    const extension = new VolumeStep();
    setStep(4);
    extension.enable();
    native.set_int(key, 12);
    extension.disable();
    equal(native.get_int(key), 12);
});

test('restore external value after subsequent preference change', () => {
    const extension = new VolumeStep();
    setStep(4);
    extension.enable();
    native.set_int(key, 11);
    setStep(8);
    equal(native.get_int(key), 8);
    extension.disable();
    equal(native.get_int(key), 11);
});

test('no native write when configured value already matches', () => {
    const extension = new VolumeStep();
    extension.enable();
    equal(native.get_user_value(key), null);
    extension.disable();
    equal(native.get_user_value(key), null);
});

test('disable disconnects settings and re-enable uses saved preference', () => {
    const extension = new VolumeStep();
    extension.enable();
    setStep(2);
    extension.disable();
    setStep(13);
    equal(native.get_int(key), 6);
    extension.enable();
    equal(native.get_int(key), 13);
    extension.disable();
    equal(native.get_int(key), 6);
});

Adw.init();

function findRow(widget) {
    if (widget instanceof Adw.SpinRow)
        return widget;
    for (let child = widget.get_first_child(); child; child = child.get_next_sibling()) {
        const row = findRow(child);
        if (row)
            return row;
    }
    return null;
}

test('native GTK preferences bind both directions and enforce bounds', () => {
    const window = new Adw.PreferencesWindow();
    new Preferences().fillPreferencesWindow(window);
    const row = findRow(window);
    if (!row)
        throw new Error('Volume increment row not found');
    equal(row.value, 6);
    equal(row.adjustment.lower, 1);
    equal(row.adjustment.upper, 20);
    equal(row.adjustment.step_increment, 1);
    row.value = 10;
    flush();
    equal(settings.get_int(key), 10);
    setStep(17);
    equal(row.value, 17);
    row.value = 25;
    flush();
    equal(row.value, 20);
    equal(settings.get_int(key), 20);
    row.value = -5;
    flush();
    equal(row.value, 1);
    equal(settings.get_int(key), 1);
    window.destroy();
});
