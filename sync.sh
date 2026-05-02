#!/bin/bash
# Sync SFTH source to Google Drive (excludes node_modules, build artifacts).
# Run from ~/dev/SFTH after meaningful changes.

DRIVE="/Users/sabadanelia/Library/CloudStorage/GoogleDrive-steadcontact29@gmail.com/My Drive/Claude Brain/projects/Website_Building/game-dev-client-websites/SFTH"

rsync -av --delete \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude 'out' \
  --exclude '.DS_Store' \
  ./ "$DRIVE/"

echo "Synced to Drive: $DRIVE"
