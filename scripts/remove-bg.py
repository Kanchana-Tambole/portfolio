"""Remove background from about photo to eliminate other people."""
import sys

try:
    from rembg import remove
    from PIL import Image
except ImportError:
    print("Installing rembg...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "rembg[cpu]", "pillow", "-q"])
    from rembg import remove
    from PIL import Image

input_path = "public/about-photo.png"
output_path = "public/about-photo.png"

with open(input_path, "rb") as f:
    input_data = f.read()

output_data = remove(input_data, bgcolor=(24, 24, 24, 255))

with open(output_path, "wb") as f:
    f.write(output_data)

print("Background removed successfully.")
