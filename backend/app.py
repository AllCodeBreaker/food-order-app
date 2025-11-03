from flask import Flask

app = Flask(__name__)

@app.get("/")
def hello():
    return "Basic Flask Setup" 

if __name__ == "__main__":
    app.run(debug=True)
