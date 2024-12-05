### PROBLEMS AND HOW TO SOLVE IT

## problems

### Tue 3 Dec 22.45

- error in no variant main , change code refactor to [this](https://docs.expo.dev/versions/latest/sdk/register-root-component/)
- error while running android , conflict resolved with this

```json
...snipped for simplified
 "resolutions": {
  "react-native-permissions": "^3.8.0"
},
"overrides": {
  "react-native-qrcode-scanner": {
    "react-native-permissions": "^3.8.0"
  }
  ... snipped for simplified
}
```

- error when building android , solved by adding this line , gradle.build in android folder

```
 missingDimensionStrategy 'react-native-camera', 'general' // <--- insert this line

```
