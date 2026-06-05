import base64
import numpy as np
import cv2
import face_recognition


def base64_to_image(base64_string):
    try:
        header, encoded = base64_string.split(",", 1)
        image_bytes = base64.b64decode(encoded)

        np_arr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        if image is None:
            return None

        # Ensure RGB & uint8
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        image = image.astype("uint8")

        return image
    except Exception as e:
        print("IMAGE CONVERSION ERROR:", e)
        return None


def extract_encoding(image):
    try:
        if image is None:
            print("DEBUG → image is None inside extract_encoding")
            return None

        # Ensure correct shape
        if len(image.shape) != 3 or image.shape[2] != 3:
            print("DEBUG → Invalid image shape:", image.shape)
            return None

        locations = face_recognition.face_locations(
            image,
            model="hog"
        )

        print("DEBUG → face locations found:", len(locations))

        if len(locations) == 0:
            return None

        encodings = face_recognition.face_encodings(
            image,
            locations,
            num_jitters=3
        )

        print("DEBUG → encodings found:", len(encodings))

        if len(encodings) == 0:
            return None

        return encodings[0].tolist()

    except Exception as e:
        print("FACE ENCODING ERROR:", e)
        return None
