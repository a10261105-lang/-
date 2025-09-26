input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 180; index++) {
        rkreh += 1
        pins.servoWritePin(AnalogPin.P1, rkreh)
        basic.pause(5)
    }
})
input.onButtonPressed(Button.AB, function () {
	
})
input.onButtonPressed(Button.B, function () {
	
})
let rkreh = 0
rkreh = 0
pins.servoWritePin(AnalogPin.P1, rkreh)
