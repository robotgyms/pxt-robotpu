```typescript
// TODO: Add your code here
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    robotPuPro.toggleServoTrim()
})
robotPuPro.setChannel(9)
robotPuPro.connectToGamepad()
```