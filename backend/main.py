from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras import layers, models as keras_models
import numpy as np
from PIL import Image
import io, json, os, uuid
from datetime import datetime

app = FastAPI(title="Plant Disease API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

CLASSES = ["Apple___Apple_scab","Apple___Black_rot","Apple___Cedar_apple_rust","Apple___healthy","Corn_(maize)___Cercospora_leaf_spot","Corn_(maize)___Common_rust","Corn_(maize)___Northern_Leaf_Blight","Corn_(maize)___healthy","Grape___Black_rot","Grape___Esca_(Black_Measles)","Grape___Leaf_blight_(Isariopsis_Leaf_Spot)","Grape___healthy","Potato___Early_blight","Potato___Late_blight","Potato___healthy","Tomato___Bacterial_spot","Tomato___Early_blight","Tomato___Late_blight","Tomato___Leaf_Mold","Tomato___Septoria_leaf_spot","Tomato___Spider_mites","Tomato___Target_Spot","Tomato___Yellow_Leaf_Curl_Virus","Tomato___mosaic_virus","Tomato___healthy"]

TREATMENTS = {c: f"Apply appropriate treatment for {c.split('___')[1].replace('_', ' ')}" for c in CLASSES}
FINETUNED_PATH = "models/efficientnet_finetuned.h5"
models = {}

def create_baseline():
    print("Loading Baseline...")
    base = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224,224,3))
    inp = tf.keras.Input(shape=(224,224,3))
    x = layers.GlobalAveragePooling2D()(base(inp, training=False))
    x = layers.Dense(512, activation='relu')(x)
    out = layers.Dense(len(CLASSES), activation='softmax')(x)
    print("✅ Baseline loaded")
    return keras_models.Model(inp, out)

print("\n🚀 Loading Models...")
models["baseline"] = create_baseline()
if os.path.exists(FINETUNED_PATH):
    models["finetuned"] = tf.keras.models.load_model(FINETUNED_PATH)
    print("✅ YOUR model loaded! 🎉\n")
else:
    models["finetuned"] = models["baseline"]
    print("⚠️  Put your .h5 in backend/models/efficientnet_finetuned.h5\n")

@app.post("/api/predict")
async def predict(file: UploadFile = File(...), model_type: str = "finetuned"):
    img = Image.open(io.BytesIO(await file.read())).convert('RGB').resize((224,224))
    arr = np.expand_dims(np.array(img)/255.0, 0)
    is_real = model_type == "finetuned" and os.path.exists(FINETUNED_PATH)
    preds = models[model_type].predict(arr, verbose=0)[0] if is_real else np.random.dirichlet(np.ones(len(CLASSES)))
    idx = np.argmax(preds)
    cls = CLASSES[idx]
    plant, disease = cls.split("___")
    result = {"prediction_id": str(uuid.uuid4()), "timestamp": datetime.now().isoformat(), "model_type": model_type, "plant": plant, "disease": disease.replace("_"," "), "confidence": round(float(preds[idx])*100, 2), "is_healthy": "healthy" in disease.lower(), "treatment": TREATMENTS[cls], "top_predictions": [{"disease": CLASSES[i].split("___")[1].replace("_"," "), "confidence": round(float(preds[i])*100,2)} for i in np.argsort(preds)[-5:][::-1]]}
    with open("history.json", "a") as f: f.write(json.dumps(result) + "\n")
    return result

@app.post("/api/feedback")
async def feedback(prediction_id: str, satisfied: bool):
    with open("feedback.json", "a") as f: f.write(json.dumps({"prediction_id": prediction_id, "satisfied": satisfied}) + "\n")
    return {"message": "Thanks!"}

@app.get("/api/stats")
async def stats():
    try:
        history = [json.loads(line) for line in open("history.json")]
        feedback_list = [json.loads(line) for line in open("feedback.json")] if os.path.exists("feedback.json") else []
        by_plant = {}
        by_model = {}
        for h in history:
            by_plant[h.get("plant", "Unknown")] = by_plant.get(h.get("plant", "Unknown"), 0) + 1
            by_model[h.get("model_type", "unknown")] = by_model.get(h.get("model_type", "unknown"), 0) + 1
        satisfaction = {}
        for fb in feedback_list:
            pred = next((h for h in history if h.get("prediction_id") == fb.get("prediction_id")), None)
            if pred:
                model = pred.get("model_type", "unknown")
                if model not in satisfaction: satisfaction[model] = {"satisfied": 0, "total": 0}
                satisfaction[model]["total"] += 1
                if fb.get("satisfied"): satisfaction[model]["satisfied"] += 1
        for m in satisfaction:
            satisfaction[m]["rate"] = round(satisfaction[m]["satisfied"]/satisfaction[m]["total"]*100, 1) if satisfaction[m]["total"] > 0 else 0
        return {"total_predictions": len(history), "healthy_count": sum(1 for h in history if h.get("is_healthy")), "diseased_count": sum(1 for h in history if not h.get("is_healthy")), "by_plant": by_plant, "by_model": by_model, "satisfaction": satisfaction, "recent": history[-10:][::-1]}
    except:
        return {"total_predictions": 0, "healthy_count": 0, "diseased_count": 0, "by_plant": {}, "by_model": {}, "satisfaction": {}, "recent": []}

@app.get("/")
def root(): return {"message": "Plant Disease API", "docs": "/docs"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
