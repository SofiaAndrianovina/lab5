import * as PIXI from 'pixi.js';

const app = new PIXI.Application({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: 0x2c3e50,
    antialias: true,
});

document.body.appendChild(app.view);

const rectangle = new PIXI.Graphics();
rectangle.beginFill(0xe74c3c);
rectangle.drawRect(0, 0, 120, 80);
rectangle.endFill();

rectangle.pivot.set(60, 40);
rectangle.x = app.screen.width / 2;
rectangle.y = app.screen.height / 2;

app.stage.addChild(rectangle);

app.ticker.add((delta) => {
    rectangle.rotation += 0.02 * delta;
});