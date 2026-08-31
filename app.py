from flask import Flask, render_template, send_from_directory

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/flowers")
def flowers():
    return render_template("flowers.html")


@app.route("/petal1")
def petal1():
    return render_template("petal1.html")


@app.route("/petal2")
def petal2():
    return render_template("petal2.html")


@app.route("/petal3")
def petal3():
    return render_template("petal3.html")


@app.route("/petal4")
def petal4():
    return render_template("petal4.html")


@app.route("/petal5")
def petal5():
    return render_template("petal5.html")


@app.route("/petal6")
def petal6():
    return render_template("petal6.html")


@app.route("/petal7")
def petal7():
    return render_template("petal7.html")


@app.route("/petal8")
def petal8():
    return render_template("petal8.html")


@app.route("/finale")
def finale():
    return render_template("finale.html")


# =========================================================
# GIFT DOWNLOAD SYSTEM
# =========================================================

@app.route("/download/<filename>")
def download_gift(filename):
    return send_from_directory(
        "static/gifts",
        filename,
        as_attachment=True
    )


if __name__ == "__main__":
    app.run(debug=True)
