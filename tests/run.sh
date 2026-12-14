#!/bin/sh
# SPDX-License-Identifier: GPL-2.0-or-later
set -eu

cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Substitute only GNOME's host classes; use the actual GJS, Gio and GTK libraries.
sed "s|resource:///org/gnome/shell/extensions/extension.js|./base.js|" extension.js > "$tmp/extension.js"
sed "s|resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js|./base.js|" prefs.js > "$tmp/prefs.js"
cp tests/base.js tests/volume-step.test.js "$tmp/"
cp schemas/*.gschema.xml "$tmp/"
glib-compile-schemas --strict "$tmp"
mkdir -m 700 "$tmp/runtime"
XDG_RUNTIME_DIR="$tmp/runtime" GSETTINGS_BACKEND=memory GSETTINGS_SCHEMA_DIR="$tmp" \
    GIO_USE_VFS=local GDK_BACKEND=x11 GSK_RENDERER=cairo GTK_A11Y=none \
    xvfb-run -a dbus-run-session -- gjs -m "$tmp/volume-step.test.js"
