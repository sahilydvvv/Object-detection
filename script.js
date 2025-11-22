const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;

        video.onloadeddata = () => {
            video.play();
            startModel();
        };
    });

function startModel() {
    cocoSsd.load({ base: "mobilenet_v2" }).then(model => {
        console.log("COCO-SSD model loaded!");
        detectFrame(model);
    });
}

function detectFrame(model) {
    model.detect(video).then(pred => {
        drawBoxes(pred);
        requestAnimationFrame(() => detectFrame(model));
    });
}

function drawBoxes(predictions) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "lime";
    ctx.fillStyle = "lime";
    ctx.font = "18px Arial";
    ctx.lineWidth = 2;

    predictions.forEach(p => {
        const [x, y, w, h] = p.bbox;

        ctx.strokeRect(x, y, w, h);
        ctx.fillText(`${p.class} (${Math.round(p.score * 100)}%)`, x, y - 5);
    });
}
