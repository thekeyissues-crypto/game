const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function draw() {
    const shape = document.getElementById('shapeSelect').value;
    const v1 = parseInt(document.getElementById('val1').value);
    const v2 = parseInt(document.getElementById('val2').value);
    
    // עדכון תצוגת מספרים
    document.getElementById('display1').innerText = v1;
    document.getElementById('display2').innerText = v2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#4CAF50';
    ctx.strokeStyle = '#2E7D32';
    ctx.lineWidth = 3;

    let area = 0;

    if (shape === 'rectangle') {
        ctx.fillRect(50, 50, v1, v2);
        ctx.strokeRect(50, 50, v1, v2);
        area = v1 * v2;
        document.getElementById('formulaText').innerText = "S = אורך × רוחב";
    } else if (shape === 'triangle') {
        ctx.beginPath();
        ctx.moveTo(50, 50 + v2);
        ctx.lineTo(50 + v1, 50 + v2);
        ctx.lineTo(50 + (v1/2), 50);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        area = (v1 * v2) / 2;
        document.getElementById('formulaText').innerText = "S = (בסיס × גובה) / 2";
    } else if (shape === 'circle') {
        ctx.beginPath();
        ctx.arc(150, 150, v1/2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        area = Math.PI * Math.pow(v1/2, 2);
        document.getElementById('formulaText').innerText = "S = π × r²";
    }

    document.getElementById('areaResult').innerText = area.toFixed(2);
}

function updateShape() {
    const shape = document.getElementById('shapeSelect').value;
    const group2 = document.getElementById('group2');
    
    if (shape === 'circle') {
        group2.style.display = 'none';
        document.getElementById('label1').innerText = "קוטר:";
    } else {
        group2.style.display = 'flex';
        document.getElementById('label1').innerText = (shape === 'triangle') ? "בסיס:" : "רוחב:";
    }
    draw();
}

// הפעלה ראשונית
draw();