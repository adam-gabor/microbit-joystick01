joystickbit.onButtonEvent(joystickbit.JoystickBitPin.P12, joystickbit.ButtonType.down, function () {
    radio.sendValue("d", 1)
})
let Yertek = 0
let Xertek = 0
joystickbit.initJoystickBit()
radio.setGroup(1)
basic.showIcon(IconNames.Happy)
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.BaDing), music.PlaybackMode.InBackground)
basic.forever(function () {
    Xertek = Math.map(joystickbit.getRockerValue(joystickbit.rockerType.X), 0, 1023, -60, 60)
    Yertek = Math.map(joystickbit.getRockerValue(joystickbit.rockerType.Y), 0, 1023, -60, 60)
    radio.sendValue("x", Xertek)
    radio.sendValue("y", Yertek)
})
