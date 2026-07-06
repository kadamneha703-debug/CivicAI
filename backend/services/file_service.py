import os
import shutil


IMAGE_FOLDER = "uploads/images"
AUDIO_FOLDER = "uploads/audio"

os.makedirs(IMAGE_FOLDER, exist_ok=True)
os.makedirs(AUDIO_FOLDER, exist_ok=True)


def save_upload_file(file, folder, filename):

    path = os.path.join(folder, filename)

    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return path