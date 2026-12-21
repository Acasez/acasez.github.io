import argparse
from pathlib import Path

from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Crop card images to a chosen height without changing the originals."
    )
    parser.add_argument(
        "--height",
        type=int,
        required=True,
        help="Output height in pixels, measured from the top of each image.",
    )
    parser.add_argument(
        "--input",
        type=Path,
        required=True,
        help="Folder containing the original card PNGs, not previously cropped copies.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("public/images/MyHeroSnap-cropped"),
        help="Folder where cropped copies will be written.",
    )
    args = parser.parse_args()

    if args.height <= 0:
        parser.error("--height must be greater than zero")

    files = sorted(args.input.glob("CustomCard-*.png"))
    if not files:
        parser.error(f"No CustomCard-*.png files found in {args.input}")

    args.output.mkdir(parents=True, exist_ok=True)
    for path in files:
        with Image.open(path) as image:
            crop_height = min(args.height, image.height)
            image.crop((0, 0, image.width, crop_height)).save(args.output / path.name)

    print(f"Cropped {len(files)} card images into {args.output}")


if __name__ == "__main__":
    main()

""" cd portfolio-v2 """
""" python scripts\crop_card_images.py --input "public/images/MyHeroSnap" --height 1200 """