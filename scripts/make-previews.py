"""Resize shots/<kit>-top.png (from check.py) to the 960x600 landing-card previews in public/previews/.
Usage: python3 scripts/make-previews.py lcars materia warcraftcn snes   (needs: pip install pillow)"""
import sys, os
from PIL import Image
root = os.path.join(os.path.dirname(__file__), '..')
for k in sys.argv[1:]:
    Image.open(f'{root}/shots/{k}-top.png').convert('RGB').resize((960, 600)).save(f'{root}/public/previews/{k}.png')
    print('wrote public/previews/%s.png' % k)
