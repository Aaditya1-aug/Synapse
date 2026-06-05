import face_recognition

def extract_encoding(image):
    if image is None:
        return None

    rgb = image[:, :, ::-1]
    locations = face_recognition.face_locations(rgb)

    # SIGNUP SHOULD BE FORGIVING
    if len(locations) == 0:
        return None

    encodings = face_recognition.face_encodings(rgb, locations)
    if not encodings:
        return None

    return encodings[0]
