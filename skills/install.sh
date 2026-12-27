#!/usr/bin/env bash
# Link every skill in this folder into the personal Claude Code skills folder,
# so it loads in any checkout.
#
# Usage: skills/install.sh [--uninstall]
#
# Each skill is linked, not copied: edits here take effect at once. An existing
# entry that is not a link to this repo is left alone and reported.

set -eu

src="$(cd "$(dirname "$0")" && pwd)"
dest="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
mode="${1:-install}"

mkdir -p "$dest"

for dir in "$src"/*/; do
    [ -f "$dir/SKILL.md" ] || continue
    name="$(basename "$dir")"
    target="$dest/$name"
    link="${dir%/}"

    if [ "$mode" = "--uninstall" ]; then
        if [ -L "$target" ] && [ "$(readlink "$target")" = "$link" ]; then
            rm "$target"
            echo "removed $target"
        else
            echo "skipped $target (not a link to this repo)"
        fi
        continue
    fi

    if [ -L "$target" ] && [ "$(readlink "$target")" = "$link" ]; then
        echo "ok      $target"
    elif [ -e "$target" ] || [ -L "$target" ]; then
        echo "skipped $target (exists and is not a link to this repo)"
    else
        ln -s "$link" "$target"
        echo "linked  $target -> $link"
    fi
done
