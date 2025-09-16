
      let angle = 0; // rotation angle

      function setup() {
        createCanvas(400, 400);
        angleMode(DEGREES);
      }

      function draw() {
        background(135, 206, 235); // sky blue

        translate(width / 2, height / 2);

        // rays
        stroke(255, 204, 0);
        strokeWeight(4);

        for (let i = 0; i < 36; i++) {
          let a = i * 10 + angle; // add rotation
          let x1 = cos(a) * 80;
          let y1 = sin(a) * 80;
          let x2 = cos(a) * 120;
          let y2 = sin(a) * 120;
          line(x1, y1, x2, y2);
        }

        // sun circle
        noStroke();
        fill(255, 204, 0);
        ellipse(0, 0, 150, 150);

        // update angle for rotation
        angle += 1;
      }
  
