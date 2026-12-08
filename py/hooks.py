import logging
import os
from pathlib import Path

log = logging.getLogger('mkdocs')


def on_files(files, *, config, **kwargs):
    assets_root = os.environ.get('MKDOCS_ASSETS_ROOT') or config.get('extra', {}).get('assets_root')
    if not assets_root:
        return files
    assets_path = Path(assets_root).expanduser().resolve()
    if not assets_path.exists():
        log.warning(f"assets_root '{assets_root}' not found, skipping external assets")
        return files
    from mkdocs.structure.files import File
    count = 0
    for asset in assets_path.rglob('*'):
        if asset.is_file():
            rel = str(asset.relative_to(assets_path))
            files.append(File(rel, str(assets_path), config['site_dir'], config['use_directory_urls']))
            count += 1
    log.info(f"Loaded {count} external assets from {assets_path}")
    return files