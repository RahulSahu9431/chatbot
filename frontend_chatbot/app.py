from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import sys, os

sys.path.append(os.path.abspath(".."))

from chatbot.chatbot import get_response

app = Flask(__name__)
CORS(app)


@app.get("/")
def home():
    return render_template("index.html")


@app.post("/ask")
def ask():
    data = request.get_json()
    message = data.get("message", "")

    # FIXED: Now matches chatbot.get_response(message)
    reply = get_response(message)

    return jsonify({"reply": reply})


if __name__ == "__main__":
  app.run(debug=True, host="0.0.0.0", port=5000)



